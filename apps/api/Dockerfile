# Imagem da API. Python slim, sem raiz, deps em camada propria.
#
# O alvo nao e imitar a imagem da AWS; e manter o build reproduzivel. Para o
# deploy real, veja o plano: build no CI e imagem publicada em registry, para
# nao compilar em producao.

FROM python:3.13-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PYTHONPATH=/app/apps/api

WORKDIR /app/apps/api

# build-essential fica so na etapa de build: psycopg/asyncpg trazem binarios
# prontos, mas qualquer wheel ausente cai para compilacao e ai si precisa.
FROM base AS builder
RUN apt-get update \
    && apt-get install -y --no-install-recommends build-essential libpq5 \
    && rm -rf /var/lib/apt/lists/*
COPY apps/api/pyproject.toml ./
RUN python -m venv /opt/venv \
    && /opt/venv/bin/pip install --upgrade pip \
    && /opt/venv/bin/pip install ".[dev]"

FROM base AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends libpq5 curl \
    && rm -rf /var/lib/apt/lists/*

# curl cobre o healthcheck; python puro daria o mesmo resultado sem ele, mas
# `curl` deixa o healthcheck legivel para quem for depurar.
COPY --from=builder /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# O conteudo de `simulados/` tambem entra na imagem: o importador le de
# disco, e sem este COPY ele rodaria com zero arquivos e sairia com "nenhum
# JSON em /app/simulados" -- o importador honesto, mas inutil.
# Em producao o catalogo vem do banco e este volume pode ser removido.
COPY simulados/ /app/simulados

COPY apps/api/ ./

# Rodar sem root: um container com acesso de escrita ao codigo nao acrescenta
# nada aqui e aumenta o estrago de um comprometimento.
RUN useradd --create-home --uid 10001 simulab \
    && chown -R simulab:simulab /app
USER simulab

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
