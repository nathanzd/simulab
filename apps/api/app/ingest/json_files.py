"""Importador dos simulados JSON do pipeline legado para o PostgreSQL.

Os JSONs em ``simulados/`` sao a saida de ``scripts/convert-md-to-json.js``. Este
modulo os le e grava em ``simulados`` + ``questions``.

Tres decisoes que moldam o codigo:

1. **Idempotencia por slug.** O slug vem do campo ``id`` do JSON
   (``Simulados_AWS_SAA/Simulado_01``). Rodar duas vezes atualiza, nao duplica.

2. **``area_id`` resolvido por nome, com fallback para NULL.** O JSON traz
   ``domain`` como texto livre, e o blueprint oficial usa "Domain 1: Design
   Secure Architectures". Nem sempre casa, e nem todas as areas do blueprint
   aparecem no conteudo -- o SAA do pipeline agrupa os 6 dominios oficiais em
   4. Domain nao resolvido vira ``area_id = NULL`` com ``area_label``
   preservado, e a divergencia e reportada. Perder o vinculo com a area e
   aceitavel; inventar um peso errado nao seria.

3. **Nunca valida conteudo, so transporta.** O ``normalize.py`` ja valida
   forma; aqui o objetivo e mover dados, e nao ser um segundo validador que
   diverge do Node.
"""

from __future__ import annotations

import json
import re
import unicodedata
from collections import Counter
from dataclasses import dataclass, field
from datetime import UTC, datetime
from pathlib import Path

from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models import Exam, ExamArea, Question, Simulado, SimuladoSource, SimuladoStatus

# Raiz do repositorio: apps/api/app/ingest/json_files.py -> ... -> repo
REPO_ROOT = Path(__file__).resolve().parents[4]
SIMULADOS_DIR = REPO_ROOT / "simulados"

# Nomes alternativos que o mesmo dominio recebe entre blueprint e conteudo.
# Sem isto, "Cloud Concepts" (JSON) nao casaria com "Cloud Fundamentals"
# (blueprint oficial) e perderia o vinculo.
#
# As chaves sao escritas como aparecem no JSON, com pontuacao. A busca passa
# por `_normalizar`, entao "Billing, Pricing, and Support" e a forma pontuada
# nao causam falha de correspondencia.
DOMAIN_ALIASES: dict[str, tuple[str, ...]] = {
    "Cloud Concepts": ("Cloud Fundamentals",),
    "Billing, Pricing, and Support": (
        "Billing, Cost Management, and Cloud Resources Management",
    ),
}

# Palavras ignoradas ao comparar nomes de dominio. "and" e "of" nao
# discriminam e fariam "Cloud Technology and Services" casar com qualquer coisa.
STOPWORDS = {"and", "of", "the", "a", "para", "com"}


@dataclass
class ResolvedDomain:
    """Resultado da tentativa de casar um domain do JSON com uma area."""

    rotulo_json: str
    area: ExamArea | None
    motivo: str


@dataclass
class ImportReport:
    """Resumo de uma execucao do importador."""

    importados: int = 0
    atualizados: int = 0
    ignorados: int = 0
    questoes_inseridas: int = 0
    dominios_resolvidos: int = 0
    dominios_nao_resolvidos: Counter[str] = field(default_factory=Counter)
    avisos: list[str] = field(default_factory=list)

    def resumo(self) -> str:
        linhas = [
            f"  simulados importados: {self.importados} (novos) / {self.atualizados} (atualizados)",
            f"  ignorados:            {self.ignorados}",
            f"  questoes:             {self.questoes_inseridas}",
            f"  dominios resolvidos:  {self.dominios_resolvidos}",
        ]
        if self.dominios_nao_resolvidos:
            linhas.append("  dominios NAO resolvidos (area_id = NULL):")
            for nome, vezes in self.dominios_nao_resolvidos.most_common():
                linhas.append(f"    - {nome}  x{vezes}")
        return "\n".join(linhas)


def _normalizar(texto: str) -> str:
    """minusculas, sem acento, so letras e digitos."""
    decomposto = unicodedata.normalize("NFKD", texto.lower())
    sem_acento = "".join(c for c in decomposto if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", " ", sem_acento).strip()


def _tokens(texto: str) -> set[str]:
    return {t for t in _normalizar(texto).split() if t not in STOPWORDS}


def _sem_prefixo_domain(normalizado: str) -> str:
    """Remove o prefixo "domain N" que o blueprint da AWS usa.

    "domain 3 cloud technology and services" vira "cloud technology and
    services". Aplicado aos dois lados da comparacao: o JSON nunca tem o
    prefixo, o blueprint sempre tem.
    """
    return re.sub(r"^domain\s*\d+\s*", "", normalizado).strip()


def resolver_domain(rotulo: str, areas: list[ExamArea]) -> ResolvedDomain:
    """Casa um rotulo de domain do JSON com uma area do blueprint.

    Ordem de tentativa: alias explicito, igualdade normalizada, e sobreposicao
    de tokens. A sobreposicao exige que o rotulo mais especifico nao engula o
    generico -- sem isso "Cloud Concepts" casaria com qualquer area que
    mencionasse "cloud".
    """
    normalizado = _normalizar(rotulo)
    candidatos = DOMAIN_ALIASES.get(rotulo, ())

    # O indice registra cada nome em duas formas: integro e sem o prefixo
    # "Domain N:". O blueprint da AWS sempre traz o prefixo e o JSON nunca
    # traz, entao indexar so a forma integra tornaria o alias inutil.
    por_nome: dict[str, ExamArea] = {}
    for area in areas:
        for nome in (area.name_pt, area.name_en, area.code):
            if not nome:
                continue
            por_nome.setdefault(_normalizar(nome), area)
            por_nome.setdefault(_sem_prefixo_domain(_normalizar(nome)), area)

    for candidato in candidatos:
        area = por_nome.get(_normalizar(candidato)) or por_nome.get(
            _sem_prefixo_domain(_normalizar(candidato))
        )
        if area is not None:
            return ResolvedDomain(rotulo, area, f"alias -> {candidato!r}")

    exato = por_nome.get(normalizado) or por_nome.get(_sem_prefixo_domain(normalizado))
    if exato is not None:
        return ResolvedDomain(rotulo, exato, "exato")

    tokens_rotulo = _tokens(rotulo)
    if not tokens_rotulo:
        return ResolvedDomain(rotulo, None, "rotulo vazio")

    melhor: ExamArea | None = None
    melhor_pontos = 0
    for area in areas:
        nomes = " ".join(n for n in (area.name_pt, area.name_en, area.code) if n)
        pontos = len(tokens_rotulo & _tokens(_sem_prefixo_domain(_normalizar(nomes))))
        # Exige intersecao de pelo menos 2 tokens: 1 token sozinho gera
        # falso positivo comma ("cloud" existe em 3 dominios do CLF).
        if pontos > melhor_pontos and pontos >= 2:
            melhor, melhor_pontos = area, pontos

    if melhor is not None:
        return ResolvedDomain(rotulo, melhor, f"{melhor_pontos} tokens em comum")

    return ResolvedDomain(
        rotulo, None, f"nenhuma area com 2+ tokens em comum (tokens: {sorted(tokens_rotulo)})"
    )


async def _carregar_exam(session: AsyncSession, exam_code: str) -> Exam | None:
    return await session.scalar(
        select(Exam)
        .options(selectinload(Exam.areas))
        .where(Exam.code == exam_code)
    )


async def importar_json(
    session: AsyncSession, caminho: Path, *, publicar: bool = False
) -> ImportReport:
    """Importa um JSON. Idempotente por slug."""
    report = ImportReport()
    dados = json.loads(caminho.read_text(encoding="utf-8"))

    exam_code = dados.get("examCode")
    if not exam_code:
        report.avisos.append(f"{caminho.name}: sem examCode, ignorado")
        report.ignorados += 1
        return report

    exam = await _carregar_exam(session, exam_code)
    if exam is None:
        report.avisos.append(
            f"{caminho.name}: examCode {exam_code!r} nao existe no banco. "
            "Rode o seed antes do importador."
        )
        report.ignorados += 1
        return report

    slug = dados.get("id") or caminho.relative_to(SIMULADOS_DIR).as_posix()
    if not slug:
        report.avisos.append(f"{caminho.name}: sem id, ignorado")
        report.ignorados += 1
        return report

    simulado = await session.scalar(select(Simulado).where(Simulado.slug == slug))
    novo = simulado is None
    if simulado is None:
        simulado = Simulado(slug=slug)
        session.add(simulado)

    simulado.exam_id = exam.id
    simulado.exam_code = exam_code
    simulado.title = dados.get("title") or slug
    # Conteudo importado do repositorio e curado por definicao; nunca entra
    # como "community" nem "user", o que dispararia a regra de autor.
    simulado.source = SimuladoSource.CURATED.value
    simulado.status = (
        SimuladoStatus.PUBLISHED.value if publicar else SimuladoStatus.DRAFT.value
    )
    simulado.recommended_minutes = dados.get("recommendedMinutes")
    simulado.pass_description = dados.get("passDescription") or ""
    simulado.is_active = True
    if publicar and simulado.published_at is None:
        simulado.published_at = datetime.now(UTC)

    await session.flush()

    # Reconstrói as questões do zero. Preservar IDs exigiria diff linha a linha
    # e, para conteudo gerado por build, é desperdício: o slug é a identidade.
    # `delete()` do SQLAlchemy, nao `session.query(...)`: o query() legado nao
    # existe em AsyncSession.
    await session.execute(
        delete(Question).where(Question.simulado_id == simulado.id)
    )

    for indice, bruta in enumerate(dados.get("questions") or []):
        if not isinstance(bruta, dict):
            report.avisos.append(f"{slug}: pergunta {indice} nao e objeto, pulada")
            continue

        rotulo = str(bruta.get("domain") or "")
        resolvida = resolver_domain(rotulo, list(exam.areas))
        if resolvida.area is None:
            report.dominios_nao_resolvidos[rotulo or "(vazio)"] += 1
        else:
            report.dominios_resolvidos += 1

        opcoes = [
            {"key": str(o.get("key", "")), "text": str(o.get("text", ""))}
            for o in (bruta.get("options") or [])
            if isinstance(o, dict)
        ]
        gabarito = str(bruta.get("correctAnswer") or "")

        session.add(
            Question(
                simulado_id=simulado.id,
                position=indice,
                area_id=resolvida.area.id if resolvida.area else None,
                area_label=rotulo or None,
                type="single_choice",
                text=str(bruta.get("text") or ""),
                options=opcoes,
                correct_answer=gabarito,
                explanation=str(bruta.get("explanation") or ""),
                media=[],
            )
        )
        report.questoes_inseridas += 1

    if novo:
        report.importados += 1
    else:
        report.atualizados += 1

    return report


async def importar_todos(
    session: AsyncSession,
    *,
    diretorio: Path | None = None,
    publicar: bool = False,
) -> ImportReport:
    """Importa todos os JSONs do diretorio."""
    raiz = diretorio or SIMULADOS_DIR
    total = ImportReport()

    arquivos = sorted(raiz.rglob("*.json"))
    if not arquivos:
        total.avisos.append(f"nenhum JSON em {raiz}")
        return total

    for caminho in arquivos:
        parcial = await importar_json(session, caminho, publicar=publicar)
        total.importados += parcial.importados
        total.atualizados += parcial.atualizados
        total.ignorados += parcial.ignorados
        total.questoes_inseridas += parcial.questoes_inseridas
        total.dominios_resolvidos += parcial.dominios_resolvidos
        total.dominios_nao_resolvidos.update(parcial.dominios_nao_resolvidos)
        total.avisos.extend(parcial.avisos)

    await session.commit()
    return total


__all__ = ["ImportReport", "ResolvedDomain", "importar_json", "importar_todos", "resolver_domain"]
