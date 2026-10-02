"""Ponto de entrada da API do Simulab.

Fase 0: saude, readiness e catalogo de leitura. Autenticacao, tentativas e
billing entram nas fases seguintes.

O catalogo legado em Node (``server.js``) continua no ar em paralelo ate a
Fase 6 -- os dois leem o mesmo diretorio de conteudo, mas so o Python escreve
no banco.
"""

from __future__ import annotations

import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import catalog, health
from app.core.config import get_settings
from app.db.session import dispose_engine

logger = logging.getLogger("simulab.api")


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    settings = get_settings()
    logging.basicConfig(
        level=logging.DEBUG if settings.debug else logging.INFO,
        format="%(asctime)s %(levelname)-8s %(name)s %(message)s",
    )
    logger.info("API iniciando em %s", settings.app_env)
    yield
    await dispose_engine()
    logger.info("API encerrada")


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="Simulab API",
        version="0.1.0",
        description=(
            "API de simulados de certificacao com analytics e analise por IA. "
            "Fase 0: catalogo de leitura."
        ),
        lifespan=lifespan,
        docs_url="/docs",
        openapi_url="/openapi.json",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        # A API expoe so JSON. Permitir wildcard em Allow-Headers abriria porta
        # para headers que nao usamos.
        allow_headers=["Content-Type", "Authorization"],
        max_age=600,
    )

    # Raiz. O runtime Node servia o front estatico em "/"; aqui a raiz e
    # diagnostico, e o app React Native e servido pelo Expo/CDN.
    @app.get("/", tags=["saude"])
    async def root() -> dict[str, object]:
        return {
            "service": "simulab-api",
            "version": "0.1.0",
            "docs": "/docs",
            "health": "/health",
            "ready": "/ready",
        }

    app.include_router(health.router)
    app.include_router(catalog.router, prefix="/api")

    return app


app = create_app()
