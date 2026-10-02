"""Modelos SQLAlchemy. Importe este modulo para registrar tudo no metadata.

O Alembic le ``Base.metadata`` de ca; e a API importa os modelos por ca
tambem. Se um modelo novo nao for listado aqui, ele nao aparece na migration.
"""

from app.db.base import Base
from app.models.content import (
    ExamTask,
    Question,
    QuestionType,
    Simulado,
    SimuladoSource,
    SimuladoStatus,
    TaskKind,
)
from app.models.taxonomy import (
    Certifier,
    Exam,
    ExamArea,
    ExamFamily,
    ScoringMode,
)

__all__ = [
    "Base",
    "Certifier",
    "Exam",
    "ExamArea",
    "ExamFamily",
    "ExamTask",
    "Question",
    "QuestionType",
    "ScoringMode",
    "Simulado",
    "SimuladoSource",
    "SimuladoStatus",
    "TaskKind",
]
