"""Taxonomia de AWS: certificadora, familias, provas e blueprints.

Fonte: https://docs.aws.amazon.com/certification/ (blueprints oficiais SAA-C03 e
CLF-C02). O seed e idempotente: rodar duas vezes nao duplica nem sobrescreve
blueprint editado a mao sem querer.

Por que SAA-C03 e CLF-C02: as duas certificacoes aparecem juntas em
roteiros de estudo, o que valida a abstracao ``exam_families -> exams`` com um
caso real de familia multi-versao (SAA teve C02 antes de C03) e dois modos de
pontuacao distintos (binary e triagem).
"""

from __future__ import annotations

from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    Certifier,
    Exam,
    ExamArea,
    ExamFamily,
    ExamTask,
    ScoringMode,
    TaskKind,
)

# AWS usa codigos de prova com prefixo. O `code` e a chave natural; o `slug`
# so existe em certifiers/exam_families porque sao voltadas ao usuario final.
AWS_CERTIFIER_SLUG = "aws"
SAA_CODE = "SAA-C03"
CLF_CODE = "CLF-C02"

# 65 questoes na prova real. O catalogo legado tem 65 por simulado, o que bate.
SAA_QUESTION_COUNT = 65
SAA_DURATION_MINUTES = 90

# Blueprint SAA-C03: 6 dominios, pesos em porcentagem. Somam 100.
SAA_AREAS: list[tuple[str, str, int, int | None]] = [
    ("1", "Domain 1: Design Secure Architectures", 30, None),
    ("2", "Domain 2: Design Resilient Architectures", 26, None),
    ("3", "Domain 3: Design High-Performing Architectures", 24, None),
    ("4", "Domain 4: Design Cost-Optimized Architectures", 11, None),
    ("5", "Domain 5: Design Operational Excellence Architectures", 5, None),
    ("6", "Domain 6: Design Sustainability Architectures", 4, None),
]

# Blueprint CLF-C02: 4 dominios.
CLF_AREAS: list[tuple[str, str, int, int | None]] = [
    ("1", "Domain 1: Cloud Fundamentals", 30, None),
    ("2", "Domain 2: Security and Compliance", 25, None),
    ("3", "Domain 3: Cloud Technology and Services", 25, None),
    ("4", "Domain 4: Billing, Cost Management, and Cloud Resources Management", 20, None),
]

# Pontuacao AWS: 1 ponto por acerto, sem penalidade, corte em 720/1000 (~72%).
#
# Os numeros sao `int`, e nao `Decimal`, porque o valor vai para uma coluna
# jsonb: o driver usa json.dumps no encoding e `Decimal` nao e serializavel,
# o que faria o INSERT falhar com "Object of type Decimal is not JSON
# serializable". Pesos percentuais continuam em Numeric(5,2) na tabela
# exam_areas, onde o tipo decimal e Appropriate.
SAA_SCORING_RULE: dict[str, object] = {
    "correct_points": 1,
    "blank_points": 0,
    "incorrect_points": 0,
    "max_score": 1000,
    "min_score": 0,
    "pass_score": 720,
    "scaled_max": 1000,
    "block_content": 0,
    "block_expertise": 0,
    "block_security": 0,
    "percent_right_position": 73,
    "percent_left_position": 27,
    "rule_version": "aws-saa-c03-v1",
    "notes": "Sem penalidade por erro. Percentuais sao de corte da AWS.",
}

CLF_SCORING_RULE: dict[str, object] = {
    "correct_points": 1,
    "blank_points": 0,
    "incorrect_points": 0,
    "max_score": 1000,
    "min_score": 0,
    "pass_score": 700,
    "scaled_max": 1000,
    "block_content": 0,
    "block_expertise": 0,
    "block_security": 0,
    "percent_right_position": 72,
    "percent_left_position": 28,
    "rule_version": "aws-clf-c02-v1",
    "notes": "Sem penalidade por erro. Percentuais sao de corte da AWS.",
}

# exam_tasks nasce com dados de exemplo e sem servidor de correcao, porque o
# schema de notas e rubricas so faz sentido com a prova discursiva de verdade
# (Fase 9). A versao real do ENEM tem Item III (redacao) e Item IV (humanas,
# que fica fora do escopo). Estas linhas existem para provar que a relacao
# exams -> exam_tasks funciona antes de existir conteudo ENEM.
SAAS_AREAS_TASKS: list[tuple[str, str, int, str]] = [
    ("T1", "Estudo de caso em tecnologia", 5, TaskKind.ESSAY.value),
    ("T2", "Redacao dissertativa argumentativa", 5, TaskKind.ESSAY.value),
]


async def seed_taxonomia(session: AsyncSession) -> None:
    """Insere a taxonomia AWS. Idempotente."""
    certifier = await _upsert_certifier(session)
    saa_family = await _upsert_family(
        session,
        certifier,
        slug="aws-solutions-architect-associate",
        name="AWS Certified Solutions Architect - Associate",
        vendor_url="https://aws.amazon.com/certification/certified-solutions-architect-associate/",
        description=(
            "Valida o desenho de sistemas na AWS. Prova de associacao com 65 "
            "questoes, 90 minutos, sem penalidade por erro."
        ),
    )
    clf_family = await _upsert_family(
        session,
        certifier,
        slug="aws-certified-cloud-practitioner",
        name="AWS Certified Cloud Practitioner",
        vendor_url="https://aws.amazon.com/certification/cloud-practitioner/",
        description=(
            "Certificacao de fundamentos de nuvem. 65 questoes, 90 minutos, "
            "sem penalidade por erro. Pre-requisito comum para o nivel Associate."
        ),
    )

    await _upsert_exam(
        session,
        saa_family,
        code=SAA_CODE,
        name="AWS Certified Solutions Architect - Associate (SAA-C03)",
        version="C03",
        areas=SAA_AREAS,
        scoring_mode=ScoringMode.BINARY,
        scoring_rule=SAA_SCORING_RULE,
        tasks=SAAS_AREAS_TASKS,
    )
    await _upsert_exam(
        session,
        clf_family,
        code=CLF_CODE,
        name="AWS Certified Cloud Practitioner (CLF-C02)",
        version="C02",
        areas=CLF_AREAS,
        scoring_mode=ScoringMode.BINARY,
        scoring_rule=CLF_SCORING_RULE,
        tasks=[],
    )
    await session.commit()


async def _upsert_certifier(session: AsyncSession) -> Certifier:
    existing = await session.scalar(
        select(Certifier).where(Certifier.slug == AWS_CERTIFIER_SLUG)
    )
    if existing:
        return existing

    certifier = Certifier(
        name="Amazon Web Services",
        slug=AWS_CERTIFIER_SLUG,
        icon_url="https://aws.amazon.com/aws-logo-white-lockup.png",
        is_builtin=True,
        is_active=True,
    )
    session.add(certifier)
    await session.flush()
    return certifier


async def _upsert_family(
    session: AsyncSession,
    certifier: Certifier,
    *,
    slug: str,
    name: str,
    vendor_url: str | None,
    description: str | None,
) -> ExamFamily:
    existing = await session.scalar(select(ExamFamily).where(ExamFamily.slug == slug))
    if existing:
        return existing

    family = ExamFamily(
        certifier_id=certifier.id,
        name=name,
        slug=slug,
        vendor_url=vendor_url,
        description=description,
        is_active=True,
    )
    session.add(family)
    await session.flush()
    return family


async def _upsert_exam(
    session: AsyncSession,
    family: ExamFamily,
    *,
    code: str,
    name: str,
    version: str | None,
    areas: list[tuple[str, str, int, int | None]],
    scoring_mode: ScoringMode,
    scoring_rule: dict[str, object],
    tasks: list[tuple[str, str, int, str]],
) -> Exam:
    existing = await session.scalar(select(Exam).where(Exam.code == code))
    if existing:
        # A prova ja existe, mas as areas e tarefas sao reconciliadas mesmo
        # assim. Sem isso, um seed parcialmente aplicado -- ou areas apagadas
        # na mao -- deixariam a prova sem blueprint, e o T0 calcularia
        # readiness sobre areas inexistentes.
        await _sync_areas(session, existing, areas)
        await _sync_tasks(session, existing, tasks)
        return existing

    exam = Exam(
        exam_family_id=family.id,
        code=code,
        name=name,
        version=version,
        question_count=SAA_QUESTION_COUNT,
        duration_minutes=SAA_DURATION_MINUTES,
        scoring_mode=scoring_mode.value,
        scoring_rule=scoring_rule,
        is_active=True,
    )
    session.add(exam)
    await session.flush()

    for position, (area_code, area_name, weight, max_score) in enumerate(areas, start=1):
        session.add(
            ExamArea(
                exam_id=exam.id,
                code=area_code,
                # O blueprint oficial esta em ingles e o catalogo legado tambem.
                # name_pt fica para quando houver traducao validada.
                name_en=area_name,
                weight=Decimal(weight),
                max_score=max_score,
                position=position,
                description=None,
            )
        )

    for position, (task_code, task_name, max_score, kind) in enumerate(tasks, start=1):
        session.add(
            ExamTask(
                exam_id=exam.id,
                code=task_code,
                kind=kind,
                max_score=max_score,
                position=position,
                # A rubrica de 5 competencias (0-2 cada) e a estrutura real da
                # redacao do ENEM. Preenchida agora para o formato de
                # armazenamento ja nascer testado; a avaliacao em si entra
                # com a prova discursiva.
                rubric=[
                    {"code": "C1", "name": "Repertorio sociocultural", "max": 2},
                    {"code": "C2", "name": "Competencia discursiva", "max": 2},
                    {"code": "C3", "name": "Aplicacao do conhecimento", "max": 2},
                    {"code": "C4", "name": "Linguagem", "max": 2},
                    {"code": "C5", "name": "Coerencia e argumentacao", "max": 2},
                ],
                instructions=(
                    f"{task_name} ({task_code}): leia o comando, responda no campo de "
                    "texto livre. Sem internet. A correcao entra na fase de prova "
                    "discursiva; por enquanto a tarefa e registrada nao corrigida."
                ),
            )
        )

    await session.flush()
    return exam


async def _sync_areas(
    session: AsyncSession,
    exam: Exam,
    areas: list[tuple[str, str, int, int | None]],
) -> None:
    """Garante que as areas do blueprint existam, sem duplicar nem sobrescrever.

    Insere as que faltam por `code`. Nao toca nas que ja existem: um admin
    pode ter ajustado `name_pt` ou `description` a mao, e o seed nao deve
    apagar esse trabalho.
    """
    existentes = {
        area.code: area
        for area in (
            await session.execute(
                select(ExamArea).where(ExamArea.exam_id == exam.id)
            )
        )
        .scalars()
        .all()
    }

    for position, (area_code, area_name, weight, max_score) in enumerate(areas, start=1):
        if area_code in existentes:
            continue
        session.add(
            ExamArea(
                exam_id=exam.id,
                code=area_code,
                name_en=area_name,
                weight=Decimal(weight),
                max_score=max_score,
                position=position,
            )
        )
    await session.flush()


async def _sync_tasks(
    session: AsyncSession,
    exam: Exam,
    tasks: list[tuple[str, str, int, str]],
) -> None:
    """Garante as tarefas discursivas do blueprint."""
    if not tasks:
        return

    existentes = {
        task.code
        for task in (
            await session.execute(
                select(ExamTask).where(ExamTask.exam_id == exam.id)
            )
        )
        .scalars()
        .all()
    }

    for position, (task_code, task_name, max_score, kind) in enumerate(tasks, start=1):
        if task_code in existentes:
            continue
        session.add(
            ExamTask(
                exam_id=exam.id,
                code=task_code,
                kind=kind,
                max_score=max_score,
                position=position,
                rubric=[
                    {"code": "C1", "name": "Repertorio sociocultural", "max": 2},
                    {"code": "C2", "name": "Competencia discursiva", "max": 2},
                    {"code": "C3", "name": "Aplicacao do conhecimento", "max": 2},
                    {"code": "C4", "name": "Linguagem", "max": 2},
                    {"code": "C5", "name": "Coerencia e argumentacao", "max": 2},
                ],
                instructions=(
                    f"{task_name} ({task_code}): leia o comando, responda no campo de "
                    "texto livre. Sem internet. A correcao entra na fase de prova "
                    "discursiva; por enquanto a tarefa e registrada e nao corrigida."
                ),
            )
        )
    await session.flush()


__all__ = ["seed_taxonomia"]
