"""Endpoints de saude e readiness."""

from __future__ import annotations

from datetime import UTC, datetime

from fastapi import APIRouter, Response, status
from sqlalchemy import text

from app.core.config import get_settings
from app.db.session import get_session_factory

router = APIRouter(tags=["saude"])


@router.get("/health")
async def health() -> dict[str, object]:
    """Liveness. NAO toca o banco de proposito.

    Se o health check dependesse do Postgres, uma queda de banco reiniciaria
    o container inteiro, transformando uma falha de dependencia em queda de
    servico.
    """
    settings = get_settings()
    return {
        "status": "ok",
        "service": "simulab-api",
        "env": settings.app_env,
        "time": datetime.now(UTC).isoformat(),
    }


@router.get("/ready")
async def ready(response: Response) -> dict[str, object]:
    """Readiness. Verifica o banco, porque sem ele a API nao serve nada."""
    try:
        async with get_session_factory()() as session:
            await session.execute(text("SELECT 1"))
    except Exception as error:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
        return {
            "status": "unavailable",
            "database": "down",
            "detail": type(error).__name__,
        }

    settings = get_settings()
    return {
        "status": "ok",
        "database": "up",
        "config": settings.resumo_publico(),
    }
