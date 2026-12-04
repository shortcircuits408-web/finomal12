# Security and Privacy Checklist

- [x] **No Sensitive Credential Collection**: Client and server reject 4–6 digit PIN/OTP patterns, card numbers, and credential keywords (`UPI PIN`, `OTP`, `CVV`, `password`).
- [x] **No Invasive Android Permissions**: `AndroidManifest.xml` omits `BIND_ACCESSIBILITY_SERVICE`, `BIND_NOTIFICATION_LISTENER_SERVICE`, and `SYSTEM_ALERT_WINDOW`. No screen scraping or overlay hijacking of Google Pay, PhonePe, or Paytm.
- [x] **HTTPS & Transport Security**: Android `usesCleartextTraffic="false"`; production API requires HTTPS.
- [x] **Parameterized SQL Queries**: Both Node (`node:sqlite` `DatabaseSync`) and Python (`sqlite3` / SQLAlchemy) bind all parameters safely.
- [x] **Rate Limiting & Payload Caps**: Sliding-window rate limiting on `/api/*` and 16 KB JSON body limit.
- [x] **Data Minimization & Retention**: Audit logs store salted SHA-256 hashes of UPI IDs, auto-pruned after 30 days, and users can clear history immediately.
- [x] **Honest Risk Guarantees**: Missing/unrecognized recipients return `UNKNOWN / UNABLE TO VERIFY` rather than `LOW_RISK_INDICATORS`; `LOW_RISK_INDICATORS` explicitly notes it does not guarantee safety.
