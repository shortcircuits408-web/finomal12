# FINOMAL Security Specification & Firestore Rules Test Plan

## Data Invariants
1. **Consumer Isolation**: `consumerTransactions` and `consumerProfiles` belong exclusively to `ownerUid == request.auth.uid`. No consumer can read, list, or modify another consumer's profile or transactions.
2. **Consent-Compliant Data Boundary**: `sharedMonitoringEvents` can only be created by a consumer when `sourceUid == request.auth.uid` and `consentGranted == true`, or by verified bank staff for simulations.
3. **Bank Investigation Isolation**: `investigations`, `investigations/{caseId}/notes`, and `auditLogs` are strictly accessible to verified bank staff only. Consumer users receive `PERMISSION_DENIED` on all read and write operations.
4. **Privilege Escalation Prevention**: Only verified administrators (`shortcircuits408@gmail.com` or an active `admin` in `bankUsers`) can create, modify, or delete `bankUsers` role documents. Self-assignment of `admin`, `investigator`, or `analyst` roles is blocked.
5. **Terminal State Locking**: Once an `InvestigationCase` reaches `status == 'closed'`, only an administrator can modify it; investigators and analysts cannot alter closed cases or append notes to closed cases.
6. **Immutable Audit Logs**: `auditLogs` can only be appended with `createdAt == request.time` and `actorUid == request.auth.uid`. Updates and deletes are unconditionally denied.

## Dirty Dozen Adversarial Payloads
1. **Self-Role Escalation**: Consumer attempts to write `/bankUsers/{uid}` with `{ role: 'admin', active: true }` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: User with `email_verified: false` attempts to create a `fraudReport` -> `PERMISSION_DENIED`.
3. **Email Spoofing Admin**: User with `email: 'shortcircuits408@gmail.com'` and `email_verified: false` attempts to read `/investigations/case_1` -> `PERMISSION_DENIED`.
4. **Shadow Ghost Field Injection**: Consumer creates `/consumerProfiles/{uid}` with extra field `isBankAdmin: true` -> `PERMISSION_DENIED` (`hasOnly` rejection).
5. **Consumer Reading Internal Investigation**: Signed-in consumer attempts `get` or `list` on `/investigations` -> `PERMISSION_DENIED`.
6. **Cross-Tenant Transaction Snooping**: Consumer A attempts `get` or `list` on Consumer B's `/consumerTransactions` -> `PERMISSION_DENIED`.
7. **Owner UID Spoofing**: Consumer A creates `/consumerTransactions/tx_99` with `ownerUid: 'consumer_B'` -> `PERMISSION_DENIED`.
8. **Report Status Forgery**: Consumer creates `/fraudReports/rep_1` with `status: 'confirmed_fraud'` instead of `'submitted'` -> `PERMISSION_DENIED`.
9. **Closed Case Tampering**: Investigator attempts to update `/investigations/case_closed` or append a note to `/investigations/case_closed/notes/n1` -> `PERMISSION_DENIED`.
10. **Audit Log Deletion / Backdating**: Bank staff attempts to delete `/auditLogs/log_1` or create with backdated `createdAt` -> `PERMISSION_DENIED`.
11. **Path ID Poisoning**: Attacker targets `/consumerTransactions/` with a 500-char or slash-injected document ID -> `PERMISSION_DENIED` (`isValidId`).
12. **Blanket List Query Scraping**: Consumer runs unfiltered `list` on `/fraudReports` without `where('reporterUid', '==', uid)` -> `PERMISSION_DENIED`.
