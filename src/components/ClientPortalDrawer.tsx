import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Archive, Check, LogIn, LogOut, Trash2, X } from 'lucide-react';
import { useFirebase } from '../firebase/FirebaseContext';
import { isQuotaExceededError } from '../firebase/errors';
import {
  archiveOwnInquiry,
  BLUEPRINT_LIMITS,
  deleteInquiryRecord,
  InquiryRecord,
  InquiryStatus,
  subscribeToInquiries,
  updateInquiryTriage,
} from '../firebase/inquiries';
import { BrandIconMark } from './BrandLogo';

interface ClientPortalDrawerProps {
  open: boolean;
  onClose: () => void;
  onStartNewBrief: () => void;
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  scheduled: 'Call Scheduled',
  archived: 'Archived',
};

const STATUS_TEXT_CLASS: Record<InquiryStatus, string> = {
  new: 'text-[#FDB415]',
  reviewing: 'text-sky-300',
  scheduled: 'text-emerald-300',
  archived: 'text-zinc-500',
};

function formatDate(record: InquiryRecord): string {
  if (!record.createdAt) return 'Just now';
  try {
    return record.createdAt.toDate().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
}

export function ClientPortalDrawer({
  open,
  onClose,
  onStartNewBrief,
}: ClientPortalDrawerProps) {
  const { user, authReady, isAdmin, authBusy, authError, signInWithGoogle, signOutUser } =
    useFirebase();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [statusDrafts, setStatusDrafts] = useState<Record<string, InquiryStatus>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // Attach Firestore onSnapshot ONLY when drawer is open, auth is ready, and user is verified
  useEffect(() => {
    if (!open || !authReady || !user || !user.emailVerified) {
      setInquiries([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);

    const unsubscribe = subscribeToInquiries(
      user,
      isAdmin,
      (items) => {
        setInquiries(items);
        setLoading(false);
        setNoteDrafts((prev) => {
          const next = { ...prev };
          items.forEach((item) => {
            if (next[item.id] === undefined) {
              next[item.id] = item.studioNotes;
            }
          });
          return next;
        });
        setStatusDrafts((prev) => {
          const next = { ...prev };
          items.forEach((item) => {
            if (next[item.id] === undefined) {
              next[item.id] = item.status;
            }
          });
          return next;
        });
      },
      (err) => {
        setLoading(false);
        setLoadError(
          isQuotaExceededError(err)
            ? 'Firestore daily free-tier quota exceeded. Quota resets tomorrow.'
            : 'Unable to load project briefs right now.',
        );
      },
    );

    return () => unsubscribe();
  }, [open, authReady, user, isAdmin]);

  const visibleInquiries =
    statusFilter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === statusFilter);

  const handleSaveTriage = async (item: InquiryRecord) => {
    setSavingId(item.id);
    setActionError(null);
    try {
      const nextStatus = statusDrafts[item.id] ?? item.status;
      const nextNotes = noteDrafts[item.id] ?? item.studioNotes;
      await updateInquiryTriage(item.id, nextStatus, nextNotes);
      setSavedId(item.id);
      window.setTimeout(() => {
        setSavedId((current) => (current === item.id ? null : current));
      }, 1800);
    } catch (err) {
      setActionError(
        isQuotaExceededError(err)
          ? 'Firestore daily quota exceeded. Try again tomorrow.'
          : 'Unable to save update. Please retry.',
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleArchiveOwn = async (item: InquiryRecord) => {
    setSavingId(item.id);
    setActionError(null);
    try {
      await archiveOwnInquiry(item.id);
    } catch {
      setActionError('Unable to archive this brief right now.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (item: InquiryRecord) => {
    setSavingId(item.id);
    setActionError(null);
    try {
      await deleteInquiryRecord(item.id);
    } catch {
      setActionError('Unable to remove this brief right now.');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l border-white/[0.12] bg-[#0F0F13] shadow-2xl sm:rounded-l-[28px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-3">
                <BrandIconMark className="h-7 w-7" />
                <div>
                  <h2
                    id="portal-drawer-title"
                    className="font-[var(--font-display)] text-lg font-semibold text-white"
                  >
                    {isAdmin ? 'Kreevia Studio Inbox' : 'Client Project Portal'}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    {user
                      ? `${user.email} · ${isAdmin ? 'Studio Admin' : 'Client Account'}`
                      : 'Sign in with Google to track project briefs'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {user && (
                  <button
                    type="button"
                    onClick={signOutUser}
                    disabled={authBusy}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.14] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close portal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {!authReady ? (
                <p className="text-sm text-zinc-400">Checking account session...</p>
              ) : !user ? (
                <div className="rounded-[24px] border border-white/[0.08] bg-[#141419] p-7">
                  <p className="font-mono text-xs text-[#FDB415]">Firebase Account</p>
                  <h3 className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-white">
                    Track your project briefs in real time.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Sign in with Google to view your submitted Kreevia project briefs, read updates
                    from our Abuja engineering leads, or manage incoming client briefs if you are a
                    studio administrator.
                  </p>

                  {authError && (
                    <p role="alert" className="mt-4 text-xs font-medium text-red-400">
                      {authError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    disabled={authBusy}
                    className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-full bg-[#FDB415] px-6 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] disabled:opacity-60 cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    <span>{authBusy ? 'Signing in...' : 'Sign in with Google'}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Status Filter Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Filter briefs by status"
                      className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.1] bg-[#141419] p-1"
                    >
                      {(['all', 'new', 'reviewing', 'scheduled', 'archived'] as const).map(
                        (filter) => {
                          const active = statusFilter === filter;
                          return (
                            <button
                              key={filter}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setStatusFilter(filter)}
                              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#FDB415] text-[#0B0B0D]'
                                  : 'text-zinc-400 hover:text-white'
                              }`}
                            >
                              {filter === 'all' ? 'All' : STATUS_LABELS[filter]}
                            </button>
                          );
                        },
                      )}
                    </div>

                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {visibleInquiries.length}{' '}
                      {visibleInquiries.length === 1 ? 'brief' : 'briefs'}
                    </span>
                  </div>

                  {loadError && (
                    <p role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                      {loadError}
                    </p>
                  )}

                  {actionError && (
                    <p role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                      {actionError}
                    </p>
                  )}

                  {loading ? (
                    <p className="text-sm text-zinc-400">Loading project briefs...</p>
                  ) : visibleInquiries.length === 0 ? (
                    <div className="rounded-[24px] border border-white/[0.08] bg-[#141419] p-7">
                      <p className="text-base font-semibold text-white">No project briefs yet</p>
                      <p className="mt-2 text-sm text-zinc-400">
                        {isAdmin
                          ? 'Incoming project briefs submitted through the contact form will appear here live.'
                          : 'Submit your first project brief to start collaborating with our Abuja studio team.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onStartNewBrief();
                        }}
                        className="mt-5 inline-flex h-10 items-center rounded-full bg-[#FDB415] px-5 text-xs font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
                      >
                        Start a Project Brief
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {visibleInquiries.map((item) => (
                        <article
                          key={item.id}
                          className="rounded-[22px] border border-white/[0.08] bg-[#141419] p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-2 text-zinc-400">
                              <span className={`font-semibold ${STATUS_TEXT_CLASS[item.status]}`}>
                                {STATUS_LABELS[item.status]}
                              </span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span>{item.businessScale === 'enterprise' ? 'Enterprise' : 'SME'}</span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span className="font-mono tabular-nums">{formatDate(item)}</span>
                            </div>

                            <span className="font-mono text-[11px] text-zinc-500">{item.id}</span>
                          </div>

                          <h3 className="mt-3 text-base font-semibold text-white">
                            {item.organization} — {item.fullName}
                          </h3>
                          <p className="mt-1 text-xs text-zinc-400">
                            {item.email}
                            {item.phone ? ` · ${item.phone}` : ''}
                            {` · ${item.timeline}`}
                          </p>

                          <p className="mt-2.5 text-xs font-medium text-zinc-300">
                            {item.services.join(' · ')}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                            {item.summary}
                          </p>

                          {!isAdmin && item.studioNotes && (
                            <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-3.5">
                              <p className="font-mono text-[11px] text-[#FDB415]">
                                Note from Kreevia Studio
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                                {item.studioNotes}
                              </p>
                            </div>
                          )}

                          {/* Tier 1: Studio Admin Triage Controls */}
                          {isAdmin ? (
                            <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <label
                                  htmlFor={`status-${item.id}`}
                                  className="text-xs font-medium text-zinc-400"
                                >
                                  Status
                                </label>
                                <select
                                  id={`status-${item.id}`}
                                  value={statusDrafts[item.id] ?? item.status}
                                  onChange={(e) =>
                                    setStatusDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value as InquiryStatus,
                                    }))
                                  }
                                  className="rounded-full border border-white/[0.14] bg-[#0B0B0D] px-3 py-1.5 text-xs text-white focus:border-[#FDB415] focus:outline-none"
                                >
                                  <option value="new">New</option>
                                  <option value="reviewing">Reviewing</option>
                                  <option value="scheduled">Call Scheduled</option>
                                  <option value="archived">Archived</option>
                                </select>
                              </div>

                              <div>
                                <label
                                  htmlFor={`notes-${item.id}`}
                                  className="block text-xs font-medium text-zinc-400"
                                >
                                  Studio response / internal notes
                                </label>
                                <textarea
                                  id={`notes-${item.id}`}
                                  rows={2}
                                  maxLength={BLUEPRINT_LIMITS.studioNotesMaxLength}
                                  value={noteDrafts[item.id] ?? item.studioNotes}
                                  onChange={(e) =>
                                    setNoteDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Add discovery call notes or status update visible to client..."
                                  className="mt-1.5 block w-full rounded-xl border border-white/[0.12] bg-[#0B0B0D] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                                />
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item)}
                                  disabled={savingId === item.id}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 text-xs font-medium text-zinc-400 transition-colors hover:border-red-400/50 hover:text-red-300 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleSaveTriage(item)}
                                  disabled={savingId === item.id}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FDB415] px-4 text-xs font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] disabled:opacity-60 cursor-pointer"
                                >
                                  {savedId === item.id ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Saved</span>
                                    </>
                                  ) : (
                                    <span>{savingId === item.id ? 'Saving...' : 'Save Update'}</span>
                                  )}
                                </button>
                              </div>
                            </div>
                          ) : (
                            /* Tier 2: Client Withdraw / Archive Action (disabled once archived) */
                            item.status !== 'archived' && (
                              <div className="mt-4 flex justify-end border-t border-white/[0.08] pt-3.5">
                                <button
                                  type="button"
                                  onClick={() => handleArchiveOwn(item)}
                                  disabled={savingId === item.id}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 text-xs font-medium text-zinc-400 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                                >
                                  <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>
                                    {savingId === item.id ? 'Archiving...' : 'Archive Brief'}
                                  </span>
                                </button>
                              </div>
                            )
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
