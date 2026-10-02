"""Gerenciador de contexto do banco: engine e sessao por request.

Ponto importante: o engine e criado uma vez e compartilhado. O Postgres aceita
conexoes TCP, e abrir uma por request custaria um round-trip so para o
handshake -- sem contar o custo de fazer o TLS renegociar.
"""

from __future__ import annotations

import logging
from collections.abc import AsyncIterator

from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

logger = logging.getLogger("simulab.db")

_engine = None
_session_factory: async_sessionmaker[AsyncSession] | None = None


def _criar_engine():
    settings = get_settings()
    return create_async_engine(
        settings.database_url,
        # O pool so e criado em dev/test. Em producao a conexao vem do
        # PgBouncer, e um pool local de 5 workers somado ao do PgBouncer estoura
        # o limite de conexao do Postgres.
        pool_pre_ping=True,
        # Pool dimensionado por ambiente. Em dev com um uvicorn e poucos
        # testes, 5 conexoes bastam. Em producao o numero e apertado porque
        # uvicorn roda com varios workers e cada um manteria seu proprio pool:
        # 4 workers x 5 = 20 conexoes para um Postgres que aceita 100.
        pool_size=settings.db_pool_size,
        max_overflow=settings.db_max_overflow,
        # 30s: mais que isso e o proxy ja cortou a conexao ociosa, e a proxima
        # query levaria segundos para falhar. Menos que isso wastes o
        # intervalo entre requisicoes de um usuario humano.
        pool_recycle=1800,
        echo=settings.debug,
    )


def get_engine():
    """Engine global, criada na primeira chamada."""
    global _engine
    if _engine is None:
        _engine = _criar_engine()
    return _engine


def get_session_factory() -> async_sessionmaker[AsyncSession]:
    """Fabrica de sessoes global."""
    global _session_factory
    if _session_factory is None:
        _session_factory = async_sessionmaker(
            get_engine(),
            expire_on_commit=False,
            autoflush=False,
        )
    return _session_factory


async def get_session() -> AsyncIterator[AsyncSession]:
    """Dependencia do FastAPI: uma sessao por request, com rollback."""
    async with get_session_factory()() as session:
        try:
            yield session
        except Exception:
            # Qualquer erro nao tratado devolve a transacao. Sem isso, uma
            # exception em um endpoint deixaria a conexao com a transacao
            # aberta e o lock retido ate o timeout do Postgres.
            await session.rollback()
            raise


async def dispose_engine() -> None:
    """Fecha o pool. Chamado no shutdown da app e no fim dos scripts."""
    global _engine, _session_factory
    if _engine is not None:
        await _engine.dispose()
        _engine = None
        _session_factory = None
        logger.info("engine do banco descartada")


__all__ = ["dispose_engine", "get_engine", "get_session", "get_session_factory"]
