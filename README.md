# FINOMAL Shield

FINOMAL Shield is an AI-powered UPI fraud-risk detection and prevention companion designed to help everyday users, senior citizens, students, and small shopkeepers spot suspicious UPI payment recipients before sending money.

> **Product Boundary**: FINOMAL Shield is a security and risk-indicator companion—not a UPI wallet or payment processor. It never collects UPI PINs, OTPs, card CVVs, or bank passwords, and never guarantees that any recipient account is 100% safe.

## Repository Layout

- `/` — Full-stack interactive web application (React + TypeScript + Express + SQLite) running on port `3000`.
- `/mobile_flutter/` — Complete Android Flutter application (`mobile_scanner`, Material 3, English & Tamil localization, `upi://pay` intent handoff).
- `/backend_fastapi/` — Production-ready Python FastAPI risk engine, SQL migrations, synthetic dataset, Dockerfile, and unit tests.
- `/docs/` — API documentation, security & privacy checklist, and authorized real-world UPI integration roadmap.

## Key Dependency Choices

- **Web QR Decoding (`jsqr` + `qrcode`)**: Decodes QR images and camera frames locally in the browser before transmitting only minimal receiver fields.
- **Flutter Android (`mobile_scanner`, `url_launcher`, `shared_preferences`)**: CameraX-backed QR scanning without accessibility-service hacks, paired with standard `upi://pay` OS intent handoff.
- **Python Backend (`fastapi`, `pydantic`, `sqlalchemy`, `scikit-learn`)**: Strict schema validation, replaceable `FraudIntelligenceProvider` abstraction, and modular rule + ML baseline scoring.

## Running the Live Web App & Tests

```bash
npm install
npm run dev
```

Run automated Node tests (UPI parser, fraud risk engine, and Express API integration):

```bash
npx --yes tsx --test src/shared/upiParser.test.ts src/server/riskEngine.test.ts src/server/api.test.ts
```

Run Python risk engine & SQL migration tests:

```bash
python3 -m unittest discover -s backend_fastapi/tests -v
```

## Running FastAPI Backend with Docker

```bash
docker compose up --build
```

## Android APK Release Build Instructions

1. Install Flutter SDK (`>= 3.4.0`) and Android SDK Platform 34+.
2. Navigate to `mobile_flutter/` and run `flutter pub get`.
3. Run unit tests: `flutter test`.
4. Build release APK pointing to your HTTPS backend:

```bash
flutter build apk --release --dart-define=FINOMAL_API_BASE_URL=https://api.yourdomain.com
```

5. Sign with your Play App Signing upload key (`key.properties`) before distributing.

## Production Deployment Guide

- Serve all API traffic strictly over **HTTPS / TLS 1.3** behind a reverse proxy or Cloud Run ingress.
- Set `FINOMAL_LOG_SALT` and `POSTGRES_PASSWORD` via your cloud secret manager (never commit `.env`).
- Replace `SyntheticDemoIntelligenceProvider` with an authorized partner adapter implementing `FraudIntelligenceProvider`.
- Enable database backups with 30-day automatic pruning on `privacy_audit_log` and `risk_history`.
