# Kreevia Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: Any unmatched path in `/databases/{database}/documents` is unconditionally denied for both read and write.
2. **Verified Identity**: All client writes require a non-null Firebase Auth context with `request.auth.token.email_verified == true`.
3. **PII Isolation**: Both `/users/{userId}` and `/inquiries/{inquiryId}` contain PII (`email`, `phone`, `fullName`). Reads (`get` and `list`) are restricted strictly to the owning `uid` or a verified studio admin (`iamidonije@gmail.com` with `email_verified == true` or document presence in `/admins/{uid}`).
4. **Immutable Ownership & Timestamps**: `uid` / `submitterUid` and `createdAt` can never be mutated after creation. All `createdAt` (on create) and `updatedAt` (on create/update) values must equal `request.time`.
5. **Privilege Escalation Prevention**: Clients cannot write to `/admins/{adminId}`, cannot inject shadow fields like `role` or `isAdmin` into `/users/{userId}`, and cannot set `status != 'new'` or non-empty `studioNotes` on `/inquiries/{inquiryId}` creation.
6. **Terminal State Locking**: Once an inquiry reaches `status == 'archived'`, non-admin users cannot perform further updates on that document.
7. **Path & Size Hardening**: Every single-document operation validates document IDs via `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string and array enforces explicit upper/lower bounds synced verbatim from `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on User Profile (`role: "admin"`)**: User creates `/users/{uid}` with extra field `isAdmin: true`. Must return `PERMISSION_DENIED`.
2. **Identity Spoofing on Inquiry Create**: User A submits `/inquiries/inq_01` with `submitterUid: "user_B"`. Must return `PERMISSION_DENIED`.
3. **Unverified Email Spoofing Admin**: Unverified token (`email: "iamidonije@gmail.com"`, `email_verified: false`) attempts to list `/inquiries`. Must return `PERMISSION_DENIED`.
4. **Cross-User PII Read**: User A attempts `get` on User B's `/users/user_B` or `/inquiries/inq_B`. Must return `PERMISSION_DENIED`.
5. **Blanket List Query Scraping**: Non-admin user attempts unbounded `list` on `/inquiries` without matching `submitterUid == request.auth.uid`. Must return `PERMISSION_DENIED`.
6. **ID Poisoning Attack**: User attempts to create `/inquiries/invalid$id!with..spaces` or a 200-character document ID. Must return `PERMISSION_DENIED`.
7. **Client Timestamp Forgery**: User submits an inquiry with backdated `createdAt` instead of `request.time`. Must return `PERMISSION_DENIED`.
8. **Initial Status Tampering**: User creates an inquiry directly with `status: "scheduled"` or non-empty `studioNotes: "Approved"`. Must return `PERMISSION_DENIED`.
9. **Array Pollution / Unbounded List**: User creates an inquiry with `services: ["software", "hacked-service"]` or 10 elements. Must return `PERMISSION_DENIED`.
10. **Client Studio-Notes Overwrite (Update-Gap)**: Inquiry owner attempts to update `studioNotes` or mutate `email`/`createdAt` after submission. Must return `PERMISSION_DENIED`.
11. **Terminal State Violation**: Inquiry owner attempts to update an inquiry whose existing `status` is already `'archived'`. Must return `PERMISSION_DENIED`.
12. **Self-Admin Escalation**: Authenticated user attempts to create `/admins/{uid}` to grant themselves admin rights. Must return `PERMISSION_DENIED`.
