# Security Specification — Galaxy Agrinomix LMS

## 1. Data Invariants
1. Only authenticated users with verified emails (`email_verified == true`) can create/update user profiles, progress, theses, or certificates.
2. Only the bootstrapped verified Founder (`thetmyozin1@gmail.com`) or users listed in `/admins/{uid}` may modify `/config/siteSettings`, `/tracks`, `/modules`, `/admins`, or `/reviewers`.
3. Users cannot self-assign `role: 'admin'` or `role: 'reviewer'` on `/users/{userId}` creation or update.
4. Certificate records (`/certificates/{certId}`) are immutable once issued (only admins may delete/correct). Public `get` by exact `certId` enables QR verification; `list` is restricted to `userId == request.auth.uid || isAdmin()`.
5. Progress records (`/progress/{userId}/modules/{moduleId}`) are strictly private to `userId == request.auth.uid || isAdmin()`.
6. Thesis creation strictly enforces `status == 'Submitted'` and `userId == request.auth.uid`. Only admins or trusted `/reviewers/{uid}` may transition status to `Under Peer Review` or `Approved`.

## 2. The "Dirty Dozen" Attack Payloads (Must Return `PERMISSION_DENIED`)
1. Unauthenticated write to `/config/siteSettings`.
2. Non-admin student updating `/config/siteSettings.signatoryNameEn`.
3. Student creating `/users/{uid}` with `role: "admin"`.
4. Student updating their own `/users/{uid}` with `{ role: "admin" }` (privilege escalation).
5. Student reading another user's `/users/{otherUid}` (PII leak).
6. Student reading another user's `/progress/{otherUid}/modules/mod-1`.
7. Student creating `/progress/{uid}/modules/mod-1` with a ghost field `{ isGodMode: true }`.
8. Unverified email account matching `thetmyozin1@gmail.com` attempting admin access (`email_verified: false`).
9. Student creating `/theses/{id}` with `status: "Approved"` (state shortcutting).
10. Student updating their own `/theses/{id}` to add `honorsCertId` or change `status` to `Approved`.
11. Unauthenticated user listing `/certificates` (registry scraping).
12. Creating any document with a 500-character poisoned ID containing invalid symbols (`../$hack`).
