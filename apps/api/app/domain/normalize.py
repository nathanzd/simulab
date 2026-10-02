"""Port 1:1 de ``lib/normalize.js``.

Validador canonico do Simulab. E o unico caminho de entrada de conteudo no
sistema: usao pelo importador de JSON dos simulados, pelo upload de simulado
autoral e (no futuro) pelo parser de PDF do INEP.

Regra de ouro do port: comportamento identico ao original, incluindo os
quirks do JavaScript. Os testes em ``tests/domain/test_normalize.py`` sao
traducao literal dos 12 testes de ``test/normalize.test.mjs``.

Quirks do JS que foram preservados de proposito:

* ``??`` (null-coalescing) so substitui em ``null``/``undefined``. O ``or`` do
  Python tambem substitui em ``""`` e ``0``, entao usamos ``_first()`` -- usar
  ``or`` aqui divergiria silenciosamente (ex.: ``examCode: ""``).
* ``Number(x) || null`` converte ``0`` em ``None``.
* ``String(x)`` em booleano devolve ``"true"``/``"false"``; ``str(True)`` do
  Python devolve ``"True"``. Por isso existe ``_js_str()``.
* A geracao de id aleatorio quando o JSON nao traz ``id`` foi mantida.
"""

from __future__ import annotations

import re
import uuid
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field

# Extrai o codigo da prova de um titulo como "AWS (SAA-C03) Simulado 01".
_EXAM_CODE_IN_TITLE = re.compile(r"\(([A-Z]{2,5}-[A-Z0-9]{2,4})\)")


def _first(*values: Any) -> Any:
    """Equivalente ao operador ``??`` do JavaScript.

    Retorna o primeiro valor que nao seja ``None``. Diferente de ``or``, nao
    trata ``""`` e ``0`` como ausentes -- que e exatamente a semantica do ``??``.
    """
    for value in values:
        if value is not None:
            return value
    return None


def _js_str(value: Any) -> str:
    """``String(x)`` do JavaScript, incluindo booleanos em minusculo."""
    if isinstance(value, bool):
        return "true" if value else "false"
    if value is None:
        return "null"
    if isinstance(value, (dict, list)):
        return "[object Object]" if isinstance(value, dict) else ",".join(str(v) for v in value)
    return str(value)


def _js_number(value: Any) -> float | None:
    """``Number(x) || null`` do JavaScript: ``0`` e nao-numerico viram ``None``."""
    if value is None or isinstance(value, bool):
        return None
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    # NaN e o negativo zero do JavaScript caem no falsy do "|| null"
    if number != number or number == 0:
        return None
    return number


def _int_or_none(value: float | None) -> int | None:
    """Converte para int preservando ``None`` (``0`` ja virou ``None`` antes)."""
    return int(value) if value is not None else None


def _option_key(index: int) -> str:
    """A, B, C... posicional, como no original."""
    return chr(ord("A") + index)


# ---------------------------------------------------------------------------
# Modelos de saida
# ---------------------------------------------------------------------------


class Option(BaseModel):
    """Alternativa de uma questao de escolha unica."""

    model_config = ConfigDict(populate_by_name=True)

    key: str
    text: str


class Domain(BaseModel):
    """Area de conhecimento declarada no cabecalho do simulado.

    ``code`` vem vazio nos JSONs gerados pelo pipeline atual; o importador
    resolve para a FK ``exam_areas`` pelo nome. Guardamos os dois campos.
    """

    model_config = ConfigDict(populate_by_name=True)

    name: str
    code: str = ""
    weight: float | None = None


class Question(BaseModel):
    """Questao normalizada.

    ``correct_answer`` e ``explanation`` NUNCA podem ser enviados ao cliente
    antes da submissao da tentativa. Ver ``app/queries/attempts.py``.
    """

    model_config = ConfigDict(populate_by_name=True)

    id: int | str
    domain: str | None = None
    text: str
    options: list[Option]
    correct_answer: str | None = Field(default=None, alias="correctAnswer")
    explanation: str = ""


class Simulado(BaseModel):
    """Simulado normalizado, pronto para o importador."""

    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    exam_code: str = Field(default="", alias="examCode")
    certification: str = ""
    certifier: str = ""
    recommended_minutes: int | None = Field(default=None, alias="recommendedMinutes")
    pass_threshold: float | None = Field(default=None, alias="passThreshold")
    pass_description: str = Field(default="", alias="passDescription")
    domains: list[Domain] = Field(default_factory=list)
    questions: list[Question]


class NormalizeResult(BaseModel):
    """Espelha o retorno de ``normalize.js``: ``{ok, errors}`` ou ``{ok, data}``."""

    ok: bool
    errors: list[str] = Field(default_factory=list)
    data: Simulado | None = None


ScoringMode = Literal["binary", "triagem", "composite"]


# ---------------------------------------------------------------------------
# Normalizacao
# ---------------------------------------------------------------------------


def normalize(raw: Any) -> NormalizeResult:
    """Normaliza e valida um JSON de simulado.

    Aceita objeto ou array de questoes, e uma serie de aliases em ingles e
    portugues nos campos (ver ``lib/normalize.js``). Nunca levanta excecao:
    devolve ``NormalizeResult`` com ``ok=False`` e a lista de erros, para que o
    importador possa reportar todos os problemas de uma vez.
    """
    data: Any = raw
    if isinstance(data, list):
        data = {"questions": data}
    if not isinstance(data, dict):
        return NormalizeResult(
            ok=False,
            errors=["JSON invalido: esperado um objeto ou array de questoes."],
        )

    questions_raw = _first(data.get("questions"), data.get("perguntas"), data.get("questoes"))
    if not isinstance(questions_raw, list) or not questions_raw:
        return NormalizeResult(
            ok=False,
            errors=['Nenhuma questao encontrada (campo "questions"/"perguntas" vazio).'],
        )

    questions: list[Question] = []
    errors: list[str] = []

    for index, question_raw in enumerate(questions_raw):
        number = index + 1
        if not isinstance(question_raw, dict):
            errors.append(f"Questao {number}: item invalido.")
            continue

        options = _normalize_options(_first(
            question_raw.get("options"),
            question_raw.get("alternatives"),
            question_raw.get("alternativas"),
            question_raw.get("opcoes"),
        ))

        # O "" final importa: sem ele, campo ausente viraria a string "null"
        # (String(null) === "null" em JS).
        text = _js_str(
            _first(
                question_raw.get("text"),
                question_raw.get("question"),
                question_raw.get("pergunta"),
                question_raw.get("enunciado"),
                "",
            )
        ).strip()

        keys = [option.key for option in options]
        correct = _js_str(
            _first(
                question_raw.get("correctAnswer"),
                question_raw.get("answer"),
                question_raw.get("correct"),
                question_raw.get("resposta"),
                question_raw.get("gabarito"),
            )
        ).strip().upper()
        has_correct = correct in keys

        if not text:
            errors.append(f"Questao {number}: texto vazio.")
        if len(options) < 2:
            errors.append(f"Questao {number}: menos de 2 alternativas.")
        if not has_correct:
            shown = correct or "vazia"
            errors.append(
                f'Questao {number}: resposta correta ("{shown}") nao corresponde '
                "a nenhuma alternativa."
            )

        questions.append(
            Question(
                id=_first(
                    question_raw.get("id"),
                    question_raw.get("numero"),
                    question_raw.get("number"),
                    number,
                ),
                domain=_first(question_raw.get("domain"), question_raw.get("dominio")),
                text=text,
                options=options,
                correct_answer=correct if has_correct else None,
                explanation=_js_str(
                    _first(
                        question_raw.get("explanation"),
                        question_raw.get("explicacao"),
                        question_raw.get("comentario"),
                        "",
                    )
                ).strip(),
            )
        )

    if errors:
        return NormalizeResult(ok=False, errors=errors)

    title = _js_str(_first(data.get("title"), data.get("name"), "Simulado"))
    code_match = _EXAM_CODE_IN_TITLE.search(title)
    explicit_code = data.get("examCode")

    return NormalizeResult(
        ok=True,
        data=Simulado(
            id=_js_str(
                _first(data.get("id"), f"json-{uuid.uuid4().hex[:6]}")
            ),
            title=title,
            exam_code=_js_str(
                _first(explicit_code, code_match.group(1) if code_match else "")
            ),
            certification=_js_str(
                _first(
                    data.get("certification"),
                    data.get("certificacao"),
                    data.get("certificationName"),
                    "",
                )
            ).strip(),
            certifier=_js_str(
                _first(
                    data.get("certifier"),
                    data.get("certificadora"),
                    "",
                )
            ).strip(),
            # Number(x ?? 0) || null: 0 e nao-numerico viram None.
            recommended_minutes=_int_or_none(
                _js_number(_first(data.get("recommendedMinutes"), data.get("tempo"), 0))
            ),
            pass_threshold=_js_number(
                _first(
                    data.get("passThreshold"),
                    data.get("passScore"),
                    data.get("notaMinima"),
                    0,
                )
            ),
            pass_description=_js_str(_first(data.get("passDescription"), "")).strip(),
            domains=_normalize_domains(data.get("domains")),
            questions=questions,
        ),
    )


def _normalize_options(options_raw: Any) -> list[Option]:
    """Aceita lista de strings, de objetos com ``key``/``text`` e aliases em portugues."""
    options: list[Option] = []
    if not isinstance(options_raw, list):
        return options

    for index, option_raw in enumerate(options_raw):
        if isinstance(option_raw, str):
            options.append(Option(key=_option_key(index), text=option_raw.strip()))
            continue
        if not isinstance(option_raw, dict):
            continue
        key = _js_str(
            _first(
                option_raw.get("key"),
                option_raw.get("letra"),
                option_raw.get("chave"),
                _option_key(index),
            )
        ).upper()
        text = _js_str(
            _first(
                option_raw.get("text"),
                option_raw.get("value"),
                option_raw.get("texto"),
                "",
            )
        ).strip()
        if key and text:
            options.append(Option(key=key, text=text))

    return options


def _normalize_domains(domains_raw: Any) -> list[Domain]:
    """Aceita lista de strings ou de objetos; strings viram Domain sem peso."""
    if not isinstance(domains_raw, list):
        return []

    domains: list[Domain] = []
    for domain_raw in domains_raw:
        if isinstance(domain_raw, str):
            name = domain_raw.strip()
            if name:
                domains.append(Domain(name=name))
            continue
        if not isinstance(domain_raw, dict):
            continue
        name = _js_str(_first(domain_raw.get("name"), "")).strip()
        if not name:
            continue
        domains.append(
            Domain(
                name=name,
                code=_js_str(domain_raw.get("code") or "").strip(),
                weight=_js_number(domain_raw.get("weight")),
            )
        )
    return domains
