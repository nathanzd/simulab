# Simulab SaaS — Plano de Execução

> B2C Freemium · Expo (iOS/Android/Web) + FastAPI + PostgreSQL · AbacatePay · OpenRouter · Docker em VPS
>
> Status: **planejado** — nenhuma implementação iniciada.
> Origem: conteúdo curado de 10 simulados (5 SAA + 5 CCP), 65 questões cada, já auditado.
> Escopo do motor de prova: genérico desde o schema (binário, triagem, composite).

---

## Índice

1. [Decisões fechadas](#1-decisões-fechadas)
2. [O que muda e o que não se perde](#2-o-que-muda-e-o-que-não-se-perde)
3. [Arquitetura-alvo](#3-arquitetura-alvo)
4. [Modelo de prova genérico](#4-modelo-de-prova-genérico)
5. [Separação do gabarito](#5-separação-do-gabarito-integridade-da-prova)
6. [Modelo de dados](#6-modelo-de-dados-postgresql)
7. [API](#7-api-v1)
8. [Analytics T0 — determinístico](#8-analytics-t0--determinístico)
9. [IA T1 — narrativa por LLM](#9-ia-t1--narrativa-por-llm-openrouter)
10. [Integração AbacatePay](#10-integração-abacatepay)
11. [Pipeline de conteúdo](#11-pipeline-de-conteúdo)
12. [Roadmap](#12-roadmap)
13. [Custos](#13-custos-estimados)
14. [Riscos](#14-riscos)
15. [Perguntas em aberto](#15-perguntas-em-aberto)
16. [Ordem de execução imediata](#16-ordem-de-execução-imediata)

---

## 1. Decisões fechadas

| Tema | Decisão |
|---|---|
| Cliente pagante | B2C individual |
| Conteúdo | Biblioteca curada + autoria do usuário + publicação da comunidade |
| Pagamento | AbacatePay (Pix), modelo freemium |
| Deploy | Docker em VPS com Caddy na frente |
| Aplicativo | Expo (iOS/Android) + react-native-web |
| Backend | FastAPI + PostgreSQL |
| Moderação | Revisão manual antes de publicar |
| Plano gratuito | 3 provas curadas (sem repetir) + 1 autorada; nota, readiness e acerto por domínio |
| Analytics | T0 determinístico completo + T1 narrativa por LLM no Pro |
| Controle de custo IA | Quota mensal de créditos por assinante |
| Perfil de estudo | Data da prova, horas disponíveis por semana, recursos que já usa |
| Provedor de LLM | OpenRouter, com roteamento por tarefa |
| Motor de prova | `binary` + `triagem` + `composite` implementados |
| Itens sem múltipla escolha | `exam_tasks` no schema como tabela vazia (sem UI) |
| Segunda certificação | Outra de TI primeiro (AZ-900 ou equivalente) para validar a abstração |
| Conteúdo ENEM | Importar provas públicas do INEP |

### Alternativas descartadas

| Decisão | Alternativa rejeitada | Motivo |
|---|---|---|
| B2C individual | B2B por assentos | Exige org, invites, roles e cobrança por vaga; ~3× o trabalho |
| React Native + FastAPI | Manter Node + refactor incremental | O usuário escolheu reescrever; o código Node vira pipeline de conteúdo, não se perde |
| Expo + react-native-web | Monorepo Expo + Next.js | Dois frontends não se pagam antes de validar o funil; `apps/landing` cobre o SEO |
| Revisão manual | Publicação automática + denúncia | Moderação por mãos em produto sem tração |
| Claude direto | OpenRouter | Preferência do usuário; custo é a troca por um ID de modelo acoplado |
| T0 + T1 no v1 | Só T0, sem LLM | A narrativa é o diferencial pagável; T0 sozinho vira commodity |
| Geração de questões por IA | — | Resposta errada gerada em produto de certificação mata a reputação; e imitar prova da AWS é risco jurídico. Equivalente sem risco: *drill* adaptativo recombinando questões aprovadas |
| ENEM como 2ª certificação | ENEM direto como validação | Mistura 2 mecanismos novos (triagem + essay) sem antes validar o simples |

---

## 2. O que muda e o que não se perde

O código Node **não é descartado — é repurposed.**

- `scripts/convert-md-to-json.js` e `scripts/audit-simulado.mjs` continuam em Node como
  **pipeline de conteúdo** (build-time). Rodam em CI, geram JSON, o importador sobe para o
  PostgreSQL. Nenhuma dependência de runtime em Python.
- `lib/normalize.js` (79 linhas — validador tolerante a aliases `questions/perguntas/questoes`,
  `correctAnswer/answer/gabarito`) é o **ativo mais válido do projeto**. Portado 1:1 para
  `apps/api/app/domain/normalize.py`, com os 12 testes de `test/parser.test.mjs`.
- Só o runtime é reescrito: `server.js`, `lib/simulados.js`, `lib/certifiers.js` (~400 linhas)
  e todo o frontend (`public/app.js` com 1084 linhas + `public/styles.css` com 29 KB).

### Vulnerabilidade a fechar imediatamente

> `POST /api/simulados` hoje grava arquivo no disco **sem autenticação**. Qualquer pessoa na
> internet escreve no servidor. É o primeiro bug eliminado — e some de graça com a reescrita.

Outros problemas do runtime atual que somem na migração:

- Sem rate limiting, sem CORS, sem headers de segurança.
- `server.js` expõe `/lib/*.js` (código-fonte do servidor) via HTTP.
- `readBody` aceita 10 MB por requisição, sem trava de concorrência.
- Escrita em arquivo não transacional, sem backup nem escala horizontal.
- O simulado completo, **com `correctAnswer` e `explanation`**, é baixado antes da prova — o
  gabarito das 65 questões é legível no DevTools.

---

## 3. Arquitetura-alvo

```
Expo (iOS/Android/Web) ──┐
                        ├─ HTTPS/JSON ─→ Caddy (TLS auto) ─→ FastAPI:8000 ─→ PostgreSQL 16
Site estático (vendas) ─┘                      │                    │
                                               │                    └─ S3/R2 (futuro: mídia)
                                       AbacatePay (webhook HMAC)
                                       OpenRouter (LLM, data_collection: deny)
                                       Resend/SMTP (e-mail)
                                       Sentry + Uptime Kuma
```

### Estrutura de pastas (criada)

```
AWS/
├─ apps/
│  ├─ api/                      FastAPI
│  │  ├─ app/
│  │  │  ├─ api/                routers HTTP
│  │  │  ├─ core/               config, security, dependências
│  │  │  ├─ db/                 sessão, base, bootstrap
│  │  │  ├─ domain/             normalize.py (portado), scoring, strategies
│  │  │  ├─ models/             SQLAlchemy 2.0
│  │  │  ├─ schemas/            Pydantic v2
│  │  │  ├─ services/           attempts, entitlement, moderation
│  │  │  ├─ queries/            projeções de tentativa (oculta gabarito)
│  │  │  ├─ ai/                 provider OpenRouter, prompts, relatórios
│  │  │  └─ billing/            abacatepay.py + Protocol
│  │  ├─ migrations/versions/   Alembic
│  │  └─ tests/
│  ├─ app/                      Expo + TypeScript
│  │  ├─ src/{app,components,screens,lib,features,theme}
│  │  └─ assets/
│  └─ landing/                  site estático de marketing (SEO)
├─ packages/
│  ├─ content/                  convert-md-to-json.js + audit-simulado.mjs (Node, build-time)
│  │  └─ {scripts,schemas,fixtures}
│  └─ contracts/                {openapi,ts}
├─ infra/
│  ├─ compose/                  docker-compose
│  ├─ caddy/                    Caddyfile
│  └─ scripts/                  backup, restore, deploy
└─ docs/
   ├─ PLANO_SAAS.md
   └─ DECISOES.md
```

Conteúdo existente que **ainda não foi movido** (migração é etapa da Fase 1):
`simulados/`, `Simulados_AWS_SAA/`, `Simulados_AWS_CCP/`, `data/`, `lib/`, `public/`,
`scripts/`, `test/`.

### Stack

| Camada | Tecnologias |
|---|---|
| Backend | Python 3.13 · FastAPI · SQLAlchemy 2.0 async · Alembic · Pydantic v2 |
| Auth | Argon2id · token de sessão opaco no banco |
| Frontend | Expo SDK 54+ · TypeScript · react-native-web · TanStack Query · expo-router · react-hook-form + zod |
| Banco | PostgreSQL 16 |
| Infra | Docker Compose · Caddy (TLS automático) · restic (backup) |
| Observabilidade | Sentry · Uptime Kuma · structlog (logs JSON) |
| E-mail | Resend ou SMTP |
| LLM | OpenRouter — `anthropic/claude-sonnet-4.6` (diagnóstico), `anthropic/claude-haiku-4.5` (tutor) |
| Monorepo | pnpm workspace + Turborepo |

### Autenticação

Token de sessão **opaco** (não JWT) gravado no PostgreSQL.

- Web: cookie `httpOnly; Secure; SameSite=Lax`.
- Mobile: mesmo token em `expo-secure-store`.
- Um mecanismo só para as duas plataformas, revogável, sem stateless-JWT para invalidar.
- Senhas com Argon2id.

---

## 4. Modelo de prova genérico

Hoje o projeto é AWS-only no código. O objetivo é que a **2ª certificação e o ENEM custem
configuração, não arquitetura**.

### 4.1 O que está acoplado na AWS hoje

| # | Acoplamento | Onde | Custo de corrigir |
|---|---|---|---|
| 1 | `BLUEPRINTS` hardcoded por `examCode` | `scripts/audit-simulado.mjs:22` | Fase 0 |
| 2 | `questions.domain` = texto livre em inglês; `domains[].code` vazio | todos os 10 JSONs | Fase 1 |
| 3 | `passThreshold` assumindo escala 0–100 | `lib/normalize.js:73` | Fase 0 |
| 4 | `passDescription` = texto livre (`"720/1000 (pontuacao escalada)"`) | cabeçalhos MD | Fase 0 |
| 5 | `schema.json` com `title: "Simulado AWS"` | `public/modelos/schema.json` | cosmético |

### 4.2 Hierarquia

`exam_families` resolve com uma entidade só os dois padrões de versionamento: *bump* de
certificação (SAA-C02 → C03) e edição anual de prova (ENEM 2025 → 2026).

```
certifiers (AWS, Microsoft, Google, INEP, ...)
  └─ exam_families (AWS Solutions Architect Associate · ENEM · AZ-900)
       └─ exams (SAA-C03 · SAA-C02 · ENEM 2026 · ENEM 2025)
            └─ exam_areas (code, name, weight, max_score, position)
```

**Nova certificação = 4 inserts, zero código.**

### 4.3 `scoring_mode`

`binary`, `triagem` e `composite` implementados. O schema não tem coluna `pass_threshold` nem
`pass_description`: a regra inteira vive em `scoring_rule jsonb`, com espaço para fórmulas
não-lineares.

```json
// binary — AWS SAA-C03
{"type": "binary", "min_correct_pct": 72, "raw_min": 720, "raw_max": 1000}

// triagem — estilo ENEM/objetiva
{"type": "triagem", "correct": 100, "blank": 50, "wrong": 0,
 "area_min": 200, "area_max": 1000}

// composite — média de áreas; sem essay no v1
{"type": "composite",
 "areas": [{"area": "MAT", "max": 1000, "weight": 3.5},
           {"area": "NAT", "max": 1000, "weight": 2.5},
           {"area": "HUM", "max": 1000, "weight": 2.0},
           {"area": "LIN", "max": 1000, "weight": 2.0}],
 "essay": {"max": 120, "weight": null, "note": "fora do escopo v1"}}
```

> ⚠️ A média final do ENEM **não é linear** — o peso da redação varia conforme a nota dela.
> É exatamente por isso que `scoring_rule` é jsonb e não colunas. Os pesos exatos precisam ser
> conferidos na fonte do INEP, nunca estimados. Peso linear é aproximação e está marcado como tal.

### 4.4 Três estados de resposta

O triagem exige distinguir **deixar em branco de propósito** de **não ter tocado**.

```sql
answer_state text NOT NULL CHECK (answer_state IN ('answered','blank','unanswered'))
```

| Estado | `selected_option` | Pontos | Significado |
|---|---|---|---|
| `answered` | `'C'` | 100 (certo) / 0 (errado) | escolheu uma alternativa |
| `blank` | `null` | 50 | pulou de propósito |
| `unanswered` | `null` | 0 | nunca tocou |

A UI precisa de um botão "deixar em branco" explícito, separado de só navegar para a próxima
questão. Sem isso o aluno nunca percebe que está perdendo pontos.

Contador ao vivo, que é o que torna o triagem ensinável:
```
Certo 34 (3400) · Branco 9 (450) · Errado 22 (0) · Total 3850
```

### 4.5 Mídia

Prova de certificação TI é texto puro. ENEM tem questões de matemática e gráficos onde **a
figura é a questão**. O schema atual não suporta mídia, e descobrir isso na Fase 10 é migração.

```sql
questions.media jsonb   -- [{"type":"image","url":"...","alt":"..."}]
```

Uma coluna agora.

### 4.6 Itens sem múltipla escolha

`exam_tasks` entra como **tabela vazia** — insurance contra a próxima reescrita, sem UI nem motor.

```sql
exam_tasks (id, exam_id, kind, instructions, max_score, rubric jsonb,
            weight, time_limit_seconds, position)
task_attempts (id, attempt_id, task_id, content, media jsonb,
               auto_score jsonb, manual_score, scored_by, scored_at, feedback)
```

**Consequência escrita explicitamente: ENEM em v1 = modo objetiva.** Triagem por área + média
ponderada, **sem redação**. A redação é a peça de maior peso na nota final e entra depois como
feature separada (Fase 10+).

### 4.7 O que fica para depois

| Quando | O quê |
|---|---|
| Fase 10 | Motor `triagem` já implementado, mas validação com prova real do INEP |
| Fase 10 | Redação: UI, rubrica de competências, correção IA das 5 competências |
| Pós-MVP | Questões multi-seleção, ordenação, V/F. Decisão anterior ("só resposta única") vale para o que **construímos**; o check constraint não impede a extensão |

---

## 5. Separação do gabarito (integridade da prova)

O problema mais estrutural do código atual: o simulado inteiro, com `correctAnswer` e
`explanation`, é baixado antes da prova.

A correção é natural no schema e na camada de API:

- `POST /simulados/{slug}/attempts` → cria/retoma tentativa e devolve as questões
  **sem** `correct_answer` e **sem** `explanation`, com a ordem de alternativas embaralhada
  **persistida na tentativa**.
- `POST /attempts/{id}/submit` → devolve nota + revisão **com** as respostas.
- A projeção que esconde as duas colunas vive em um único lugar
  (`apps/api/app/queries/attempts.py`) e é coberta por teste que faz grep por `correct_answer`
  no payload.

O timer deixa de ser do cliente: `expires_at` é do servidor. O cliente só exibe a contagem
regressiva. Tentativas retomáveis por sessão cobrem de graça o ENEM de 5h30 × 2 dias.

---

## 6. Modelo de dados (PostgreSQL)

### 6.1 Identidade
- `users` (id uuid, email citext unique, password_hash, display_name, is_staff,
  email_verified_at, created_at)
- `sessions` (id, user_id, token_hash, expires_at, user_agent, ip, created_at) — logout apaga
- `auth_tokens` (id, user_id, kind `verify_email|reset_password`, token_hash, expires_at,
  consumed_at)

### 6.2 Taxonomia de provas
- `certifiers` (id, slug, name, icon_url, is_builtin)
- `exam_families` (id, certifier_id, slug, name, vendor_url)
- `exams` (id, exam_family_id, code, name, version, question_count, duration_minutes,
  scoring_mode, scoring_rule jsonb, is_active, launched_at, retires_at)
- `exam_areas` (id, exam_id, code, name_pt, name_en, weight numeric NULL, max_score int NULL,
  position, description)

`exams.version` + `launched_at`/`retires_at` permitem SAA-C02 e SAA-C03 coexistindo, e simulado
de prova antiga continuar auditável.

### 6.3 Conteúdo
- `simulados` (id, slug, exam_id, title, source `curated|user|community`, author_id,
  status `draft|in_review|published|rejected|archived`, pass_description, review_note,
  reviewed_by, reviewed_at, published_at, timestamps)
- `questions` (id, simulado_id, position, area_id FK, area_label, type `single_choice`,
  text, options jsonb, media jsonb, **correct_answer**, **explanation**)

`area_label` preserva o texto original para conteúdo de comunidade com área desconhecida.
`exam_code` fica como coluna desnormalizada em `simulados` para busca e debug.

### 6.4 Tentativas
- `attempts` (id, user_id, simulado_id, status `in_progress|submitted|expired|abandoned`,
  question_order jsonb, option_order jsonb, area_scores jsonb, total_points numeric,
  readiness numeric, started_at, expires_at, submitted_at, duration_seconds)
- `attempt_answers` (id, attempt_id, question_id, answer_state, selected_option, is_correct,
  awarded_points, answered_at, time_spent_ms)
- `usage_counters` (user_id, period_start, period_end, curated_attempts, authored_count) —
  sustenta os limites do freemium

### 6.5 Perfil de estudo
- `user_exam_goals` (id, user_id, exam_id, exam_date date, weekly_hours numeric,
  current_level text, resources jsonb, target_score numeric, created_at, updated_at)

### 6.6 Analytics
- `domain_stats_cache` (user_id, exam_id, area_id, attempts_count, correct_count, blank_count,
  accuracy, avg_seconds, last_attempt_at, PRIMARY KEY (user_id, exam_id, area_id))
  — materializada, mantida no submit; T0 lê daqui em O(1)

### 6.7 IA
- `ai_reports` (id, user_id, attempt_id, exam_id, kind `diagnostic|study_plan`, provider,
  model, prompt_version, input_tokens, output_tokens, cached_tokens, cost_usd numeric(10,6),
  payload jsonb, created_at)
- `ai_usage_counters` (user_id, period_start, period_end, reports_used, tutor_messages_used,
  tokens_used, cost_usd, PRIMARY KEY (user_id, period_start)) — base da cota
- `tutor_messages` (id, user_id, question_id, role, content, model, input_tokens,
  output_tokens, created_at) — T2, fase posterior

### 6.8 Itens sem múltipla escolha (vazio no v1)
- `exam_tasks`, `task_attempts` — ver seção 4.6

### 6.9 Pagamento
- `subscriptions` (id, user_id, plan `pro_monthly|pro_annual`, status, provider_customer_id,
  provider_subscription_id, current_period_end, cancel_at_period_end)
- `payments` (id, user_id, external_id **unique**, kind, amount_cents, status, pix_brcode,
  pix_qr_base64, raw jsonb, paid_at)
- `webhook_events` (id, provider, event_id **unique**, event_type, payload jsonb, status,
  processed_at) — idempotência
- `audit_log` (id, actor_id, action, target_type, target_id, meta jsonb, created_at) — staff actions

---

## 7. API (v1)

**Auth** — `POST /auth/{register,login,logout,forgot-password,reset-password,verify-email}` ·
`GET /auth/me`

**Catálogo** — `GET /certifiers` · `GET /certification-families` · `GET /exams` ·
`GET /simulados?exam=&area=&source=` · `GET /simulados/{slug}` (apenas `published`, ou os
próprios rascunhos) · `GET /simulados/{slug}/preview` (dono/staff — **inclui** gabarito)

**Autoria** — `POST /simulados` · `PUT /simulados/{id}` ·
`POST /simulados/{id}/submit-for-review` · `GET /me/simulados`

**Provas** — `POST /simulados/{slug}/attempts` · `GET /attempts/{id}` ·
`POST /attempts/{id}/answer` (body carrega `answer_state`) · `POST /attempts/{id}/submit` ·
`GET /attempts/{id}/review` · `GET /me/attempts`

**Analytics T0** — `GET /me/analytics/overview` · `GET /me/analytics/areas/{code}` ·
`GET /me/goals` · `PUT /me/goals`

**IA (Pro)** — `GET /me/ai/usage` · `POST /me/reports/diagnostic` · `GET /me/reports`

**Billing** — `POST /billing/checkout` · `GET /billing/subscription` · `POST /billing/cancel` ·
`GET /billing/entitlement`

**Staff** — `GET /staff/review-queue` · `POST /simulados/{id}/{publish,reject}` ·
`GET /staff/{payments,metrics}`

**Público** — `POST /webhooks/abacatepay` · `GET /health` · `GET /ready`

---

## 8. Analytics T0 — determinístico

Custo zero, sem LLM, e é o que sustenta o funil. Funciona em qualquer certificação porque lê
`exam_areas.weight` do banco.

### 8.1 Fórmula de readiness (modo `binary`)

```
readiness = Σ (acerto_na_area × peso_da_area) / Σ pesos
```

Exemplo SAA-C03 — 50/19 em Secure, 17/17 em Resilient, 12/16 em High-Performing, 13/13 em Cost:
```
(0.50×30 + 1.00×26 + 0.75×24 + 1.00×20) / 100
= (15 + 26 + 18 + 20) / 100
= 79%
```

### 8.2 Estratégia por `scoring_mode`

T0 é uma **tabela de estratégias**, não uma fórmula única.

| `scoring_mode` | Métrica | Insight principal |
|---|---|---|
| `binary` | readiness ponderado | "79% — foque em Secure (peso 30, você acerta 50%)" |
| `triagem` | pontos esperados | "Nas 9 questões em que errou por pressa, branco valeria +450" |
| `composite` | nota por área + média | "Matemática derruba sua média; Humanities está ok" |

O triagem inverte a estratégia de responder: **deixar em branco quando está em dúvida é
lucrativo** (+50). Uma IA que só recomenda "acerte mais" dá advice errado e custa ponto real.

### 8.3 Demais métricas

- **Acerto por área vs. peso** — onde o erro dói mais, não só onde errou
- **Análise de distrator** — qual alternativa errada foi escolhida. "Escolheu a opção multi-AZ
  em 4 de 5 questões de resiliência" diagnostica o misconceito com mais precisão e mais
  barato do que pedir à LLM
- **Tempo por questão vs. média** — indício de hesitação
- **Tendência** — slope de acerto por área entre tentativas
- **Projeção** — "no seu ritmo, 72% em ~2 simulados"
- **Nota sob chute** — a nota de verdade quando o aluno está descartando

### 8.4 Entitlement revisado

O insight pago vira o gradiente do freemium.

| | Free | Pro |
|---|---|---|
| Provas curadas | 3, sem repetir | ilimitadas |
| Simulado autorado | 1 | ilimitados |
| Nota final + readiness | sim | sim |
| Acerto por área | sim | sim |
| Distratores, tendência, projeção | — | sim |
| Histórico | — | sim |
| Diagnóstico IA | — | 10/mês |
| Export | — | sim |

O Free entrega o suficiente para o usuário querer mais, sem entregar o diagnóstico.

---

## 9. IA T1 — narrativa por LLM (OpenRouter)

### 9.1 Entrada, com minimização de dados

```
exam blueprint + descrições das áreas   → CACHED, idêntico para todos do mesmo exam
domain_stats_cache (saída do T0)
top N questões erradas: id, area, enunciado (truncado 300 chars),
                        alternativa escolhida, gabarito, explicação
exam_date + weekly_hours + resources
```

**Nunca** enviar e-mail, nome, CPF ou texto digitado livremente pelo usuário.

### 9.2 Saída estruturada

```json
{
  "resumo": "string",
  "diagnostico_por_area": [{"area_code": "SECURE", "nivel": "critico|atencao|ok",
                            "diagnostico": "...", "acao": "..."}],
  "prioridades": [{"ordem": 1, "foco": "...", "motivo": "..."}],
  "plano_7_dias": [{"dia": 1, "tarefa": "...", "minutos": 45}],
  "alertas": ["..."]
}
```

### 9.3 Guardrails obrigatórios

- **O schema de saída não tem campo para conteúdo novo.** A IA não pode inventar questão nem
  gabarito porque não existe onde colocar.
- Teste que valida que todo `area_code` citado existe na entrada — alucinação de área vira erro
  de teste, não texto bonito.
- `temperature` 0.2–0.4.
- `prompt_version` gravado no registro, para comparar v1 vs v2 na mesma entrada.

### 9.4 Custo (assumindo USD 1 ≈ R$ 5,50)

| Modelo | Entrada | Saída | Diagnóstico |
|---|---|---|---|
| Sonnet 4.6 (`$3/$15`) | 2k cached (0.1×) + 5,5k frescos | 1,5k | **~R$ 0,23** |
| Haiku 4.5 (`$1/$5`) | idem | 1,5k | **~R$ 0,08** |

Cache read do blueprint é 0,1× do preço base — e como o blueprint é idêntico para todos os
usuários do mesmo exam, é onde o caching mais paga.

Acrescentar ~6% de taxa do OpenRouter sobre a recarga de créditos (pré-pago, top-up mínimo
US$ 5).

**COGS por assinante Pro** (10 diagnósticos + 50 mensagens de tutor/mês):
```
10 × R$ 0,23  = R$ 2,30   diagnósticos
50 × R$ 0,015 = R$ 0,75   tutor (Haiku)
                ─────────
                  R$ 3,05/mês
```

Com Pro a R$ 29, isso é **~10% da receita** — margem bruta de ~80% depois da taxa do
AbacatePay. A cota é generosa justamente porque o T0 é gratuito: a cota existe para o T1, não
para a matemática.

Escala: 100 assinantes Pro ≈ R$ 305/mês de LLM. 1.000 ≈ R$ 3.050/mês, que passa a ser linha
relevante e exige vigiar abuso.

### 9.5 OpenRouter — cuidados

- **IDs são do OpenRouter**: `anthropic/claude-sonnet-4.6`, não o nome do vendor. Todos em
  config (`AI_MODEL_DIAGNOSTIC`, `AI_MODEL_TUTOR`), nunca hardcoded.
- **`data_collection: "deny"`** em toda requisição, para o provedor upstream não reter os prompts.
- `usage` na resposta traz os tokens exatos → alimentar `ai_reports` e reconciliar
  mensalmente contra o dashboard do OpenRouter.
- Interface `AIProvider` em `apps/api/app/ai/provider.py`, espelhando o `BillingProvider`.
  OpenRouter vira detalhe de implementação; trocar de provedor é uma linha.
- Custo real: latência extra de um salto e um ponto único de falha. Aceitável pela
  flexibilidade de trocar de modelo sem novo código.

### 9.6 LGPD

Respostas do usuário são dado pessoal (perfisamento). Enviar ao OpenRouter **e** ao provedor
upstream encadeia tratamento a terceiros.

- Minimização: mandar só `question_id`, acerto e alternativa escolhida.
- Consentimento explícito no onboarding para análise por IA, com opt-out.
- **O opt-out cai para T0, que roda 100% na VPS.** Vira argumento de venda: "seus dados não
  saem do Brasil". T1 é opt-in.
- Informativo de tratamento e DPA com o OpenRouter; política de privacidade cobrindo retenção
  de `ai_reports.payload`.

---

## 10. Integração AbacatePay

- Base `https://api.abacatepay.com/v2`, header `Authorization: Bearer $ABACATEPAY_API_KEY`.
- **Assinatura nativa** (não exige gambiarra de cobrança recorrente): `subscription.completed`,
  `subscription.renewed`, `subscription.cancelled`, `subscription.trial_started` — mapeados 1:1
  para `subscriptions`.
- Webhook: URL HTTPS pública, `POST /api/webhooks/abacatepay`, verificação por **HMAC** (não
  apenas o secret na URL). Idempotência via `webhook_events.event_id` unique.
- Conforme a própria documentação do provedor: **não validar o payload inteiro com Pydantic** —
  validar assinatura, tipo de evento e extrair ids. Mudança futura na API não pode derrubar o
  endpoint.
- **Entitlement só é concedido no webhook.** O `completionUrl` de redirecionamento é
  controlado pelo cliente e não é fonte de verdade.
- Pix: `brCode` (copia-e-cola) + `brCodeBase64` (QR). Valores sempre em centavos.
- `devMode` na criação do webhook marca sandbox; a base é a mesma em ambos os ambientes.

Isolado em `apps/api/app/billing/abacatepay.py`, atrás de uma `Protocol` (`BillingProvider`).

A taxa do AbacatePay precisa ser confirmada na dashboard antes de fixar o preço do Pro.

---

## 11. Pipeline de conteúdo

### 11.1 Simulados autorais (MD → banco)

```
Simulados_AWS_*/Simulado_NN.md
  → convert-md-to-json.js   (Node, build-time)
  → JSON validado por normalize.py
  → blueprint conferido contra exam_areas no banco (auditor)
  → importador JSON → PostgreSQL
```

`audit-simulado.mjs` deixa de ter `BLUEPRINTS` hardcoded: passa a ler o blueprint do banco.
Adicionar certificação deixa de ser edição de JS.

### 11.2 Provas do INEP (PDF → banco)

```
PDF da prova (INEP) ─→ extração de texto ─→ parser de enunciado + alternativas
                                                      │
                              gabarito OFICIAL ──────┤
                                                      ▼
                                       normalize.py (o mesmo)
                                                      ▼
                                       auditor (mesmo blueprint do banco)
```

Duas armadilhas reais:

1. **O gabarito do INEM é provisório e muda.** Sai o gabarito, abre-se contestação, questões
   são anuladas ou o gabarito é alterado, e só depois vem o gabarito final. O importador
   precisa reimportar a chave final — senão o gabarito guardado está errado. Precisa ser etapa
   explícita do pipeline, não suposição. Vale para concurso também.
2. **Questões com figura** exigem extração de imagem do PDF. Para o v1: importar só as
   questões sem dependência de imagem e sinalizar as demais para revisão manual.

---

## 12. Roadmap

| Fase | Entrega | Sem |
|---|---|---|
| **0 · Fundação** | `git init` + `.gitignore` (hoje **não há versionamento**), monorepo, compose (api+postgres+caddy), CI, hierarquia `exam_families`→`exams`→`exam_areas`, `scoring_mode`, `scoring_rule`, seed SAA-C03 + CCP-C02, health checks | 2 |
| **1 · Conteúdo** | `normalize.py` + 12 testes portados, importador JSON→PostgreSQL, 10 simulados, `questions.media`, `exam_tasks` vazia, auditor lendo blueprint do banco | 1 |
| **2 · Auth** | users/sessions, verificação, reset, register/login, telas no app | 1,5 |
| **3 · Motor de prova** | attempts, **3 estados de resposta**, timer do servidor, submit, review, separação do gabarito, retomar entre sessões | 2,5 |
| **4 · Billing** | AbacatePay, assinatura, webhooks, entitlement, limites freemium, recibo por e-mail | 2 |
| **5 · T0 Analytics** | estratégias por `scoring_mode` (binary/triagem/composite), `domain_stats_cache`, readiness/pontos/por área, distractors, tendência, projeção | 2,5 |
| **6 · Frontend Expo** | catálogo, runner nos 3 modos (contador de triagem ao vivo), revisão, estatísticas, configurações, site de vendas | 3 |
| **7 · T1 IA** | OpenRouter, `ai_reports`, cotas, tela de análise, `goals`, opt-in LGPD | 2 |
| **8 · Autoria + moderação** | editor de rascunho, import JSON, fila de revisão, publicar/rejeitar, `reports` | 2 |
| **9 · Operação + 2ª cert** | backup, Sentry, Uptime Kuma, rate limit, headers de segurança, LGPD/termos, denúncia, import de AZ-900 | 1,5 |
| **10 · ENEM** | parser de PDF do INEP, reimport de gabarito final, figuras, modo objetiva, validação do modelo genérico | 2 |

**Total ~22 semanas.** Lançável = fases 0–7, **~16,5 semanas**.

Fases 8–10 são todas pós-receita, e essa é a linha de corte. O que valida o negócio (billing +
T0) chega na fase 7, antes de qualquer uma delas.

**Fase 9 é o teste de arquitetura:** se uma segunda certificação de TI couber sem tocar em
schema novo, a abstração funciona.

---

## 13. Custos estimados

### Infra mensal (BRL)

| Item | Valor |
|---|---|
| VPS 2vCPU/4GB (Hetzner / Contabo) | R$ 40–70 |
| Domínio `.com.br` | ~R$ 40/ano |
| Sentry (free tier) | R$ 0 |
| Resend/SMTP (free tier) | R$ 0 |
| OpenRouter (pay-as-you-go, pré-pago) | ver abaixo |
| **Infra fixa** | **~R$ 50–90/mês** |

### LLM (variável, por assinante Pro)

| Assinantes Pro | LLM/mês |
|---|---|
| 10 | ~R$ 31 |
| 100 | ~R$ 305 |
| 1.000 | ~R$ 3.050 |

### Anuais

| Item | Valor |
|---|---|
| Apple Developer | R$ 550/ano |
| Google Play | R$ 75 (único) |

---

## 14. Riscos

1. **Não há repositório git.** Tudo que existe só existe nesta pasta. Fase 0, item 1, sem
   exceção.
2. **Direito autoral da comunidade.** Simulados de certificação AWS são IP da AWS. Publicar
   conteúdo de terceiros é risco jurídico real → revisão manual, termos, takedown e `reports`
   desde o dia 1. (Provas do INEP, em contraste, têm base legal clara de publicação.)
3. **IA alucina diagnóstico** → schema sem campos para conteúdo novo, teste de grounding de
   `area_code`, `prompt_version` versionado.
4. **Custo de LLM descontrolado** → cota mensal + rate limit duro por usuário/dia +
   reconciliação mensal contra o dashboard do OpenRouter.
5. **OpenRouter é intermediário** → `data_collection: deny`, zero PII, `AIProvider` permite
   troca direta. Ponto único de falha e salto extra de latência.
6. **Dependência de ID de modelo** → todos em config, nunca hardcoded.
7. **react-native-web é meio-termo.** A prova interativa funciona bem; SEO e performance de
   marketing não → `apps/landing` separado resolve.
8. **AbacatePay é madura, mas pequena.** Poucos SDKs e casos de borda → `Protocol` + testes com
   fixtures gravadas do sandbox.
9. **Carga de moderação.** 10 curados + comunidade é ambição real. Se a fila crescer, o gargalo
   é a pessoa, não o código.
10. **Reescrita total do frontend.** A UI atual não é reaproveitável em React Native.
    Mitigação: portar os testes de domínio **antes** da reescrita.
11. **Escopo.** 2 plataformas + freemium + 3 modos de pontuação + comunidade + IA é pesado
    para 1 pessoa. Corte recomendado, nesta ordem: T2 (tutor) → Fase 8 (comunidade) → Fase 10
    (ENEM). **T0+T1 é a última coisa a cortar.**

---

## 15. Perguntas em aberto

1. Valor do plano Pro (R$ 19 / 29 / 39)? Define a meta de conversão do funil e o COGS de LLM.
2. Login por **link mágico** (passwordless) ou e-mail + senha? Corta ~1 semana da Fase 2.
3. Já existe domínio com HTTPS público? O webhook do AbacatePay exige URL pública.
4. Publicar nas lojas (App Store / Play Store) ou começar web-only? As lojas adicionam revisão
   e ~R$ 625/ano.
5. Meta de recuperação de dados (RPO) aceitável para o backup.
6. Quais certificações além de TI entram primeiro? Define a ordem dos 4 inserts da Fase 9.

---

## 16. Ordem de execução imediata

1. `git init` + `.gitignore` + primeiro commit — proteger o que existe.
2. `pnpm` workspace + Turborepo; mover `scripts/`, `test/`, `lib/normalize.js` para
   `packages/content`.
3. `infra/compose/docker-compose.yml` com `postgres` + `api` + `caddy`; `/health` respondendo.
4. Portar `lib/normalize.js` → `apps/api/app/domain/normalize.py` + os 12 testes, ainda sem banco.
5. Modelar `certifiers`/`exam_families`/`exams`/`exam_areas` e migrar com Alembic; seed de
   SAA-C03 e CCP-C02.
6. Importador JSON→PostgreSQL; `GET /simulados` respondendo do banco.
