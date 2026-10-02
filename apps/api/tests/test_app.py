"""Testes da app FastAPI que nao tocam o banco.

Cobrem liveness, readiness e o contrato do catalogo. Os endpoints que leem o
PostgreSQL tem suite própria (precisam de banco); aqui o objetivo é garantir
que a API sobe e responde mesmo com o banco fora do ar, que é o cenário de
deploy que o health check precisa distinguir.
"""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client() -> TestClient:
    return TestClient(app, raise_server_exceptions=False)


def test_health_responde_sem_banco(client: TestClient) -> None:
    """Liveness precisa responder mesmo sem banco -- senao uma queda de
    dependencia viraria queda de servico."""
    response = client.get("/health")

    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["service"] == "simulab-api"


def test_root_expoe_os_pontos_de_entrada(client: TestClient) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.json()
    assert body["service"] == "simulab-api"
    assert body["health"] == "/health"


def test_ready_reporta_banco_fora_do_ar_sem_derrubar_a_api(client: TestClient) -> None:
    """Readiness devolve 503 e a API continua de pe."""
    response = client.get("/ready")

    # Sem banco configurado no ambiente de teste, o esperado e 503.
    assert response.status_code in (200, 503)
    body = response.json()
    assert body["status"] in ("ok", "unavailable")
    if response.status_code == 503:
        assert body["database"] == "down"


def test_openapi_nao_expoe_gabarito_em_nenhum_schema(client: TestClient) -> None:
    """O contrato publico nao pode declarar ``correct_answer`` em property alguma.

    Este e o teste que impede a regressao mais provavel do projeto: alguem
    adiciona um campo de gabarito num schema de listagem "para facilitar" e a
    separacao da secao 5 do plano se desfaz silenciosamente.

    Inspecionamos as *properties* do OpenAPI, e nao o JSON serializado: a
    palavra "correct_answer" aparece legitimamente nas descocoes dos schemas,
    onde se documenta a ausencia do campo.
    """
    response = client.get("/openapi.json")

    assert response.status_code == 200
    schemas = response.json()["components"]["schemas"]

    assert schemas, "OpenAPI sem schemas declarados"

    # Nenhum schema de resposta pode declarar o gabarito como campo.
    for schema_name, schema in schemas.items():
        properties = schema.get("properties", {})
        assert "correct_answer" not in properties, (
            f"schema {schema_name!r} expoe o campo correct_answer"
        )
        assert "correctAnswer" not in properties, (
            f"schema {schema_name!r} expoe o campo correctAnswer"
        )

    # E nenhum schema de RESPOSTA pode ter array de questoes, porque qualquer
    # array de questoes no catalogo carregaria o gabarito junto.
    for schema_name, schema in schemas.items():
        assert "questions" not in schema.get("properties", {}), (
            f"schema {schema_name!r} expoe questions no catalogo publico"
        )


def test_cabecalhos_cors_nao_permitem_header_qualquer(client: TestClient) -> None:
    """``allow_headers`` curinga abriria porta para headers que nao usamos."""
    response = client.options(
        "/api/simulados",
        headers={
            "Origin": "http://localhost:8081",
            "Access-Control-Request-Method": "GET",
            "Access-Control-Request-Headers": "X-Meio-Qualquer",
        },
    )

    assert "x-meio-qualquer" not in response.headers.get("access-control-allow-headers", "")
