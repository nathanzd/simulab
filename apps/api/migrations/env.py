"""Ambiente do Alembic, configurado para asyncpg.

Por que async: a aplicacao usa ``AsyncSession`` com asyncpg. O Alembic precisa
falar o mesmo idioma, senao cada migration abriria um pool sync separado e o
pool async da aplicacao ficaria invisivel para ele.

O Alembic fala asyncpg por ``run_sync``: o engine async executa a migration numa
conexao sync, e por isso existe apenas uma URL de verdade. Nao ha uma segunda
URL "sync" para sair de sincronia com a primeira.
"""

from __future__ import annotations

import asyncio
from logging.config import fileConfig

from alembic import context
from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from app.core.config import get_settings
from app.db.base import Base

# Importar o pacote de modelos registra TODAS as tabelas em Base.metadata.
# Sem este import, o autogenerate "acerta" apagando tabelas que ele nunca viu.
import app.models  # noqa: F401  isort:skip

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.database_url)

target_metadata = Base.metadata


def _includes_object(obj, name, type_, reflected, compare_to) -> bool:
    """Filtra o que o autogenerate compara."""
    if type_ == "table":
        # Nunca gerenciar a tabela de controle de versao do Alembic.
        return name != "alembic_version"
    return True


def run_migrations_offline() -> None:
    """Gera SQL sem conectar -- util para revisar a migration no CI."""
    context.configure(
        url=settings.database_url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
        compare_server_default=True,
        include_object=_includes_object,
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        compare_type=True,
        compare_server_default=True,
        include_object=_includes_object,
    )

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    """Conecta com asyncpg e roda as migrations no loop."""
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


def run_migrations_online() -> None:
    """Ponto de entrada do modo online."""
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
