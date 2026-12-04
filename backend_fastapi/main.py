import hashlib
import json
import sqlite3
import time
from collections import defaultdict
from datetime import datetime, timezone
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException, Request
from pydantic import BaseModel, Field

from config import settings
from providers import SyntheticDemoIntelligenceProvider
from risk_engine import FraudRiskEngine

app = FastAPI(
    title="FINOMAL Shield Risk API",
    version="1.0.0",
    description="Privacy-first UPI pre-payment fraud-risk detection API (Synthetic Demo Baseline).",
)

provider = SyntheticDemoIntelligenceProvider()
engine = FraudRiskEngine(provider=provider)
rate_buckets: dict[str, list[float]] = defaultdict(list)


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(settings.database_url.replace("sqlite:///", ""))
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS risk_history (
            evaluation_id TEXT PRIMARY KEY,
            request_id TEXT NOT NULL UNIQUE,
            upi_id TEXT NOT NULL,
            display_name TEXT,
            amount REAL,
            currency TEXT NOT NULL DEFAULT 'INR',
            category TEXT NOT NULL,
            source TEXT NOT NULL,
            decision TEXT NOT NULL DEFAULT 'pending',
            is_synthetic_demo INTEGER NOT NULL DEFAULT 1,
            analyzed_at TEXT NOT NULL,
            result_json TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS privacy_audit_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_type TEXT NOT NULL,
            upi_hash TEXT NOT NULL,
            category TEXT NOT NULL,
            source TEXT NOT NULL,
            decision TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    return conn


def hash_upi(upi_id: str) -> str:
    return hashlib.sha256(f"{settings.log_salt}:{upi_id}".encode()).hexdigest()[:24]


class EvaluateRiskBody(BaseModel):
    request_id: str = Field(min_length=6, max_length=64)
    upi_id: str = Field(min_length=5, max_length=100)
    display_name: Optional[str] = Field(default=None, max_length=100)
    amount: Optional[float] = Field(default=None, gt=0, le=1000000)
    currency: str = Field(default="INR", pattern=r"^[A-Za-z]{3}$")
    note: Optional[str] = Field(default=None, max_length=140)
    source: Literal["qr_camera", "qr_image", "qr_demo", "manual_upi"] = "manual_upi"


class DecisionBody(BaseModel):
    decision: Literal["pending", "cancelled", "continued_to_upi"]


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    if request.url.path.startswith("/api/"):
        ip = request.client.host if request.client else "unknown"
        now = time.time()
        window = settings.rate_limit_window_seconds
        hits = [ts for ts in rate_buckets[ip] if now - ts < window]
        if len(hits) >= settings.rate_limit_max_requests:
            raise HTTPException(status_code=429, detail="Rate limit exceeded")
        hits.append(now)
        rate_buckets[ip] = hits
    return await call_next(request)


@app.get("/api/v1/health")
def health():
    return {
        "status": "ok",
        "provider": provider.provider_name,
        "is_synthetic_demo": provider.is_synthetic_demo,
    }


@app.post("/api/v1/risk/evaluate")
def evaluate_risk(body: EvaluateRiskBody):
    conn = get_db()
    try:
        existing = conn.execute(
            "SELECT result_json FROM risk_history WHERE request_id = ? LIMIT 1",
            (body.request_id,),
        ).fetchone()
        if existing:
            return json.loads(existing["result_json"])

        try:
            result = engine.evaluate(
                request_id=body.request_id,
                upi_id=body.upi_id,
                display_name=body.display_name,
                amount=body.amount,
                currency=body.currency,
                note=body.note,
            )
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

        conn.execute(
            """
            INSERT INTO risk_history (
                evaluation_id, request_id, upi_id, display_name, amount, currency,
                category, source, decision, is_synthetic_demo, analyzed_at, result_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)
            """,
            (
                result["evaluation_id"],
                result["request_id"],
                result["upi_id"],
                result["display_name"],
                result["amount"],
                result["currency"],
                result["category"],
                body.source,
                1 if result["is_synthetic_demo"] else 0,
                result["analyzed_at"],
                json.dumps(result),
            ),
        )
        conn.execute(
            """
            INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
            VALUES ('RISK_EVALUATED', ?, ?, ?, 'pending', ?)
            """,
            (hash_upi(result["upi_id"]), result["category"], body.source, result["analyzed_at"]),
        )
        conn.commit()
        return result
    finally:
        conn.close()


@app.post("/api/v1/history/{evaluation_id}/decision")
def update_decision(evaluation_id: str, body: DecisionBody):
    conn = get_db()
    try:
        cur = conn.execute(
            "UPDATE risk_history SET decision = ? WHERE evaluation_id = ?",
            (body.decision, evaluation_id),
        )
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Evaluation record not found")
        conn.commit()
        return {"updated": True, "evaluation_id": evaluation_id, "decision": body.decision}
    finally:
        conn.close()


@app.delete("/api/v1/history")
def clear_history():
    conn = get_db()
    try:
        cur = conn.execute("DELETE FROM risk_history")
        conn.execute(
            """
            INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
            VALUES ('HISTORY_CLEARED', 'user_action', 'NONE', 'privacy_control', 'cleared', ?)
            """,
            (datetime.now(timezone.utc).isoformat(),),
        )
        conn.commit()
        return {"cleared": True, "deleted_count": cur.rowcount}
    finally:
        conn.close()
