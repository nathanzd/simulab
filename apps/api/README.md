# Fase 0 -- Fundacao da API

Stack: FastAPI + SQLAlchemy 2.0 (asyncpg) + Alembic + PostgreSQL 16.

## Estado atual

Fase 0 concluida: schema, migrations, seed, importador e catalogo de leitura.
Ver `docs/PLANO_SAAS.md` para o roadmap completo (fases 0 a 10).

Tabelas criadas: `certifiers`, `exam_families`, `exams`, `exam_areas`,
`exam_tasks`, `simulados`, `questions`. `users`, `attempts` e `subscriptions`
nascem nas fases seguintes.

## Subir o ambiente

```powershell
# 1. Segredos de desenvolvimento (o .env nao e versionado)
#    Copie .env.example e gere SECRET_KEY / PASSWORD_PEPPER / POSTGRES_PASSWORD.

# 2. Postgres
docker compose -f infra\compose\docker-compose.yml --env-file .env up -d db

# 3. Schema
cd apps\api
.\.venv\Scripts\alembic.exe upgrade head

# 4. Taxonomia AWS (SAA-C03 e CLF-C02, com blueprints)
.\.venv\Scripts\python.exe -m app.scripts.run_seed

# 5. Conteudo dos 10 simulados ja existentes em simulados/
.\.venv\Scripts\python.exe -m app.scripts.run_import --publicar

# 6. API
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Ou tudo em containers: `docker compose -f infra\compose\docker-compose.yml --env-file .env up -d`

## Endpoints

| Metodo | Rota | Descricao |
| --- | --- | --- |
| GET | `/health` | Liveness. Nao toca o banco. |
| GET | `/ready` | Readiness. 503 se o banco nao responde. |
| GET | `/` | Diagnostico e ponteiros. |
| GET | `/api/certifiers` | Certificadoras ativas com contagem de provas. |
| GET | `/api/exam-families` | Familias com provas e blueprints. |
| GET | `/api/exams` | Provas ativas. Filtros: `certifier`, `include_inactive`. |
| GET | `/api/exams/{code}` | Uma prova com o blueprint. |
| GET | `/api/exams/{code}/areas` | Apenas o blueprint, para cache do app. |
| GET | `/api/simulados` | Simulados publicados. Filtros: `exam`, `limit`, `offset`. |
| GET | `/api/simulados/{slug}` | Metadados de um simulado. |
| GET | `/docs` | OpenAPI interativo. |

## O gabarito nao sai do servidor

Nenhum schema em `app/schemas/` expoe `correct_answer`, `explanation` ou
`options`. As questoes so voltam por tentativa, e o gabarito so depois de
submeter (Fase 3). Isso e verificado por teste automatico em
`tests/test_app.py::test_openapi_nao_expoe_gabarito_em_nenhum_schema` e por
`tests/ingest/test_json_files.py`, que checa que todo `correctAnswer` do
corpus aponta para uma alternativa real.

Vale registrar o motivo: o runtime Node atual (`server.js`) entrega
`correctAnswer` e `explanation` no GET, o que torna qualquer gabarito trivial
de burlar pela aba Network.

## Testes

```powershell
.\.venv\Scripts\python.exe -m pytest
```

104 testes. Os de integracao pulam sozinhos se o banco nao estiver de pe ou
sem migrations aplicadas -- com `DATABASE_URL` no ambiente, a suite sobe de
73 para 104.

| Arquivo | Cobertura |
| --- | --- |
| `tests/domain/test_normalize.py` | Port fiel de `lib/normalize.js` (17). |
| `tests/domain/test_corpus.py` | Os 10 JSONs reais do repositorio (51). |
| `tests/test_app.py` | Liveness, readiness, CORS e nao-vazamento de gabarito (5). |
| `tests/test_integration_db.py` | Seed, constraints e integridade referencial (12). |
| `tests/ingest/test_json_files.py` | Parsing, resolucao de dominio e idempotencia (19). |

Lint: `.\.venv\Scripts\ruff.exe check app tests migrations`

## Decisoes que valem explicar

**Colunas reutilizaveis sao funcoes.** `uuid_pk()`, `created_at_col()` e
`updated_at_col()` em `app/db/base.py` devolvem uma coluna nova a cada
chamada. Um objeto `Column` pertence a uma unica tabela, e reutilizar a
instancia levanta `Column object 'id' already assigned to Table`.

**`Decimal` nao entra em `jsonb`.** `exams.scoring_rule` e `jsonb` porque a
media final do ENEM nao e linear. O driver serializa com `json.dumps`, que
nao conhece `Decimal` -- o seed usa `int` nas porcentagens e mantem `Numeric`
apenas nas colunas de verdade. Coberto por
`test_regra_de_pontuacao_cai_como_jsonb`.

**O seed reconcilia por `code`.** Rodar de novo nao duplica e nao sobrescreve
ajuste manual; apenas insere o que falta. Sem isso, um seed parcialmente
aplicado deixaria a prova sem blueprint e o T0 calcularia readiness sobre
areas inexistentes.

**`simulados.exam_id` e RESTRICT, nao CASCADE.** Apagar uma prova com
simulados publicados destruiria historico de tentativas. Prova se aposenta com
`is_active=False` e `retires_at`.

**Domain do JSON resolve por nome, com fallback para NULL.** O blueprint traz
`"Domain 1: Cloud Fundamentals"` e o conteudo traz `"Cloud Concepts"`; ha
alias para os casos divergentes e um fallback por tokens com no minimo 2 em
comum. Domain nao resolvido vira `area_id = NULL` com `area_label`
preservado, e o importador reporta no log. Perder o vinculo com a area e
aceitavel; atribuir um peso errado nao seria.

**`DELETE FROM questions` antes de reimportar.** O `slug` e a identidade do
conteudo, entao reimportar substitui em vez de acumular. O `session.query()`
legado nao existe em `AsyncSession`; e `delete()` do SQLAlchemy.

## Ordem de leitura

1. `app/db/base.py` -- base e colunas reutilizaveis.
2. `app/models/taxonomy.py` e `app/models/content.py` -- as 7 tabelas.
3. `app/core/config.py` -- settings e `resumo_publico()`.
4. `app/api/catalog.py` -- as rotas de leitura.
5. `app/schemas/catalog.py` -- a fronteira onde o gabarito nao aparece.
6. `migrations/versions/` -- o SQL efetivo.
7. `app/scripts/seed.py` -- blueprints oficiais da AWS.
8. `app/ingest/json_files.py` -- JSON legado para o banco.
