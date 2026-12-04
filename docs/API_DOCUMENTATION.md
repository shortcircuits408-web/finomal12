# FINOMAL Shield API Documentation

Base path: `/api/v1`

## 1. Health Check
- **GET** `/api/v1/health`
- Returns service health and active fraud-intelligence provider metadata (`isSyntheticDemo: true` in demo mode).

## 2. Synthetic Demo QR Cases
- **GET** `/api/v1/demo-cases`
- Returns clearly labelled synthetic test QR payloads (`LOW_RISK_INDICATORS`, `SUSPICIOUS`, `HIGH_RISK`, `UNKNOWN`).

## 3. Evaluate Payment Risk
- **POST** `/api/v1/risk/evaluate`
- Request Body (JSON):
  - `requestId` (string, required, 6–64 chars): Idempotency key preventing duplicate processing on double-tap/retry.
  - `upiId` (string, required): Validated receiver VPA (`name@handle`). Sensitive credentials (PIN/OTP/card patterns) are rejected with HTTP `400`.
  - `displayName` (string, optional)
  - `amount` (number, optional, `> 0` and `<= 1000000`)
  - `currency` (string, optional, 3-letter ISO code, defaults to `INR`)
  - `note` (string, optional)
  - `source` (`qr_camera` | `qr_image` | `qr_demo` | `manual_upi`)
- Response (`200 OK`):
  - `category`: `LOW_RISK_INDICATORS` | `SUSPICIOUS` | `HIGH_RISK` | `UNKNOWN`
  - `isSyntheticDemo`: boolean (`true` in demo mode)
  - `reasons`: plain-language list of triggered indicators
  - `indicatorsChecked` & `indicatorsUnavailable`: explicit transparency into checked vs. unavailable signals.

## 4. History & Privacy Controls
- **GET** `/api/v1/history?limit=30` — Lists recent risk checks.
- **POST** `/api/v1/history/:evaluationId/decision` — Records user choice (`pending`, `cancelled`, `continued_to_upi`).
- **DELETE** `/api/v1/history` — Clears stored check history immediately.
