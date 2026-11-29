import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import { ServiceId } from '../data/kreeviaData';
import { Language, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { db } from './config';
import { handleFirestoreError, OperationType } from './errors';

// Verbatim synced validation constants from firebase-blueprint.json
export const BLUEPRINT_LIMITS = {
  idMaxLength: 128,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  displayNameMaxLength: 120,
  fullNameMinLength: 2,
  fullNameMaxLength: 120,
  emailMinLength: 5,
  emailMaxLength: 160,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  photoURLMaxLength: 500,
  organizationMaxLength: 140,
  phoneMaxLength: 40,
  timelineMaxLength: 80,
  summaryMinLength: 15,
  summaryMaxLength: 2500,
  studioNotesMaxLength: 1500,
  allowedServices: ['software', 'product-design', 'ai-automation', 'branding'] as const,
} as const;

export type InquiryStatus = 'new' | 'reviewing' | 'scheduled' | 'archived';

export interface InquiryRecord {
  id: string;
  submitterUid: string;
  fullName: string;
  email: string;
  organization: string;
  phone: string;
  businessScale: 'growing' | 'enterprise';
  services: ServiceId[];
  timeline: string;
  summary: string;
  language: Language;
  status: InquiryStatus;
  studioNotes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CreateInquiryInput {
  fullName: string;
  email: string;
  organization: string;
  phone: string;
  businessScale: 'growing' | 'enterprise';
  services: ServiceId[];
  timeline: string;
  summary: string;
  language: Language;
}

function clampString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

function sanitizeLanguage(lang: Language): Language {
  return SUPPORTED_LANGUAGES.includes(lang) ? lang : 'en';
}

function generateInquiryId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  const id = `inq_${Date.now()}_${randomPart}`;
  return id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, BLUEPRINT_LIMITS.idMaxLength);
}

export async function syncUserProfile(user: User, preferredLanguage: Language): Promise<void> {
  if (!user.uid || !user.email || !user.emailVerified) return;

  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  const safeDisplayName = clampString(
    user.displayName || user.email.split('@')[0] || 'Kreevia Client',
    BLUEPRINT_LIMITS.displayNameMaxLength,
  );
  const safeEmail = clampString(user.email, BLUEPRINT_LIMITS.emailMaxLength);
  const safePhoto = clampString(user.photoURL ?? '', BLUEPRINT_LIMITS.photoURLMaxLength);
  const safeLang = sanitizeLanguage(preferredLanguage);

  if (!BLUEPRINT_LIMITS.emailPattern.test(safeEmail)) return;

  try {
    const snapshot = await getDoc(userRef);
    if (!snapshot.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        displayName: safeDisplayName,
        email: safeEmail,
        photoURL: safePhoto,
        preferredLanguage: safeLang,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(userRef, {
        displayName: safeDisplayName,
        email: safeEmail,
        photoURL: safePhoto,
        preferredLanguage: safeLang,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function createProjectInquiry(
  user: User,
  input: CreateInquiryInput,
): Promise<string> {
  const inquiryId = generateInquiryId();
  const path = `inquiries/${inquiryId}`;

  const safeServices = Array.from(new Set(input.services))
    .filter((svc): svc is ServiceId =>
      (BLUEPRINT_LIMITS.allowedServices as readonly string[]).includes(svc),
    )
    .slice(0, 4);

  const safeFullName = clampString(input.fullName, BLUEPRINT_LIMITS.fullNameMaxLength);
  const safeEmail = clampString(input.email, BLUEPRINT_LIMITS.emailMaxLength);
  const safeOrg = clampString(
    input.organization || 'Direct Inquiry',
    BLUEPRINT_LIMITS.organizationMaxLength,
  );
  const safePhone = clampString(input.phone, BLUEPRINT_LIMITS.phoneMaxLength);
  const safeTimeline = clampString(input.timeline || 'Flexible', BLUEPRINT_LIMITS.timelineMaxLength);
  const safeSummary = clampString(input.summary, BLUEPRINT_LIMITS.summaryMaxLength);
  const safeLanguage = sanitizeLanguage(input.language);

  if (
    safeFullName.length < BLUEPRINT_LIMITS.fullNameMinLength ||
    !BLUEPRINT_LIMITS.emailPattern.test(safeEmail) ||
    safeServices.length === 0 ||
    safeSummary.length < BLUEPRINT_LIMITS.summaryMinLength
  ) {
    throw new Error('Inquiry fields did not satisfy validation requirements.');
  }

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      submitterUid: user.uid,
      fullName: safeFullName,
      email: safeEmail,
      organization: safeOrg,
      phone: safePhone,
      businessScale: input.businessScale === 'enterprise' ? 'enterprise' : 'growing',
      services: safeServices,
      timeline: safeTimeline,
      summary: safeSummary,
      language: safeLanguage,
      status: 'new',
      studioNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToInquiries(
  user: User,
  isAdmin: boolean,
  onData: (items: InquiryRecord[]) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  const path = 'inquiries';
  const inquiriesRef = collection(db, path);
  const q = isAdmin
    ? query(inquiriesRef, orderBy('createdAt', 'desc'))
    : query(inquiriesRef, where('submitterUid', '==', user.uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: InquiryRecord[] = snapshot.docs
        .map((docSnap): InquiryRecord => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            submitterUid: String(data.submitterUid ?? ''),
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            organization: String(data.organization ?? ''),
            phone: String(data.phone ?? ''),
            businessScale: data.businessScale === 'enterprise' ? 'enterprise' : 'growing',
            services: Array.isArray(data.services) ? (data.services as ServiceId[]) : [],
            timeline: String(data.timeline ?? ''),
            summary: String(data.summary ?? ''),
            language: sanitizeLanguage((data.language as Language) ?? 'en'),
            status: (['new', 'reviewing', 'scheduled', 'archived'].includes(data.status)
              ? data.status
              : 'new') as InquiryStatus,
            studioNotes: String(data.studioNotes ?? ''),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
            updatedAt: (data.updatedAt as Timestamp | null) ?? null,
          };
        })
        .sort((a, b) => {
          const aMs = a.createdAt ? a.createdAt.toMillis() : Date.now();
          const bMs = b.createdAt ? b.createdAt.toMillis() : Date.now();
          return bMs - aMs;
        });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    },
  );
}

export async function updateInquiryTriage(
  inquiryId: string,
  status: InquiryStatus,
  studioNotes: string,
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  const safeNotes = clampString(studioNotes, BLUEPRINT_LIMITS.studioNotesMaxLength);

  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      studioNotes: safeNotes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function archiveOwnInquiry(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;

  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status: 'archived',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;

  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
