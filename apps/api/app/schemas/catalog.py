"""Schemas de resposta do catalogo.

Regra estrutural: **nenhum schema deste modulo expoe `correct_answer` ou
`explanation`**. O gabarito so pode voltar em `GET /simulados/{slug}/preview`,
que exige dono ou staff, e na revisao de uma tentativa ja submetida (Fase 3).

A separacao e deliberada: se o gabarito entrar em um schema de listagem "por
acaso", ele volta a vazar para o cliente antes da prova, que e exatamente o
problema que a secao 5 do plano resolve.
"""

from __future__ import annotations

from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class ExamAreaOut(BaseModel):
    """Area de conhecimento de uma prova."""

    model_config = ConfigDict(from_attributes=True)

    code: str
    name: str
    weight: float | None = None
    max_score: int | None = None
    position: int
    description: str | None = None


class CertifierOut(BaseModel):
    """Certificadora, com a contagem de exams ativos."""

    model_config = ConfigDict(from_attributes=True)

    slug: str
    name: str
    icon_url: str | None = None
    is_builtin: bool
    exam_count: int = 0


class ExamOut(BaseModel):
    """Prova, com as areas do blueprint.

    Inclui `scoring_rule` porque o cliente precisa saber a regra ANTES de
    comecar a prova -- em especial no modo triagem, onde a estrategia de
    responder depende de saber que branco vale +50.
    """

    model_config = ConfigDict(from_attributes=True)

    code: str
    name: str
    version: str | None = None
    question_count: int | None = None
    duration_minutes: int | None = None
    scoring_mode: str
    scoring_rule: dict[str, object] = Field(default_factory=dict)
    is_active: bool
    launched_at: date | None = None
    areas: list[ExamAreaOut] = Field(default_factory=list)


class ExamFamilyOut(BaseModel):
    """Familia de prova, com as provas que a compõem."""

    model_config = ConfigDict(from_attributes=True)

    slug: str
    name: str
    vendor_url: str | None = None
    description: str | None = None
    certifier_slug: str | None = None
    certifier_name: str | None = None
    exams: list[ExamOut] = Field(default_factory=list)


class SimuladoOut(BaseModel):
    """Simulado do catalogo publico.

    Deliberadamente **sem** `questions`, `correct_answer` e `explanation`.
    O cliente precisa da lista para montar a vitrine; as questoes vem pela
    tentativa, e so depois de submeter vem a revisao.
    """

    model_config = ConfigDict(from_attributes=True)

    slug: str
    title: str
    exam_code: str
    exam_name: str | None = None
    source: str
    question_count: int = 0
    recommended_minutes: int | None = None
    pass_description: str = ""
    published_at: datetime | None = None


class SimuladoListOut(BaseModel):
    """Envelope da listagem, com paginacao desde o primeiro dia."""

    items: list[SimuladoOut]
    total: int
    limit: int
    offset: int
