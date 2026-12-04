import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./finomal_shield.db")
    data_provider: str = os.getenv("FINOMAL_DATA_PROVIDER", "synthetic_demo")
    log_salt: str = os.getenv("FINOMAL_LOG_SALT", "dev-ephemeral-salt-change-in-prod")
    rate_limit_window_seconds: int = int(os.getenv("FINOMAL_RATE_LIMIT_WINDOW", "60"))
    rate_limit_max_requests: int = int(os.getenv("FINOMAL_RATE_LIMIT_MAX", "60"))
    retention_days: int = int(os.getenv("FINOMAL_RETENTION_DAYS", "30"))


settings = Settings()
