"""Base declarativa do SQLAlchemy e colunas reutilizaveis.

As colunas reutilizaveis sao **funcoes**, e nao instancias. Um objeto ``Column``
pertence a uma unica ``Table``; reutilizar a mesma instancia em varias tabelas
levanta ``Column object 'id' already assigned to Table``. Cada chamada devolve
uma coluna nova.
"""

from __future__ import annotations

import uuid
from typing import Any

from sqlalchemy import DateTime, MetaData, func
from sqlalchemy.dialects.postgresql import UUID as PGUUID
from sqlalchemy.orm import DeclarativeBase, mapped_column

# Convencao de nomes explicita: o Alembic gera migrations deterministicas e o
# downgrade nunca depende do nome automatico do Postgres.
NAMING_CONVENTION = {
    "ix": "ix_%(table_name)s_%(column_0_N_name)s",
    "uq": "uq_%(table_name)s_%(column_0_N_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_N_name)s",
    "pk": "pk_%(table_name)s",
}


class Base(DeclarativeBase):
    """Base de todos os modelos."""

    metadata = MetaData(naming_convention=NAMING_CONVENTION)


def uuid_pk() -> Any:
    """Chave primaria UUID gerada pela aplicacao."""
    return mapped_column(PGUUID(as_uuid=True), primary_key=True, default=uuid.uuid4)


def created_at_col() -> Any:
    """Timestamp de criacao, preenchido pelo servidor."""
    return mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)


def updated_at_col() -> Any:
    """Timestamp de atualizacao, atualizado pelo servidor."""
    return mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )


__all__ = ["Base", "created_at_col", "updated_at_col", "uuid_pk"]
