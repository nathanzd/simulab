"""Configuracao da aplicacao, carregada de variaveis de ambiente.

A fonte e o arquivo ``.env`` na raiz do repositorio (ou ``apps/api/.env`` em
local), com sobreposicao por variavel de ambiente real. Ver ``.env.example``.
"""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

# Raiz do repositorio: apps/api/app/core/config.py -> api -> apps -> raiz
REPO_ROOT = Path(__file__).resolve().parents[4]


class Settings(BaseSettings):
    """Configuracao tipada da API."""

    model_config = SettingsConfigDict(
        env_file=(REPO_ROOT / ".env", REPO_ROOT / "apps" / "api" / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # --- Aplicacao --------------------------------------------------------
    app_env: str = Field(default="development", alias="APP_ENV")
    debug: bool = Field(default=False, alias="DEBUG")
    api_port: int = Field(default=8000, alias="API_PORT")

    @property
    def is_production(self) -> bool:
        return self.app_env.lower() in {"production", "prod"}

    # --- Banco ------------------------------------------------------------
    # URL unica e assincrona. Alembic tambem roda as migrations por ela
    # (env.py usa asyncio.run), entao nao existe uma segunda URL "sync" para
    # manter em dia.
    database_url: str = Field(
        default="postgresql+asyncpg://simulab:simulab@localhost:5432/simulab",
        alias="DATABASE_URL",
    )

    # --- Segredos ---------------------------------------------------------
    secret_key: str = Field(default="dev-only-insecure", alias="SECRET_KEY")
    password_pepper: str = Field(default="dev-only-insecure", alias="PASSWORD_PEPPER")

    # --- CORS -------------------------------------------------------------
    cors_origins: str = Field(
        default="http://localhost:8081,http://localhost:19006,http://localhost:5173",
        alias="CORS_ORIGINS",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    # --- Sentry -----------------------------------------------------------
    sentry_dsn: str = Field(default="", alias="SENTRY_DSN")

    # --- AbacatePay -------------------------------------------------------
    abacatepay_api_key: str = Field(default="", alias="ABACATEPAY_API_KEY")
    abacatepay_webhook_secret: str = Field(default="", alias="ABACATEPAY_WEBHOOK_SECRET")
    abacatepay_webhook_url: str = Field(default="", alias="ABACATEPAY_WEBHOOK_URL")
    abacatepay_dev_mode: bool = Field(default=True, alias="ABACATEPAY_DEV_MODE")

    # --- OpenRouter / IA --------------------------------------------------
    openrouter_api_key: str = Field(default="", alias="OPENROUTER_API_KEY")
    # IDs do OpenRouter, nunca do vendor. Config, nunca hardcoded no codigo.
    ai_model_diagnostic: str = Field(
        default="anthropic/claude-sonnet-4.6", alias="AI_MODEL_DIAGNOSTIC"
    )
    ai_model_tutor: str = Field(default="anthropic/claude-haiku-4.5", alias="AI_MODEL_TUTOR")
    ai_temperature: float = Field(default=0.3, alias="AI_TEMPERATURE")
    ai_prompt_version: str = Field(default="v1", alias="AI_PROMPT_VERSION")

    # --- E-mail -----------------------------------------------------------
    smtp_host: str = Field(default="", alias="SMTP_HOST")
    smtp_port: int = Field(default=587, alias="SMTP_PORT")
    smtp_user: str = Field(default="", alias="SMTP_USER")
    smtp_password: str = Field(default="", alias="SMTP_PASSWORD")
    smtp_from: str = Field(default="no-reply@simulab.com.br", alias="SMTP_FROM")

    # --- Pool do banco ------------------------------------------------------
    # O total de conexoes no Postgres e `workers do uvicorn x (pool_size +
    # max_overflow)`. Como uvicorn cria um pool por worker, o padrao de 5 e
    # bem apertado para producao e folgado para dev. Ajustar por ambiente
    # evita o erro classico de "too many clients" so depois de escalar.
    db_pool_size: int = Field(default=5, alias="DB_POOL_SIZE")
    db_max_overflow: int = Field(default=5, alias="DB_MAX_OVERFLOW")

    @field_validator("ai_temperature")
    @classmethod
    def _temperatura_valida(cls, value: float) -> float:
        """Fora da faixa, o modelo fica imprevisivel e a analise perde reprodutibilidade."""
        if not 0.0 <= value <= 1.0:
            raise ValueError("AI_TEMPERATURE deve estar entre 0.0 e 1.0")
        return value

    def resumo_publico(self) -> dict[str, object]:
        """Config sem segredos, para diagnostico."""
        return {
            "app_env": self.app_env,
            "debug": self.debug,
            "cors_origins": self.cors_origin_list,
            "abacatepay_dev_mode": self.abacatepay_dev_mode,
            "abacatepay_configurado": bool(self.abacatepay_api_key),
            "openrouter_configurado": bool(self.openrouter_api_key),
            "smtp_configurado": bool(self.smtp_host),
        }


@lru_cache
def get_settings() -> Settings:
    """SettTINGS como singleton. Use via dependencia do FastAPI."""
    return Settings()
