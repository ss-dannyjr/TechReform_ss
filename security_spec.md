# Security Specification & Payload TDD — TechReform South Sudan

## 1. Data Invariants
1. **Master Default-Deny**: Any unspecified collection or document path defaults to `allow read, write: if false;`.
2. **Verified Admin Gate**: Only verified users (`request.auth.token.email_verified == true`) whose email is the bootstrapped founder email (`madingdaniel8@gmail.com`) or whose UID exists in `/admins/{uid}` may create, update, or delete public CMS content (`projects`, `programmes`, `articles`, `site_settings`), or read/manage `inquiries` and `admins`.
3. **PII Isolation**: `/inquiries/{inquiryId}` stores submitter PII (`fullName`, `email`, `phone`, `organisation`, `message`). Public visitors may `create` valid inquiries with `status == 'new'` and server timestamps (`request.time`), but `get`, `list`, `update`, and `delete` are strictly locked to `isAdmin()`.
4. **Path Variable & Payload Size Hardening**: Every single-document `get`, `create`, `update`, and `delete` verifies `isValidId(docId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Every string field enforces `.size()` upper bounds, and every array enforces `.size() <= MAX` and element type checks.
5. **Anti-Update-Gap & Temporal Integrity**: All `create` rules enforce `keys().hasAll(...)` and `keys().hasOnly(...)` with `createdAt == request.time && updatedAt == request.time`. All `update` rules call `isValid[Entity](incoming())`, enforce immutable `id` and `createdAt`, enforce `updatedAt == request.time`, and restrict mutated keys via `affectedKeys().hasOnly(...)`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection on Inquiry Create**: Including `"isAdmin": true` or `"reviewedBy": "attacker"` alongside valid contact form fields -> MUST return `PERMISSION_DENIED`.
2. **Status Shortcutting on Inquiry Create**: Submitting an inquiry with `"status": "reviewed"` instead of `"status": "new"` -> MUST return `PERMISSION_DENIED`.
3. **Unauthenticated PII Read**: Unauthenticated or non-admin user calling `get` or `list` on `/inquiries` -> MUST return `PERMISSION_DENIED`.
4. **Unverified Admin Email Spoof**: Signed-in user with `email == 'madingdaniel8@gmail.com'` and `email_verified == false` attempting to create a project -> MUST return `PERMISSION_DENIED`.
5. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempting to write `/admins/{theirUid}` -> MUST return `PERMISSION_DENIED`.
6. **Project ID Poisoning**: Attempting to create `/projects/` with a 300-character ID or invalid characters (`../hack`) -> MUST return `PERMISSION_DENIED`.
7. **Timestamp Spoofing on Project Create**: Admin attempting to backdate `createdAt` or `updatedAt` to a past timestamp instead of `request.time` -> MUST return `PERMISSION_DENIED`.
8. **Immutable Field Mutation on Project Update**: Modifying `createdAt` or `id` during a project update -> MUST return `PERMISSION_DENIED`.
9. **Array Type Poisoning on Project Objectives**: Submitting `objectives: [12345]` (non-string array element) or > 10 items -> MUST return `PERMISSION_DENIED`.
10. **Denial-of-Wallet Oversized String**: Submitting a 100KB `message` in `/inquiries` or 50KB `overview` in `/projects` -> MUST return `PERMISSION_DENIED`.
11. **Non-Admin CMS Write**: Regular authenticated user attempting to update `/programmes/prog-1` or `/articles/art-1` -> MUST return `PERMISSION_DENIED`.
12. **Unprotected Supporting Collection Write**: Attempting to write to `/test/connection` or any undeclared collection `/logs/1` -> MUST return `PERMISSION_DENIED`.
