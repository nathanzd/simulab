"""Valida o catalogo real (10 simulados) atraves do port de ``normalize.js``.

Este e o teste-ponte entre o pipeline de conteudo em Node e a API em Python.
Se o conversor MD->JSON gerar um campo que o Python nao entende, ou se um
simulado for editado fora do formato, a falha aparece aqui e nao em producao.

Os JSONs vivem em ``simulados/`` na raiz do repositorio. Nao ha copia no
``apps/api``: a fonte unica do conteudo continua sendo a raiz.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest

from app.domain.normalize import normalize

# tests/domain/test_corpus.py -> domain -> tests -> api -> apps -> raiz
REPO_ROOT = Path(__file__).resolve().parents[4]
CATALOG_DIR = REPO_ROOT / "simulados"

# Valores esperados por certificadora, extraidos dos cabecalhos dos .md.
# Sao os mesmos numeros que o auditor Node confere em BLUEPRINTS -- o teste
# existe para detectar divergencia entre os dois lados.
ESPERADO: dict[str, dict[str, Any]] = {
    "Simulados_AWS_CCP": {
        "exam_code": "CLF-C02",
        "recommended_minutes": 90,
        "pass_threshold": 70.0,
        "total_questions": 65,
        "areas": {
            "Cloud Concepts": 26.0,
            "Security and Compliance": 25.0,
            "Cloud Technology and Services": 34.0,
            "Billing, Pricing, and Support": 15.0,
        },
    },
    "Simulados_AWS_SAA": {
        "exam_code": "SAA-C03",
        "recommended_minutes": 130,
        "pass_threshold": 72.0,
        "total_questions": 65,
        "areas": {
            "Design Secure Architectures": 30.0,
            "Design Resilient Architectures": 26.0,
            "Design High-Performing Architectures": 24.0,
            "Design Cost-Optimized Architectures": 20.0,
        },
    },
}

ARQUIVOS = sorted(
    path
    for path in CATALOG_DIR.rglob("*.json")
    if path.parent.name in ESPERADO
)


def _carregar(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def test_catalogo_esta_presente() -> None:
    """Trava de sanidade: o corpus nao pode sumir em silencio."""
    assert len(ARQUIVOS) == 10, f"esperados 10 simulados, achados {len(ARQUIVOS)}"


@pytest.mark.parametrize("path", ARQUIVOS, ids=lambda p: f"{p.parent.name}/{p.stem}")
def test_simulado_normaliza(path: Path) -> None:
    result = normalize(_carregar(path))

    assert result.ok is True, f"{path.name}: {result.errors}"
    assert result.data is not None

    esperado = ESPERADO[path.parent.name]
    data = result.data

    assert data.exam_code == esperado["exam_code"]
    assert data.recommended_minutes == esperado["recommended_minutes"]
    assert data.pass_threshold == esperado["pass_threshold"]
    assert len(data.questions) == esperado["total_questions"]


@pytest.mark.parametrize("path", ARQUIVOS, ids=lambda p: f"{p.parent.name}/{p.stem}")
def test_cada_questao_esta_completa(path: Path) -> None:
    result = normalize(_carregar(path))

    assert result.ok is True
    assert result.data is not None

    for question in result.data.questions:
        prefixo = f"{path.name} Q{question.id}"
        assert question.text, f"{prefixo}: enunciado vazio"
        assert question.correct_answer, f"{prefixo}: sem gabarito"
        assert len(question.options) >= 2, f"{prefixo}: menos de 2 alternativas"
        assert question.explanation, f"{prefixo}: sem explicacao"

        keys = [option.key for option in question.options]
        assert len(set(keys)) == len(keys), f"{prefixo}: letras de alternativa repetidas"
        assert question.correct_answer in keys, (
            f"{prefixo}: gabarito {question.correct_answer} fora das alternativas {keys}"
        )


@pytest.mark.parametrize("path", ARQUIVOS, ids=lambda p: f"{p.parent.name}/{p.stem}")
def test_pesos_das_areas_somam_100(path: Path) -> None:
    """``exam_areas.weight`` e a entrada da formula de readiness do T0.

    Se a soma nao fechar 100, o readiness ponderado fica sem sentido -- e o
    auditor Node nao pegaria isso, porque so compara com o BLUEPRINTS dele.
    """
    result = normalize(_carregar(path))

    assert result.ok is True
    assert result.data is not None

    total = sum(domain.weight or 0.0 for domain in result.data.domains)
    assert total == pytest.approx(100.0), f"{path.name}: pesos somam {total}, esperado 100"


@pytest.mark.parametrize("path", ARQUIVOS, ids=lambda p: f"{p.parent.name}/{p.stem}")
def test_areas_do_cabecalho_cobrem_todas_as_questoes(path: Path) -> None:
    """Documenta a fragilidade conhecida: o vinculo area<->questao e por TEXTO.

    O plano (ADR-007) troca isso por FK ``questions.area_id`` na Fase 1. Este
    teste e a rede de seguranca ate la: garante que o casamento por igualdade
    exata de string continua funcionando para o catalogo atual.
    """
    result = normalize(_carregar(path))

    assert result.ok is True
    assert result.data is not None

    areas_cabecalho = {domain.name for domain in result.data.domains}
    areas_questoes = {question.domain for question in result.data.questions}

    assert areas_questoes, f"{path.name}: nenhuma questao tem dominio"
    assert areas_questoes <= areas_cabecalho, (
        f"{path.name}: dominios de questao fora do cabecalho: {areas_questoes - areas_cabecalho}"
    )
    assert areas_cabecalho <= areas_questoes, (
        f"{path.name}: dominios do cabecalho sem questao: {areas_cabecalho - areas_questoes}"
    )


@pytest.mark.parametrize("path", ARQUIVOS, ids=lambda p: f"{p.parent.name}/{p.stem}")
def test_gabarito_esta_distribuido(path: Path) -> None:
    """65 questoes em 4 letras nao podem concentrating a resposta numa so.

    Concentrar quebra a avaliacao: o usuario que chuta A passaria. O
    embaralhamento round-robin do conversor existe para impedir isso, e o
    validador Python precisa continuar enxergando o resultado.
    """
    result = normalize(_carregar(path))

    assert result.ok is True
    assert result.data is not None

    distribuicao: dict[str, int] = {}
    for question in result.data.questions:
        assert question.correct_answer is not None
        distribuicao[question.correct_answer] = distribuicao.get(question.correct_answer, 0) + 1

    total = sum(distribuicao.values())
    for key, count in distribuicao.items():
        assert count >= (total / len(distribuicao)) - 2, (
            f"{path.name}: letra {key} com {count}/{total}, concentracao excessiva"
        )
