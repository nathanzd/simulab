"""Testes de integracao contra o PostgreSQL de verdade.

Requerem ``DATABASE_URL`` apontando para um banco com as migrations aplicadas.
Sem isso, sao pulados em vez de falhar: o ``pytest`` deve passar tanto no
checkout limpo quanto no ambiente com Docker.

O que estes testes tentam pegar, que os de mapper nao pegam: CHECK violado,
FK orfa, tipo jsonb que nao serializa, e divergencia entre o que o modelo
declara e o que o Postgres aceitou de fato.
"""

from __future__ import annotations

import asyncio
import os
from collections.abc import AsyncIterator

import pytest
import pytest_asyncio
from sqlalchemy import delete, func, select, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.models import (
    Certifier,
    Exam,
    ExamArea,
    ExamFamily,
    ExamTask,
    Question,
    Simulado,
)
from app.scripts.seed import seed_taxonomia

pytestmark = pytest.mark.integration

DATABASE_URL = os.getenv("DATABASE_URL", "")


def _banco_disponivel() -> bool:
    if not DATABASE_URL:
        return False
    try:
        asyncio.run(_ping())
    except Exception:
        return False
    return True


async def _ping() -> None:
    engine = create_async_engine(DATABASE_URL, poolclass=None)
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
    finally:
        await engine.dispose()


async def _tem_migrations() -> bool:
    """Verifica se as tabelas de dominio existem.

    Conectar no banco nao basta: um Postgres de teste com zero migrations
    aceitaria a conexao e reprovaria 10 testes com "relation does not exist",
    o que parece falha de codigo e nao e. Pular com mensagem clara e melhor.
    """
    engine = create_async_engine(DATABASE_URL, poolclass=None)
    try:
        async with engine.connect() as conn:
            result = await conn.execute(
                text(
                    "SELECT count(*) FROM information_schema.tables "
                    "WHERE table_schema = 'public' AND table_name = 'exams'"
                )
            )
            return (result.scalar() or 0) > 0
    finally:
        await engine.dispose()


_banco_ok = _banco_disponivel()
_migrations_ok = False
if _banco_ok:
    try:
        _migrations_ok = asyncio.run(_tem_migrations())
    except Exception:
        _migrations_ok = False


requires_db = pytest.mark.skipif(
    not _banco_ok,
    reason="requer DATABASE_URL valido; suba com docker compose up -d db",
)
requires_schema = pytest.mark.skipif(
    not (_banco_ok and _migrations_ok),
    reason="requer migrations aplicadas; rode alembic upgrade head",
)


@pytest_asyncio.fixture
async def session() -> AsyncIterator[AsyncSession]:
    """Sessao com rollback automatico.

    Cada teste roda numa transacao que nunca chega ao banco. Isso mantem o
    ``seed`` e os testes interfering uns com os outros sem precisar truncar
    tabelas entre eles.
    """
    engine = create_async_engine(DATABASE_URL)
    factory = async_sessionmaker(engine, expire_on_commit=False)
    async with factory() as session:
        yield session
        await session.rollback()
    await engine.dispose()


@pytest_asyncio.fixture
async def session_committed() -> AsyncIterator[AsyncSession]:
    """Sessao que faz commit de verdade, para testar constraints do Postgres.

    Um CHECK so e violado de verdade quando o INSERT chega ao servidor; por
    isso este fixture existe separado do rollback.

    O teardown limpa as linhas de teste em ordem de filhos para pais, para que
    um teste que apaga um exam de verdade nao deixe residuo que derrube a
    suite inteira no run seguinte.
    """
    engine = create_async_engine(DATABASE_URL)
    factory = async_sessionmaker(engine, expire_on_commit=False)
    async with factory() as session:
        yield session
    await engine.dispose()
    # A limpeza vai de filhos para pais e e explicita por tabela, em vez de
    # "DELETE WHERE slug LIKE 'zz%'": o cleanup e parte do contrato do fixture,
    # e um LIKE amplo demais acabaria removendo o catalogo curado real.
    #
    # A ordem importa: questions e simulados referenciam exams, que por sua vez
    # referencia exam_families. Apagar exams antes das tabelas filhas estoura
    # a FK -- foi o que aconteceu na primeira versao deste fixture.
    engine = create_async_engine(DATABASE_URL)
    async with engine.begin() as conn:
        await conn.execute(
            text("DELETE FROM questions WHERE simulado_id IN (SELECT id FROM simulados WHERE slug LIKE 'zz-%' OR slug LIKE 'test-%')")
        )
        await conn.execute(
            text("DELETE FROM simulados WHERE slug LIKE 'zz-%' OR slug LIKE 'test-%'")
        )
        await conn.execute(text("DELETE FROM exams WHERE code LIKE 'ZZ-%'"))
        # exam_families antes de certifiers: a FK exam_families.certifier_id
        # aponta para la. Sem esta ordem, um run interrompido deixaria a familia
        # orfa e o slug zz-test-* colidiria com a unicidade no run seguinte.
        await conn.execute(text("DELETE FROM exam_families WHERE slug LIKE 'zz-%'"))
        await conn.execute(text("DELETE FROM certifiers WHERE slug LIKE 'zz-%'"))

    # Blueprint e reescrito no fim. Um teste apaga exams/areas para provar o
    # CASCADE, e sem restaurar o seed o banco ficaria sem blueprint: o
    # `run_import` seguinte resolveria todo domain como NULL e o resultado
    # pareceria um bug do importador.
    #
    # O seed e idempotente e reconcilia areas por `code`, entao rodar aqui e
    # seguro mesmo quando a taxonomia ja estava completa.
    engine = create_async_engine(DATABASE_URL)
    async with async_sessionmaker(engine, expire_on_commit=False)() as session:
        await seed_taxonomia(session)
    await engine.dispose()


@requires_schema
class TestSeed:
    async def test_seed_cria_a_taxonomia_aws(self, session: AsyncSession) -> None:
        await seed_taxonomia(session)

        certifiers = await session.scalar(
            select(func.count()).select_from(Certifier).where(Certifier.slug == "aws")
        )
        assert certifiers == 1

        exams = (
            await session.execute(
                select(Exam.code).order_by(Exam.code)
            )
        ).scalars().all()
        assert "CLF-C02" in exams
        assert "SAA-C03" in exams

    async def test_pesos_do_blueprint_saa_somam_100(self, session: AsyncSession) -> None:
        """Blueprint errado aqui corrompe a analise de readiness do T0."""
        from decimal import Decimal

        await seed_taxonomia(session)

        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))
        areas = (
            await session.execute(
                select(ExamArea).where(ExamArea.exam_id == exam.id)
            )
        ).scalars().all()

        total = sum(Decimal(area.weight) for area in areas)
        assert total == Decimal(100), f"pesos SAA somam {total}, esperado 100"
        assert len(areas) == 6

    async def test_regra_de_pontuacao_cai_como_jsonb(
        self, session: AsyncSession
    ) -> None:
        """O erro classico aqui e Decimal dentro de jsonb.

        ``Decimal`` nao e serializavel por ``json.dumps``, entao o INSERT
        estoura. Este teste fixa o formato aceito pelo driver.
        """
        await seed_taxonomia(session)

        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))
        rule = exam.scoring_rule

        assert rule["pass_score"] == 720
        assert rule["max_score"] == 1000
        # Depois do round-trip pelo banco, a chave existe e e comparavel.
        assert rule["correct_points"] == 1
        assert rule["incorrect_points"] == 0

    async def test_seed_e_idempotente(self, session: AsyncSession) -> None:
        await seed_taxonomia(session)
        antes = await session.scalar(select(func.count()).select_from(ExamArea))

        await seed_taxonomia(session)
        await seed_taxonomia(session)
        depois = await session.scalar(select(func.count()).select_from(ExamArea))

        assert antes == depois, "rodar o seed duas vezes duplicou blueprint"

    async def test_rubrica_da_tarefa_usa_competencias_do_enem(
        self, session: AsyncSession
    ) -> None:
        """5 competencias de 0 a 2 = 100 pontos, o padrao real da redacao ENEM."""
        await seed_taxonomia(session)

        tasks = (
            await session.execute(select(ExamTask).where(ExamTask.max_score == 5))
        ).scalars().all()
        assert tasks, "nenhuma tarefa semeada"

        rubric = tasks[0].rubric
        assert len(rubric) == 5
        assert all(item["max"] == 2 for item in rubric)
        assert sum(item["max"] for item in rubric) == 10


@requires_schema
class TestConstraints:
    """Constraints que so o Postgres pode validar."""

    async def test_slug_duplicado_e_rejeitado(
        self, session_committed: AsyncSession
    ) -> None:
        session = session_committed
        certifier = Certifier(name="Teste", slug="zz-test-dup")
        session.add(certifier)
        await session.commit()

        session.add(Certifier(name="Teste 2", slug="zz-test-dup"))
        with pytest.raises(IntegrityError):
            await session.commit()
        await session.rollback()

    async def test_exam_precisa_de_familia_valida(
        self, session_committed: AsyncSession
    ) -> None:
        import uuid

        session = session_committed
        session.add(
            Exam(
                exam_family_id=uuid.uuid4(),
                code="ZZ-TEST-ORFAO",
                name="Orfao",
                scoring_mode="binary",
            )
        )
        with pytest.raises(IntegrityError):
            await session.commit()
        await session.rollback()

    async def test_scoring_mode_invalido_e_rejeitado(
        self, session_committed: AsyncSession
    ) -> None:
        session = session_committed
        await seed_taxonomia(session)
        family = await session.scalar(
            select(ExamFamily).where(ExamFamily.slug == "aws-solutions-architect-associate")
        )

        session.add(
            Exam(
                exam_family_id=family.id,
                code="ZZ-TEST-MODE",
                name="Modo invalido",
                scoring_mode="sorteio",
            )
        )
        with pytest.raises(IntegrityError):
            await session.commit()
        await session.rollback()

    async def test_community_exige_autor(
        self, session_committed: AsyncSession
    ) -> None:
        """A regra que impede spam no catalogo publico.

        ``ck_simulados_community_requires_author`` exige author_id quando a
        origem e community. Sem autor, o conteudo nao poderia ser moderado nem
        contactado.
        """
        session = session_committed
        await seed_taxonomia(session)
        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))

        session.add(
            Simulado(
                exam_id=exam.id,
                slug="zz-test-community",
                title="Comunidade sem autor",
                exam_code=exam.code,
                source="community",
                status="published",
                author_id=None,
            )
        )
        with pytest.raises(IntegrityError):
            await session.commit()
        await session.rollback()

    async def test_curated_pode_ser_publicado_sem_autor(
        self, session_committed: AsyncSession
    ) -> None:
        """Conteudo curado e da casa; nao faz sentido exigir autor."""
        session = session_committed
        await seed_taxonomia(session)
        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))

        session.add(
            Simulado(
                exam_id=exam.id,
                slug="zz-test-curated",
                title="Curado sem autor",
                exam_code=exam.code,
                source="curated",
                status="published",
                author_id=None,
            )
        )
        await session.commit()

        saved = await session.scalar(
            select(Simulado).where(Simulado.slug == "zz-test-curated")
        )
        assert saved is not None


@requires_schema
class TestIntegridadeReferencial:
    async def test_apagar_exam_apaga_areas_e_tarefas(
        self, session_committed: AsyncSession
    ) -> None:
        """ON DELETE CASCADE de areas e tarefas, conferido no banco.

        Usa uma familia e uma prova descartaveis em vez de SAA-C03: o catalogo
        importado aponta para SAA-C03 com ``ondelete=RESTRICT``, entao apagar a
        prova real seria barrado pela FK -- comportamento correto e coberto por
        ``test_apagar_exam_com_conteudo_e_recusado``.
        """
        session = session_committed
        await seed_taxonomia(session)

        family = ExamFamily(
            certifier_id=(await session.scalar(
                select(Certifier).where(Certifier.slug == "aws")
            )).id,
            slug="zz-test-cascade",
            name="Familia descartavel",
        )
        session.add(family)
        await session.flush()

        exam = Exam(
            exam_family_id=family.id,
            code="ZZ-CASCADE",
            name="Prova descartavel",
            scoring_mode="binary",
        )
        session.add(exam)
        await session.flush()

        session.add_all(
            [
                ExamArea(exam_id=exam.id, code="1", name_en="Area A", position=1),
                ExamArea(exam_id=exam.id, code="2", name_en="Area B", position=2),
                ExamTask(exam_id=exam.id, code="T1", kind="essay", max_score=5, position=1),
            ]
        )
        await session.commit()
        exam_id = exam.id

        await session.execute(delete(Exam).where(Exam.id == exam_id))
        await session.commit()

        assert (
            await session.scalar(
                select(func.count())
                .select_from(ExamArea)
                .where(ExamArea.exam_id == exam_id)
            )
            == 0
        ), "exam_areas sobreviveram ao CASCADE"
        assert (
            await session.scalar(
                select(func.count())
                .select_from(ExamTask)
                .where(ExamTask.exam_id == exam_id)
            )
            == 0
        ), "exam_tasks sobreviveram ao CASCADE"

    async def test_apagar_exam_com_conteudo_e_recusado(
        self, session_committed: AsyncSession
    ) -> None:
        """``simulados.exam_id`` e RESTRICT, e de proposito.

        Apagar uma prova que ja tem simulados publicados destruiria historico
        de tentativas e entregaria ao usuario uma prova que sumiu do meio do
        caminho. A prova se aposenta (``is_active=False``, ``retires_at``); o
        conteudo permanece.
        """
        session = session_committed
        await seed_taxonomia(session)

        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))
        # Guarda o id antes do rollback: o rollback expira todos os objetos da
        # sessao, e ler `exam.id` depois disso tentaria um lazy refresh fora
        # do greenlet do asyncpg, estourando MissingGreenlet.
        exam_id = exam.id
        tem_conteudo = await session.scalar(
            select(func.count())
            .select_from(Simulado)
            .where(Simulado.exam_id == exam_id)
        )
        if tem_conteudo == 0:
            pytest.skip("catalogo nao importado; RESTRICT nao observavel")

        with pytest.raises(IntegrityError):
            await session.execute(delete(Exam).where(Exam.id == exam_id))
            await session.commit()
        await session.rollback()

        sobrevivente = await session.get(Exam, exam_id)
        assert sobrevivente is not None, "a prova foi apagada apesar do RESTRICT"

    async def test_apagar_area_preserva_questao_e_limpa_area_id(
        self, session_committed: AsyncSession
    ) -> None:
        """ON DELETE SET NULL em questions.area_id.

        Perder o vinculo com a area e aceitavel; perder a questao inteira nao
        seria. E uma questao de comunidade pode nem ter area mapeada.
        """
        session = session_committed
        await seed_taxonomia(session)

        exam = await session.scalar(select(Exam).where(Exam.code == "SAA-C03"))
        area = await session.scalar(
            select(ExamArea)
            .where(ExamArea.exam_id == exam.id)
            .order_by(ExamArea.position)
            .limit(1)
        )

        simulado = Simulado(
            exam_id=exam.id,
            slug="zz-test-setnull",
            title="Teste SET NULL",
            # exam_code e NOT NULL e denormalizado de exams.code de proposito:
            # o catalogo filtra por ele direto, sem JOIN. Herdar esse valor de
            # exams.code no momento da criacao cabe ao importador, nao ao
            # default da coluna -- e por isso que o teste o informa.
            exam_code=exam.code,
            source="curated",
            status="draft",
        )
        session.add(simulado)
        await session.flush()

        questao = Question(
            simulado_id=simulado.id,
            position=0,
            area_id=area.id,
            type="single_choice",
            text="Pergunta de teste",
            options=[],
            correct_answer="a",
            explanation="Explicacao de teste",
        )
        session.add(questao)
        await session.commit()
        question_id = questao.id

        await session.execute(delete(ExamArea).where(ExamArea.id == area.id))
        await session.commit()

        # expire_all e obrigatorio: sem isso `session.get` devolve o objeto do
        # identity map, ainda com o area_id antigo, e o teste passaria por
        # acidente num valor em cache. O objetivo e reler do Postgres.
        session.expire_all()

        sobrevivente = await session.get(Question, question_id)
        assert sobrevivente is not None, "questao foi apagada junto com a area"

        area_id_lido = await session.scalar(
            select(Question.area_id).where(Question.id == question_id)
        )
        assert area_id_lido is None, "SET NULL nao limpou questions.area_id"
