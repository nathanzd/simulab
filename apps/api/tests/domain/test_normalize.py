"""Traducao literal dos 5 testes de ``test/normalize.test.mjs``.

Objetivo: garantir que o port em Python se comporta exatamente como o
JavaScript original. Onde o nome do atributo muda (camelCase -> snake_case),
a traducao e registrada em comentario, porque e uma diferenca de
representacao e nao de comportamento.
"""

from typing import Any

import pytest

from app.domain.normalize import normalize


def test_aceita_formato_canonico() -> None:
    """Traducao de 'normalize aceita formato canonico'."""
    result = normalize(
        {
            "title": "AWS CCP - Teste",
            "examCode": "CLF-C02",
            "certifier": "aws",
            "certification": "Cloud Practitioner",
            "domains": [{"name": "Cloud Concepts", "weight": 24}],
            "questions": [
                {
                    "text": "O que e o AWS S3?",
                    "options": [
                        {"key": "A", "text": "Armazenamento de objetos"},
                        {"key": "B", "text": "Banco relacional"},
                    ],
                    "correctAnswer": "A",
                    "explanation": "S3 armazena objetos.",
                }
            ],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert len(result.data.questions) == 1
    # camelCase no JS -> snake_case no Python
    assert result.data.questions[0].correct_answer == "A"
    assert result.data.exam_code == "CLF-C02"
    assert result.data.certifier == "aws"


def test_aceita_alias_em_portugues() -> None:
    """Traducao de 'normalize aceita alias em portugues'."""
    result = normalize(
        {
            "certificadora": "AWS",
            "certificacao": "Cloud Practitioner",
            "questoes": [
                {
                    "enunciado": "Qual servico roda servidores virtuais?",
                    "alternativas": [
                        {"chave": "A", "texto": "EC2"},
                        {"chave": "B", "texto": "RDS"},
                    ],
                    "resposta": "A",
                    "comentario": "EC2 e maquina virtual.",
                }
            ],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert result.data.questions[0].options[0].key == "A"
    assert result.data.questions[0].correct_answer == "A"
    assert result.data.certifier == "AWS"


def test_rejeita_json_sem_questoes() -> None:
    """Traducao de 'normalize rejeita JSON sem questoes'."""
    result = normalize({"title": "Vazio", "questions": []})

    assert result.ok is False
    assert any("quest" in error.lower() for error in result.errors)


def test_rejeita_resposta_que_nao_bate_com_nenhuma_alternativa() -> None:
    """Traducao de 'normalize rejeita resposta que nao corresponde'."""
    result = normalize(
        {"questions": [{"text": "X?", "options": ["A", "B", "C"], "answer": "Z"}]}
    )

    assert result.ok is False
    assert any("correta" in error for error in result.errors)


def test_aceita_array_de_questoes_como_entrada() -> None:
    """Traducao de 'normalize aceita array de questoes como entrada'."""
    result = normalize([{"text": "Q1?", "options": ["Sim", "Nao"], "correctAnswer": "B"}])

    assert result.ok is True
    assert result.data is not None
    assert len(result.data.questions) == 1


# ---------------------------------------------------------------------------
# Regressoes dos quirks do JavaScript preservados no port
# ---------------------------------------------------------------------------


def test_exam_code_vazio_nao_cai_no_titulo() -> None:
    """``??`` nao e ``or``: ``examCode: ""`` precisa continuar vazio.

    Se usassemos ``or``, o titulo "AWS (SAA-C03) X" preencheria o campo e o
    importador associaria o simulado a prova errada.
    """
    result = normalize(
        {
            "title": "AWS (SAA-C03) Simulado 01",
            "examCode": "",
            "questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "a"}],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert result.data.exam_code == ""


def test_exam_code_extraido_do_titulo_quando_ausente() -> None:
    """Comportamento identico ao original quando o campo nao vem."""
    result = normalize(
        {
            "title": "AWS (SAA-C03) Simulado 01",
            "questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "a"}],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert result.data.exam_code == "SAA-C03"


def test_zero_vira_none_em_campos_numericos() -> None:
    """``Number(x) || null`` do JS converte ``0`` em ``None``."""
    result = normalize(
        {
            "title": "Sem tempos",
            "recommendedMinutes": 0,
            "passThreshold": 0,
            "questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "a"}],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert result.data.recommended_minutes is None
    assert result.data.pass_threshold is None


def test_numero_fracionario_de_pass_threshold_e_preservado() -> None:
    """72 precisa continuar 72.0, e nao virar 72 truncado nem None."""
    result = normalize(
        {
            "title": "SAA",
            "passThreshold": 72,
            "questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "a"}],
        }
    )

    assert result.ok is not None
    assert result.data is not None
    assert result.data.pass_threshold == 72.0


def test_booleano_e_stringificado_como_javascript() -> None:
    """``String(true)`` -> ``"true"``, nao ``"True"``."""
    result = normalize(
        {
            "title": True,  # entrada malformada de proposito
            "questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "a"}],
        }
    )

    assert result.ok is True
    assert result.data is not None
    assert result.data.title == "true"


def test_alternativa_sem_texto_e_descartada() -> None:
    """Opcoes com key mas sem texto somem, como no filtro do JS."""
    result = normalize(
        {
            "questions": [
                {
                    "text": "Q?",
                    "options": [
                        {"key": "A", "text": "valida"},
                        {"key": "B", "text": "   "},
                        {"key": "C", "text": "tambem valida"},
                    ],
                    "correctAnswer": "A",
                }
            ]
        }
    )

    assert result.ok is True
    assert result.data is not None
    keys = [option.key for option in result.data.questions[0].options]
    assert keys == ["A", "C"]


def test_gabarito_invalido_fica_none_mesmo_com_erro() -> None:
    """Quando ha erro, a pergunta e montada com ``correctAnswer: None``."""
    result = normalize(
        {"questions": [{"text": "Q?", "options": ["a", "b"], "correctAnswer": "Z"}]}
    )

    assert result.ok is False
    assert result.data is None
    assert any('"Z"' in error for error in result.errors)


def test_erros_acumulam_para_todas_as_questoes() -> None:
    """O importador precisa reportar todos os problemas de uma vez."""
    result = normalize(
        {
            "questions": [
                {"text": "", "options": ["a"], "correctAnswer": "a"},
                {"text": "Ok", "options": ["a", "b"], "correctAnswer": "z"},
            ]
        }
    )

    assert result.ok is False
    # Q1: texto vazio + menos de 2 alternativas; Q2: gabarito invalido
    assert len(result.errors) == 3


@pytest.mark.parametrize("entrada", [None, 42, "texto", True])
def test_entrada_nao_objeto_e_rejeitada(entrada: Any) -> None:
    """Array e aceito; qualquer outro tipo e erro."""
    result = normalize(entrada)

    assert result.ok is False
    assert result.errors == ["JSON invalido: esperado um objeto ou array de questoes."]
