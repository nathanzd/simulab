"""Catalogo publico: certificadoras, provas e simulados.

Somente leitura, e somente de conteudo publicado. A autoracao (criar, revisar,
publicar) entra na Fase 6 com autenticacao; ate la, nao existe rota de escrita
neste modulo -- o que fecha o `POST /api/simulados` sem autenticacao que
existe no runtime Node atual.
"""

from __future__ import annotations

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.db.session import get_session
from app.models import (
    Certifier,
    Exam,
    ExamFamily,
    Question,
    Simulado,
    SimuladoStatus,
)
from app.schemas.catalog import (
    CertifierOut,
    ExamAreaOut,
    ExamFamilyOut,
    ExamOut,
    SimuladoListOut,
    SimuladoOut,
)

router = APIRouter(tags=["catalogo"])

SessionDep = Annotated[AsyncSession, Depends(get_session)]


@router.get("/certifiers", response_model=list[CertifierOut])
async def listar_certificadores(session: SessionDep) -> list[CertifierOut]:
    """Certificadoras ativas, com quantas provas cada uma tem."""
    ExamFamilyCount = (
        select(func.count(ExamFamily.id))
        .join(Exam, Exam.exam_family_id == ExamFamily.id)
        .where(Exam.is_active.is_(True))
        .where(ExamFamily.id == Certifier.id)
        .correlate(Certifier)
        .scalar_subquery()
    )

    rows = await session.execute(
        select(Certifier, ExamFamilyCount.label("exam_count"))
        .where(Certifier.is_active.is_(True))
        .order_by(Certifier.name)
    )

    return [
        CertifierOut(
            slug=certifier.slug,
            name=certifier.name,
            icon_url=certifier.icon_url,
            is_builtin=certifier.is_builtin,
            exam_count=exam_count or 0,
        )
        for certifier, exam_count in rows.all()
    ]


@router.get("/exam-families", response_model=list[ExamFamilyOut])
async def listar_familias(session: SessionDep) -> list[ExamFamilyOut]:
    """Familias de prova com suas provas ativas e os blueprints."""
    rows = await session.execute(
        select(ExamFamily, Certifier)
        .join(Certifier, Certifier.id == ExamFamily.certifier_id)
        .options(
            selectinload(ExamFamily.exams)
            .selectinload(Exam.areas),
            selectinload(ExamFamily.certifier),
        )
        .where(ExamFamily.is_active.is_(True))
        .order_by(ExamFamily.name)
    )

    return [
        ExamFamilyOut(
            slug=family.slug,
            name=family.name,
            vendor_url=family.vendor_url,
            description=family.description,
            certifier_slug=family.certifier.slug,
            certifier_name=family.certifier.name,
            exams=[
                _exam_out(exam) for exam in family.exams if exam.is_active
            ],
        )
        for family, _certifier in rows.all()
    ]


@router.get("/exams", response_model=list[ExamOut])
async def listar_exams(
    session: SessionDep,
    certifier: Annotated[str | None, Query(description="slug da certificadora")] = None,
    include_inactive: Annotated[bool, Query(description="incluir provas aposentadas")] = False,
) -> list[ExamOut]:
    """Provas ativas, opcionalmente filtradas por certificadora."""
    query = (
        select(Exam)
        .join(ExamFamily, ExamFamily.id == Exam.exam_family_id)
        .options(selectinload(Exam.areas))
        .order_by(Exam.code)
    )
    if not include_inactive:
        query = query.where(Exam.is_active.is_(True))
    if certifier:
        query = query.join(Certifier, Certifier.id == ExamFamily.certifier_id).where(
            Certifier.slug == certifier
        )

    exams = (await session.execute(query)).scalars().unique().all()
    return [_exam_out(exam) for exam in exams]


@router.get("/exams/{code}", response_model=ExamOut)
async def obter_exam(code: str, session: SessionDep) -> ExamOut:
    """Uma prova pelo codigo, com o blueprint completo."""
    exam = await session.scalar(
        select(Exam).options(selectinload(Exam.areas)).where(Exam.code == code)
    )
    if exam is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail=f"Prova {code!r} nao encontrada"
        )
    return _exam_out(exam)


@router.get("/exams/{code}/areas", response_model=list[ExamAreaOut])
async def listar_areas(code: str, session: SessionDep) -> list[ExamAreaOut]:
    """Blueprint da prova: as areas com peso e nota maxima.

    Endpoint separado porque o app mobile baixa isso uma vez e guarda em cache;
    a lista completa de simulados muda toda vez que o admin publica.
    """
    exam = await session.scalar(
        select(Exam).options(selectinload(Exam.areas)).where(Exam.code == code)
    )
    if exam is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail=f"Prova {code!r} nao encontrada"
        )
    return [
        ExamAreaOut(
            code=area.code,
            name=area.display_name,
            weight=float(area.weight) if area.weight is not None else None,
            max_score=area.max_score,
            position=area.position,
            description=area.description,
        )
        for area in exam.areas
    ]


@router.get("/simulados", response_model=SimuladoListOut)
async def listar_simulados(
    session: SessionDep,
    exam: Annotated[str | None, Query(description="codigo da prova")] = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> SimuladoListOut:
    """Simulados publicados.

    Retorna **apenas metadados**. As questoes so saem por tentativa, e o
    gabarito so depois de submeter (secao 5 do plano).
    """
    filters = [
        Simulado.status == SimuladoStatus.PUBLISHED.value,
        Simulado.is_active.is_(True),
    ]
    if exam:
        filters.append(Simulado.exam_code == exam)

    total = await session.scalar(
        select(func.count()).select_from(Simulado).where(*filters)
    )

    question_count = (
        select(func.count(Question.id))
        .where(Question.simulado_id == Simulado.id)
        .correlate(Simulado)
        .scalar_subquery()
    )

    rows = await session.execute(
        select(Simulado, Exam.name, question_count.label("question_count"))
        .join(Exam, Exam.id == Simulado.exam_id)
        .where(*filters)
        .order_by(Simulado.published_at.desc().nullslast(), Simulado.title)
        .limit(limit)
        .offset(offset)
    )

    return SimuladoListOut(
        items=[
            SimuladoOut(
                slug=simulado.slug,
                title=simulado.title,
                exam_code=simulado.exam_code,
                exam_name=exam_name,
                source=simulado.source,
                question_count=count or 0,
                recommended_minutes=simulado.recommended_minutes,
                pass_description=simulado.pass_description,
                published_at=simulado.published_at,
            )
            for simulado, exam_name, count in rows.all()
        ],
        total=total or 0,
        limit=limit,
        offset=offset,
    )


@router.get("/simulados/{slug}", response_model=SimuladoOut)
async def obter_simulado(slug: str, session: SessionDep) -> SimuladoOut:
    """Metadados de um simulado publicado.

    Nao retorna as questoes de proposito. Para attemptar, use
    ``POST /simulados/{slug}/attempts`` (Fase 3).
    """
    row = (
        await session.execute(
            select(Simulado, Exam.name)
            .join(Exam, Exam.id == Simulado.exam_id)
            .options(selectinload(Simulado.questions))
            .where(
                Simulado.slug == slug,
                Simulado.status == SimuladoStatus.PUBLISHED.value,
            )
        )
    ).one_or_none()

    if row is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail=f"Simulado {slug!r} nao encontrado"
        )

    simulado, exam_name = row
    return SimuladoOut(
        slug=simulado.slug,
        title=simulado.title,
        exam_code=simulado.exam_code,
        exam_name=exam_name,
        source=simulado.source,
        question_count=len(simulado.questions),
        recommended_minutes=simulado.recommended_minutes,
        pass_description=simulado.pass_description,
        published_at=simulado.published_at,
    )


def _exam_out(exam: Exam) -> ExamOut:
    return ExamOut(
        code=exam.code,
        name=exam.name,
        version=exam.version,
        question_count=exam.question_count,
        duration_minutes=exam.duration_minutes,
        scoring_mode=exam.scoring_mode,
        scoring_rule=exam.scoring_rule or {},
        is_active=exam.is_active,
        launched_at=exam.launched_at,
        areas=[
            ExamAreaOut(
                code=area.code,
                name=area.display_name,
                weight=float(area.weight) if area.weight is not None else None,
                max_score=area.max_score,
                position=area.position,
                description=area.description,
            )
            for area in exam.areas
        ],
    )
