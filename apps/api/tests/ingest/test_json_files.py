"""Testes do importador JSON -> PostgreSQL.

Cobrem o parsing, a resolucao de dominio e a idempotencia. O parsing e
testado sem banco; a gravacao exige o schema aplicado.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from app.ingest.json_files import (
    SIMULADOS_DIR,
    ImportReport,
    _normalizar,
    _sem_prefixo_domain,
    _tokens,
    importar_json,
    resolver_domain,
)
from tests.test_integration_db import DATABASE_URL, requires_schema

pytestmark = pytest.mark.integration


# ---------------------------------------------------------------------------
# Normalizacao e matching -- sem banco
# ---------------------------------------------------------------------------


def test_normalizar_remove_acento_e_pontuacao() -> None:
    assert _normalizar("Billing, Pricing, and Support") == "billing pricing and support"
    assert _normalizar("Tecnologia da Informação") == "tecnologia da informacao"
    # EN DASH (U+2013) e travessao usual em blueprint; vira espaco, como os
    # outros separadores.
    assert _normalizar("S3 - Glacier!") == "s3 glacier"


def test_sem_prefixo_domain() -> None:
    assert _sem_prefixo_domain("domain 1 cloud fundamentals") == "cloud fundamentals"
    assert _sem_prefixo_domain("cloud fundamentals") == "cloud fundamentals"


def test_tokens_descarta_stopwords() -> None:
    """'and' nao discrimina e faria 'Cloud Concepts' casar com area errada."""
    tokens = _tokens("Cloud Technology and Services")
    assert "and" not in tokens
    assert {"cloud", "technology", "services"} <= tokens


class _AreaFalsa:
    """Stub de ExamArea. Evita banco nos testes de resolucao de dominio."""

    def __init__(self, code: str, name_en: str | None = None, name_pt: str | None = None):
        self.id = f"id-{code}"
        self.code = code
        self.name_en = name_en
        self.name_pt = name_pt


SAA_AREAS = [
    _AreaFalsa("1", "Domain 1: Design Secure Architectures"),
    _AreaFalsa("2", "Domain 2: Design Resilient Architectures"),
    _AreaFalsa("3", "Domain 3: Design High-Performing Architectures"),
    _AreaFalsa("4", "Domain 4: Design Cost-Optimized Architectures"),
    _AreaFalsa("5", "Domain 5: Design Operational Excellence Architectures"),
    _AreaFalsa("6", "Domain 6: Design Sustainability Architectures"),
]

CLF_AREAS = [
    _AreaFalsa("1", "Domain 1: Cloud Fundamentals"),
    _AreaFalsa("2", "Domain 2: Security and Compliance"),
    _AreaFalsa("3", "Domain 3: Cloud Technology and Services"),
    _AreaFalsa(
        "4", "Domain 4: Billing, Cost Management, and Cloud Resources Management"
    ),
]


class TestResolverDomain:
    def test_casa_pelo_nome_exato_da_area(self) -> None:
        resultado = resolver_domain("Security and Compliance", CLF_AREAS)
        assert resultado.area is not None
        assert resultado.area.code == "2"

    def test_casa_removendo_o_prefixo_domain_n(self) -> None:
        """O blueprint tem 'Domain 2:'; o JSON nao tem. Os dois lados sao
        comparados sem o prefixo."""
        resultado = resolver_domain(
            "Design Resilient Architectures", SAA_AREAS
        )
        assert resultado.area is not None
        assert resultado.area.code == "2"

    def test_alias_resolve_nome_diferente_do_blueprint(self) -> None:
        """'Cloud Concepts' (JSON) vs 'Cloud Fundamentals' (blueprint).

        Sem o alias, os dois nomes nao compartilham tokens suficientes e a
        area ficaria NULL, tirando 60 questoes do CLF da analise de area.
        """
        resultado = resolver_domain("Cloud Concepts", CLF_AREAS)
        assert resultado.area is not None, "alias nao resolveu"
        assert resultado.area.code == "1"

    def test_alias_de_billing(self) -> None:
        resultado = resolver_domain("Billing, Pricing, and Support", CLF_AREAS)
        assert resultado.area is not None
        assert resultado.area.code == "4"

    def test_nao_resolve_por_token_unico(self) -> None:
        """'cloud' aparece em 3 dominios do CLF. Um token sozinho nao pode
        decidir -- o resultado seria uma area arbitraria, e peso errado no T0
        e pior do que area nula."""
        resultado = resolver_domain("Amazon", CLF_AREAS)
        assert resultado.area is None

    def test_rotulo_vazio_nao_resolve(self) -> None:
        resultado = resolver_domain("", SAA_AREAS)
        assert resultado.area is None
        assert resultado.motivo == "rotulo vazio"

    def test_relatorio_motivo_e_preenchido(self) -> None:
        """Sem motivo, um NULL no banco seria inexplicavel na pratica."""
        resultado = resolver_domain("Dominio Inexistente", SAA_AREAS)
        assert resultado.area is None
        assert resultado.motivo


# ---------------------------------------------------------------------------
# Corpus real
# ---------------------------------------------------------------------------


def test_todos_os_json_do_repositorio_existem() -> None:
    """Guarda contra o importador rodar com zero arquivos em silencio."""
    arquivos = sorted(SIMULADOS_DIR.rglob("*.json"))
    assert len(arquivos) == 10, f"esperava 10 simulados, achei {len(arquivos)}"


def test_corpus_tem_10_simulados_com_65_questoes() -> None:
    for caminho in sorted(SIMULADOS_DIR.rglob("*.json")):
        dados = json.loads(caminho.read_text(encoding="utf-8"))
        assert dados["totalQuestions"] == 65, caminho.name
        assert len(dados["questions"]) == 65, caminho.name


def test_exam_codes_do_corpus_existem_no_blueprint_semeado() -> None:
    """O importador so aceita examCode que existe no banco.

    Se o seed deixar de semear uma prova, o importador passa a pular o
    conteudo dela silenciosamente -- por isso o teste falha aqui, e nao la.
    """
    semeados = {"SAA-C03", "CLF-C02"}
    for caminho in sorted(SIMULADOS_DIR.rglob("*.json")):
        dados = json.loads(caminho.read_text(encoding="utf-8"))
        assert dados["examCode"] in semeados, (
            f"{caminho.name}: examCode {dados['examCode']!r} fora do seed"
        )


def test_todo_domain_do_corpus_e_resolvivel() -> None:
    """Nenhum domain do conteudo pode ficar sem area.

    E o teste que pega alias faltando ou blueprint desatualizado antes de o
    dado chegar ao banco.
    """
    nao_resolvidos: dict[str, int] = {}
    for caminho in sorted(SIMULADOS_DIR.rglob("*.json")):
        dados = json.loads(caminho.read_text(encoding="utf-8"))
        areas = SAA_AREAS if dados["examCode"] == "SAA-C03" else CLF_AREAS
        for pergunta in dados["questions"]:
            resultado = resolver_domain(pergunta.get("domain", ""), areas)
            if resultado.area is None:
                nao_resolvidos[pergunta.get("domain", "(vazio)")] = (
                    nao_resolvidos.get(pergunta.get("domain", "(vazio)"), 0) + 1
                )

    assert not nao_resolvidos, f"domains sem area: {nao_resolvidos}"


def test_gabarito_sempre_existe_nas_alternativas() -> None:
    """correct_answer precisa apontar para uma alternativa real.

    Sem esta checagem, uma letra trocada na origem passaria pelo
    importador e so apareceria como "0 acertos" para o usuario.
    """
    for caminho in sorted(SIMULADOS_DIR.rglob("*.json")):
        dados = json.loads(caminho.read_text(encoding="utf-8"))
        for indice, pergunta in enumerate(dados["questions"]):
            letras = {o["key"] for o in pergunta["options"]}
            assert pergunta["correctAnswer"] in letras, (
                f"{caminho.name} q{indice + 1}: gabarito "
                f"{pergunta['correctAnswer']!r} fora de {sorted(letras)}"
            )


# ---------------------------------------------------------------------------
# Gravacao -- exige banco
# ---------------------------------------------------------------------------


@requires_schema
async def test_importa_e_reimporta_sem_duplicar(tmp_path: Path) -> None:
    """Idempotencia real: importar duas vezes deixa 65 questoes, nao 130."""
    from sqlalchemy import delete, func, select
    from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

    from app.models import Question, Simulado
    from app.scripts.seed import seed_taxonomia

    engine = create_async_engine(DATABASE_URL)
    factory = async_sessionmaker(engine, expire_on_commit=False)

    origem = json.loads(
        (SIMULADOS_DIR / "Simulados_AWS_SAA" / "Simulado_01.json").read_text(
            encoding="utf-8"
        )
    )
    # Slug proprio, para nao mexer no catalogo real.
    origem["id"] = "zz-test-import/Simulado_01"
    caminho = tmp_path / "Simulado_01.json"
    caminho.write_text(json.dumps(origem, ensure_ascii=False), encoding="utf-8")

    try:
        async with factory() as session:
            await seed_taxonomia(session)

            primeira = await importar_json(session, caminho)
            await session.commit()
            assert primeira.importados == 1
            assert primeira.questoes_inseridas == 65
            assert not primeira.dominios_nao_resolvidos, (
                f"domains sem area: {primeira.dominios_nao_resolvidos}"
            )

            segunda = await importar_json(session, caminho)
            await session.commit()
            assert segunda.importados == 0
            assert segunda.atualizados == 1

            total_simulados = await session.scalar(
                select(func.count())
                .select_from(Simulado)
                .where(Simulado.slug == "zz-test-import/Simulado_01")
            )
            total_questoes = await session.scalar(
                select(func.count())
                .select_from(Question)
                .join(Simulado, Simulado.id == Question.simulado_id)
                .where(Simulado.slug == "zz-test-import/Simulado_01")
            )

            # 65 e nao 130: a segunda execucao substitui, nao acumula.
            assert total_simulados == 1
            assert total_questoes == 65

            simulado = await session.scalar(
                select(Simulado).where(Simulado.slug == "zz-test-import/Simulado_01")
            )
            # exam_code denormalizado precisa bater com exams.code.
            assert simulado.exam_code == "SAA-C03"
            assert simulado.source == "curated"
            assert simulado.status == "draft"
    finally:
        async with factory() as session:
            simulado_id = await session.scalar(
                select(Simulado.id).where(Simulado.slug == "zz-test-import/Simulado_01")
            )
            if simulado_id:
                await session.execute(
                    delete(Question).where(Question.simulado_id == simulado_id)
                )
                await session.execute(
                    delete(Simulado).where(Simulado.id == simulado_id)
                )
                await session.commit()
        # A familia/prova descartaveis de outros testes usam prefixo proprio
        # e sao limpas pelo fixture session_committed.
        await engine.dispose()


@requires_schema
async def test_importador_reporta_exam_desconhecido(tmp_path: Path) -> None:
    """examCode sem prova correspondente e ignorado com aviso, nao erro fatal.

    Conteudo de uma prova que ainda nao foi cadastrada nao pode derrubar o
    restante do lote.
    """
    from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

    from app.scripts.seed import seed_taxonomia

    engine = create_async_engine(DATABASE_URL)
    factory = async_sessionmaker(engine, expire_on_commit=False)

    dados = json.loads(
        (SIMULADOS_DIR / "Simulados_AWS_SAA" / "Simulado_01.json").read_text(
            encoding="utf-8"
        )
    )
    dados["examCode"] = "ZZI-NAO-EXISTE"
    caminho = tmp_path / "x.json"
    caminho.write_text(json.dumps(dados, ensure_ascii=False), encoding="utf-8")

    try:
        async with factory() as session:
            await seed_taxonomia(session)
            report = await importar_json(session, caminho)
            assert report.ignorados == 1
            assert report.avisos, "ignorar sem avisar e falha silenciosa"
            assert any("ZZI-NAO-EXISTE" in a for a in report.avisos)
    finally:
        await engine.dispose()


def test_resumo_do_relatorio_lista_dominos_nao_resolvidos() -> None:
    """O resumo e a saida que o operador le no log do deploy."""
    report = ImportReport()
    report.dominios_nao_resolvidos["Cloud Concepts"] = 60
    resumo = report.resumo()

    assert "nao resolvidos" in resumo.lower()
    assert "Cloud Concepts" in resumo
    assert "x60" in resumo
