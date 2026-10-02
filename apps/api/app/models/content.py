"""Conteudo: simulados, questoes e itens sem multiplca escolha.

Relacionamento com a prova:

* ``simulados.exam_id`` e FK -- o vinculo simulado <-> prova. O ``exam_code``
  tambem e guardado desnormalizado em ``simulados.exam_code`` porque e o que o
  pipeline em Node ja emite e o que o catalogo filtra.
* ``questions.area_id`` e FK para ``exam_areas`` (ADR-007). O campo
  ``area_label`` preserva o texto original, que hoje e a unica ligacao
  disponivel: os JSONs do pipeline tem ``domain`` como string livre em ingles
  e ``domains[].code`` vazio.
"""

from __future__ import annotations

import enum
from datetime import datetime
from typing import Any
from uuid import UUID

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.dialects.postgresql import UUID as PGUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, created_at_col, updated_at_col, uuid_pk

# Exam e ExamArea vivem em taxonomy; content.py e a camada acima. Importar
# direcionalmente mantem a dependencia de baixo para cima, sem ciclo.
from app.models.taxonomy import Exam, ExamArea


class SimuladoSource(enum.StrEnum):
    """Quem produziu o conteudo."""

    #: Da curadoria do produto (os 10 simulados atuais).
    CURATED = "curated"
    #: Simulado privado do usuario, nunca entra no catalogo publico.
    USER = "user"
    #: Simulado de outro usuario, publicado apos passar por moderacao.
    COMMUNITY = "community"


class SimuladoStatus(enum.StrEnum):
    """Workflow de publicacao. Ver ADR-002."""

    DRAFT = "draft"
    IN_REVIEW = "in_review"
    PUBLISHED = "published"
    REJECTED = "rejected"
    ARCHIVED = "archived"


class QuestionType(enum.StrEnum):
    """Tipo do item.

    A decisao de produto e "somente resposta unica", e ``SINGLE_CHOICE`` e o
    unico valor implementado no v1. O enum existe para que a extensao para
    multi-selecao ou ordenacao seja um INSERT de dados, nao de schema.
    """

    SINGLE_CHOICE = "single_choice"


class TaskKind(enum.StrEnum):
    """Item sem multiplca escolha. Nenhum implementado no v1 (ADR-010)."""

    ESSAY = "essay"
    NUMERIC = "numeric"
    SHORT_ANSWER = "short_answer"


class Simulado(Base):
    """Um simulado, sempre ligado a uma prova da taxonomia."""

    __tablename__ = "simulados"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_simulados_slug"),
        CheckConstraint(
            "source IN ('curated', 'user', 'community')", name="source_enum"
        ),
        CheckConstraint(
            "status IN ('draft', 'in_review', 'published', 'rejected', 'archived')",
            name="status_enum",
        ),
        # Conteudo de comunidade sempre tem autor; curadoria usa author_id nulo.
        CheckConstraint(
            "source = 'curated' OR author_id IS NOT NULL", name="community_requires_author"
        ),
        Index("ix_simulados_exam_status", "exam_id", "status"),
        Index("ix_simulados_published", "published_at"),
    )

    id: Mapped[UUID] = uuid_pk()
    slug: Mapped[str] = mapped_column(String(160), nullable=False)
    exam_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("exams.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    #: Desnormalizado a partir de exams.code no momento da importacao.
    exam_code: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    source: Mapped[str] = mapped_column(
        String(16), default=SimuladoSource.CURATED.value, nullable=False
    )
    status: Mapped[str] = mapped_column(
        String(16), default=SimuladoStatus.DRAFT.value, nullable=False
    )
    #: UUID sem FK: a tabela `users` nasce na Fase 2 (auth). A constraint e
    #: adicionada na migration do/users para nao deixar orfao.
    author_id: Mapped[UUID | None] = mapped_column(
        PGUUID(as_uuid=True), nullable=True, index=True
    )

    # A regra de aprovacao de verdade vive em exams.scoring_rule. Aqui fica
    # apenas o texto editorial que o app mostra ("720/1000 escalado").
    pass_description: Mapped[str] = mapped_column(Text, default="", nullable=False)
    recommended_minutes: Mapped[int | None] = mapped_column(Integer)

    # --- Moderacao --------------------------------------------------------
    review_note: Mapped[str | None] = mapped_column(Text)
    reviewed_by: Mapped[UUID | None] = mapped_column(PGUUID(as_uuid=True), nullable=True)
    reviewed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = created_at_col()
    updated_at: Mapped[datetime] = updated_at_col()

    exam: Mapped[Exam] = relationship(back_populates="simulados")
    questions: Mapped[list[Question]] = relationship(
        back_populates="simulado",
        cascade="all, delete-orphan",
        order_by="Question.position",
    )


class Question(Base):
    """Questao de escolha unica.

    ``correct_answer`` e ``explanation`` sao o gabarito. NUNCA podem chegar ao
    cliente antes da submissao -- ver ``app/queries/attempts.py`` (Fase 3) e o
    teste que faz grep por ``correct_answer`` no payload.
    """

    __tablename__ = "questions"
    __table_args__ = (
        UniqueConstraint("simulado_id", "position", name="uq_questions_simulado_position"),
        CheckConstraint("type = 'single_choice'", name="type_enum"),
        CheckConstraint("position >= 0", name="position_non_negative"),
        CheckConstraint("correct_answer IS NOT NULL", name="correct_answer_required"),
        Index("ix_questions_area", "area_id"),
    )

    id: Mapped[UUID] = uuid_pk()
    simulado_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("simulados.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    #: 0-based. A posicao e estavel: a ordem exibida no dia da prova vem de
    #: attempts.question_order, embaralhada por tentativa.
    position: Mapped[int] = mapped_column(Integer, nullable=False)
    #: Nulo para conteudo de comunidade com area nao mapeada no blueprint.
    area_id: Mapped[UUID | None] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("exam_areas.id", ondelete="SET NULL"),
        nullable=True,
    )
    #: Texto original da area, preservado porque hoje e o unico vinculo que o
    #: JSON do pipeline oferece. some de valor quando area_id for resolvido.
    area_label: Mapped[str | None] = mapped_column(String(200))
    type: Mapped[str] = mapped_column(
        String(24), default=QuestionType.SINGLE_CHOICE.value, nullable=False
    )
    text: Mapped[str] = mapped_column(Text, nullable=False)
    #: [{"key": "A", "text": "..."}] -- lido sempre junto, nunca campo a campo.
    options: Mapped[list[dict[str, str]]] = mapped_column(JSONB, nullable=False)
    #: Figuras. Vazio no catalogo de TI; obrigatorio em ENEM (ADR-011).
    media: Mapped[list[dict[str, Any]]] = mapped_column(JSONB, default=list, nullable=False)
    correct_answer: Mapped[str] = mapped_column(String(4), nullable=False)
    explanation: Mapped[str] = mapped_column(Text, default="", nullable=False)
    created_at: Mapped[datetime] = created_at_col()

    simulado: Mapped[Simulado] = relationship(back_populates="questions")
    area: Mapped[ExamArea | None] = relationship(back_populates="questions")

    @property
    def correct_text(self) -> str:
        """Texto da alternativa correta. Usado pelo gerenciador de gabarito."""
        for option in self.options:
            if option.get("key") == self.correct_answer:
                return str(option.get("text", ""))
        return ""


class ExamTask(Base):
    """Item sem multiplca escolha: redacao, numerico, resposta curta.

    Tabela vazia no v1 por decisao (ADR-010). Existe agora para que ENEM
    entre depois sem migracao de schema -- a interface e a rubrica ja tem lugar.
    """

    __tablename__ = "exam_tasks"
    __table_args__ = (
        CheckConstraint(
            "kind IN ('essay', 'numeric', 'short_answer')", name="kind_enum"
        ),
        UniqueConstraint("exam_id", "code", name="uq_exam_tasks_exam_code"),
        CheckConstraint("max_score IS NULL OR max_score > 0", name="max_score_positive"),
    )

    id: Mapped[UUID] = uuid_pk()
    exam_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("exams.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    #: Codigo estavel dentro da prova ("T1", "T2"). Chave do blueprint e
    #: criterio do seed idempotente: sem coluna propria, a deduplicacao
    #: teria que parsear `instructions`, que e texto livre.
    code: Mapped[str] = mapped_column(String(32), nullable=False)
    kind: Mapped[str] = mapped_column(String(24), nullable=False)
    instructions: Mapped[str] = mapped_column(Text, default="", nullable=False)
    max_score: Mapped[int | None] = mapped_column(Integer)
    #: Competencias da redacao do ENEM: 5 criterios de 0 a 2, total 120.
    rubric: Mapped[list[dict[str, Any]]] = mapped_column(JSONB, default=list, nullable=False)
    weight: Mapped[float | None] = mapped_column(Numeric(5, 2))
    time_limit_seconds: Mapped[int | None] = mapped_column(Integer)
    position: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    created_at: Mapped[datetime] = created_at_col()

    exam: Mapped[Exam] = relationship(back_populates="tasks")


__all__ = [
    "ExamTask",
    "Question",
    "QuestionType",
    "Simulado",
    "SimuladoSource",
    "SimuladoStatus",
    "TaskKind",
]
