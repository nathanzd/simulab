"""Taxonomia de provas: certifier -> exam_family -> exam -> exam_areas.

Esta hierarquia e o que permite adicionar uma certificacao com 4 INSERTs e
zero codigo (ADR-007), e e a entrada da formula de readiness do T0.

`exam_areas.weight` e `max_score` sao ambos anulaveis porque os dois padroes
coexistem:

* certificacao usa peso percentual (SAA-C03: Secure 30%, Resilient 26%, ...)
* prova generica usa nota maxima por area (ENEM: 1000 por area)

`exams.scoring_rule` e jsonb, e nao colunas, porque a media final do ENEM nao
e linear -- o peso da redacao varia conforme a nota dela. Ver ADR-007.
"""

from __future__ import annotations

import enum
from datetime import date, datetime
from typing import TYPE_CHECKING, Any
from uuid import UUID

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Date,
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

if TYPE_CHECKING:
    # Apenas para o type checker. As anotacoes ficam como string porque
    # content.py importa este modulo, e resolver por anotacao aqui criaria
    # ciclo entre os dois.
    from app.models.content import ExamTask, Question, Simulado


class ScoringMode(enum.StrEnum):
    """Como a prova e pontuada. Determina o motor de scoring e a estrategia do T0."""

    #: certo/errado com threshold unico -- AWS, Azure, CompTIA, ITIL
    BINARY = "binary"
    #: certo +100, branco +50, errado 0 -- ENEM eLENCA
    TRIAGEM = "triagem"
    #: media ponderada de areas -- vestibular, concurso
    COMPOSITE = "composite"


class Certifier(Base):
    """Organizadora que emite a certificacao. AWS, Microsoft, INEP..."""

    __tablename__ = "certifiers"

    id: Mapped[UUID] = uuid_pk()
    slug: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(128), nullable=False)
    icon_url: Mapped[str | None] = mapped_column(String(512))
    #: True para as 6 certificadoras que ja vinham em lib/certifiers.js
    is_builtin: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = created_at_col()

    families: Mapped[list[ExamFamily]] = relationship(
        back_populates="certifier", cascade="all, delete-orphan"
    )


class ExamFamily(Base):
    """Familia de prova, atravessa versoes.

    Cobre os dois padroes de versionamento com uma so entidade:
    * bump de certificacao -- "AWS Solutions Architect Associate"
      -> SAA-C02, SAA-C03
    * edicao anual -- "ENEM" -> ENEM 2025, ENEM 2026
    """

    __tablename__ = "exam_families"

    id: Mapped[UUID] = uuid_pk()
    certifier_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("certifiers.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    slug: Mapped[str] = mapped_column(String(96), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    vendor_url: Mapped[str | None] = mapped_column(String(512))
    description: Mapped[str | None] = mapped_column(Text)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = created_at_col()

    certifier: Mapped[Certifier] = relationship(back_populates="families")
    exams: Mapped[list[Exam]] = relationship(
        back_populates="family", cascade="all, delete-orphan"
    )


class Exam(Base):
    """Uma prova concreta, com regra de pontuacao propria."""

    __tablename__ = "exams"
    __table_args__ = (
        UniqueConstraint("exam_family_id", "code", name="uq_exams_family_code"),
        CheckConstraint(
            "scoring_mode IN ('binary', 'triagem', 'composite')",
            name="scoring_mode_enum",
        ),
        CheckConstraint("duration_minutes IS NULL OR duration_minutes > 0", name="duration_positive"),
        CheckConstraint("question_count IS NULL OR question_count > 0", name="question_count_positive"),
        Index("ix_exams_active", "is_active"),
    )

    id: Mapped[UUID] = uuid_pk()
    exam_family_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("exam_families.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    code: Mapped[str] = mapped_column(String(32), nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    #: Rotulo de versao legivel. Guardado alem do `code` porque o INEP reusa
    #: o mesmo codigo por anos e a distincao e o ano.
    version: Mapped[str | None] = mapped_column(String(32))
    question_count: Mapped[int | None] = mapped_column(Integer)
    duration_minutes: Mapped[int | None] = mapped_column(Integer)
    scoring_mode: Mapped[str] = mapped_column(
        String(16), default=ScoringMode.BINARY.value, nullable=False
    )
    #: Ex.: {"type":"binary","min_correct_pct":72,"raw_min":720,"raw_max":1000}
    scoring_rule: Mapped[dict[str, Any]] = mapped_column(JSONB, default=dict, nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    launched_at: Mapped[date | None] = mapped_column(Date)
    #: Prova antiga continua no banco e continua auditavel depois de aposentar.
    retires_at: Mapped[date | None] = mapped_column(Date)
    created_at: Mapped[datetime] = created_at_col()
    updated_at: Mapped[datetime] = updated_at_col()

    family: Mapped[ExamFamily] = relationship(back_populates="exams")
    areas: Mapped[list[ExamArea]] = relationship(
        back_populates="exam",
        cascade="all, delete-orphan",
        order_by="ExamArea.position",
    )
    # Simulado e ExamTask sao definidos em app.models.content, que importa este
    # modulo. A anotacao fica como string e o relationship recebe o alvo
    # explicito, porque resolver por anotacao aqui criaria dependencia
    # circular entre os dois modulos.
    simulados: Mapped[list[Simulado]] = relationship(
        "Simulado", back_populates="exam", cascade="all, delete-orphan"
    )
    tasks: Mapped[list[ExamTask]] = relationship(
        "ExamTask", back_populates="exam", cascade="all, delete-orphan"
    )

    @property
    def mode(self) -> ScoringMode:
        return ScoringMode(self.scoring_mode)


class ExamArea(Base):
    """Area de conhecimento da prova, com peso ou nota maxima.

    `weight` e `max_score` sao mutuamente exclusivos na pratica, mas nao no
    schema: um examen triagem pode ter ambos (peso no plano de estudos, nota
    maxima no calculo da media).
    """

    __tablename__ = "exam_areas"
    __table_args__ = (
        UniqueConstraint("exam_id", "code", name="uq_exam_areas_exam_code"),
        CheckConstraint("weight IS NULL OR weight >= 0", name="weight_non_negative"),
        CheckConstraint("max_score IS NULL OR max_score > 0", name="max_score_positive"),
    )

    id: Mapped[UUID] = uuid_pk()
    exam_id: Mapped[UUID] = mapped_column(
        PGUUID(as_uuid=True),
        ForeignKey("exams.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    #: Codigo estavel, independente do nome. Vazio nos JSONs do pipeline atual
    #: (ADR-007); o importador resolve por nome e preenche.
    code: Mapped[str] = mapped_column(String(32), nullable=False)
    name_pt: Mapped[str | None] = mapped_column(String(200))
    #: O catalogo atual esta em ingles; name_pt fica para quando houver traducao.
    name_en: Mapped[str | None] = mapped_column(String(200))
    #: Percentual no plano de estudos. Soma 100 nos exames binary.
    weight: Mapped[float | None] = mapped_column(Numeric(5, 2))
    #: Nota maxima da area, para triagem e composite.
    max_score: Mapped[int | None] = mapped_column(Integer)
    position: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    description: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = created_at_col()

    exam: Mapped[Exam] = relationship(back_populates="areas")
    # Questoes sao filhas de Simulado, nao desta tabela; o link existe para o
    # T0 somar "erros desta area" sem varre as 65 questoes uma a uma. Por isso
    # e viewonly: a FK em questions ja e o caminho de escrita.
    questions: Mapped[list[Question]] = relationship(
        "Question", back_populates="area", viewonly=True
    )

    @property
    def display_name(self) -> str:
        return self.name_pt or self.name_en or self.code


__all__ = [
    "Base",
    "Certifier",
    "Exam",
    "ExamArea",
    "ExamFamily",
    "ScoringMode",
]
