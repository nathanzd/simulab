# Log de Decisões

Registro das decisões de arquitetura e produto do Simulab SaaS, com o motivo e as alternativas
consideradas. Referência: [PLANO_SAAS.md](./PLANO_SAAS.md).

Formato: ADR simplificado. Cada entrada é imutável; mudança de decisão cria entrada nova.

---

## ADR-001 — Cliente B2C individual

**Decisão.** Assinatura individual, sem organizações.

**Motivo.** O escopo de multi-tenancy (org, convite, roles, cobrança por assento, dashboard de
equipe) é ~3× o trabalho de B2C e não é o gargalo inicial — validar que alguém paga por
simular é.

**Revisitar quando.** Existir demanda concreta de empresa comprando vaga.

---

## ADR-002 — Três origens de conteúdo

**Decisão.** Biblioteca curada + autoria do usuário + publicação da comunidade.

**Consequência.** Exige moderação, workflow de aprovação, `reports` de abuso e `audit_log` desde
o dia 1. O conteúdo comunitário de certificação carrega risco jurídico (IP da AWS/Azure/etc.).

**Mitigação.** Revisão manual antes de publicar; comunidade só entra na Fase 8, pós-receita.

---

## ADR-003 — Reescrita para FastAPI + Expo

**Decisão.** Backend FastAPI (Python) e app Expo (React Native + react-native-web). O Node
existente deixa de ser runtime.

**O que não se perde.** `scripts/convert-md-to-json.js` e `scripts/audit-simulado.mjs` viram
**pipeline de conteúdo** em Node, executado em build-time. `lib/normalize.js` é portado para
Python e vira o validador único de todo o sistema, incluindo o import de PDF do INEP.

**Alternativa rejeitada.** Manter Node com refactor incremental (Fastify + Postgres), que teria
preservado `server.js`. Não escolhido porque o objetivo declarado era iOS/Android/Web, e o
frontend vanilla não é reaproveitável em RN de qualquer forma — a reescrita da UI aconteceria
mesmo.

---

## ADR-004 — Um codebase Expo para web e mobile

**Decisão.** Expo + react-native-web. Site de vendas separado em `apps/landing`.

**Motivo.** A UI da prova (timer, paleta de questões, texto longo) foi desenhada para framework
e é o caso de uso perfeito para RN. Duas frentes de UI antes de validar o funil não se pagam.

**Consequência.** SEO e performance de marketing são inferiores no react-native-web.
Mitigação: `apps/landing` estático separado.

**Revisitar quando.** Tráfego orgânico de SEO importar para a aquisição.

---

## ADR-005 — AbacatePay para pagamento

**Decisão.** AbacatePay (Pix), webhook por HMAC, assinatura nativa via `subscription.*`.

**Motivo.** Pix é o método dominante no Brasil. A API v2 tem assinatura recorrente nativa, o
que dispensa gambiarra de cobrança recorrente.

**Regras.** Entitlement só no webhook — `completionUrl` é controlado pelo cliente. Validar
assinatura, tipo de evento e ids; **não** validar o payload inteiro com Pydantic, conforme a
própria doc do provedor (mudança futura na API não pode derrubar o endpoint).

**Isolamento.** Atrás de `Protocol` `BillingProvider` em `apps/api/app/billing/abacatepay.py`.

**Pendente.** Taxa efetiva precisa ser confirmada na dashboard antes de fixar o preço do Pro.

---

## ADR-006 — Token de sessão opaco, não JWT

**Decisão.** Token aleatório, hash no banco. Web recebe cookie `httpOnly`; mobile recebe o
mesmo token em `expo-secure-store`.

**Motivo.** Um mecanismo serve as duas plataformas e logout é imediato (apaga a linha).
JWT stateless exigiria blacklist para revogação.

---

## ADR-007 — Blueprint como entidade de banco

**Decisão.** `certifiers` → `exam_families` → `exams` → `exam_areas` como hierarquia, com
`weight` e `max_score` nullable. `scoring_rule` jsonb substitui `pass_threshold` e
`pass_description`.

**Motivo.** `scripts/audit-simulado.mjs:22` tem `BLUEPRINTS` hardcoded por `examCode`. O conceito
de blueprint estava certo, só no lugar errado — preso no auditor em vez de ser dado.

**Efeito.** Nova certificação custa 4 inserts e zero código. `exam_families` cobre tanto bump de
certificação (SAA-C02→C03) quanto edição anual (ENEM 2025→2026).

**Jsonb e não colunas.** A média final do ENEM não é linear — o peso da redação varia conforme
a nota dela. `jsonb` é o que dá espaço para isso sem novo modelo de dado.

---

## ADR-008 — Três modos de pontuação implementados

**Decisão.** `binary`, `triagem` e `composite` implementados no v1.

**Motivo.** `triagem` (certo +100 / branco +50 / errado 0) e `composite` (média ponderada de
áreas com notas 200–1000) não servem **nenhuma** certificação de TI. É investimento puro no
futuro.

**O argumento que justifica mesmo assim.** O banco tem zero usuários e zero tentativas hoje.
`attempt_answers` nascer com 3 estados custa uma coluna; nascer com 2 e migrar depois custa
backfill de histórico real. Todo esquema de resposta é gratuito agora.

**Consequência aceita.** ~+3 semanas (15,5–18,5 → 18,5–22).

---

## ADR-009 — `blank` é estado de primeira classe

**Decisão.** `answer_state IN ('answered','blank','unanswered')`. Botão "deixar em branco"
explícito, separado de navegar para a próxima questão.

**Motivo.** No triagem, branco vale +50. Sem ação explícita, o aluno nunca percebe que está
descartando pontos. O contador ao vivo (`Certo 34 (3400) · Branco 9 (450) · Errado 22 (0)`) é
o que torna o mecanismo ensinável.

---

## ADR-010 — `exam_tasks` no schema, vazia

**Decisão.** `exam_tasks` e `task_attempts` existem no schema, sem UI, sem motor.

**Consequência explícita.** **ENEM em v1 = modo objetiva.** Sem redação. A redação é a peça de
maior peso na nota final e entra como feature separada.

---

## ADR-011 — `questions.media` desde já

**Decisão.** Coluna `media jsonb` em `questions`.

**Motivo.** Certificação de TI é texto puro. ENEM tem questões de matemática e gráficos onde a
figura **é** a questão. Descobrir isso na Fase 10 é migração de tabela; custa uma coluna agora.

---

## ADR-012 — Analytics em duas camadas, IA só no T1

**Decisão.** T0 determinístico (readiness ponderado, distrator, tendência, projeção) sem LLM.
T1 (narrativa por LLM) no Pro, com quota.

**Motivo.** T0 é onde está o valor real e custa zero. T1 é o que diferencia e o que se vende. T0
também é 100% local — o que vira argumento de LGPD e permite opt-out sem perder o produto.

**Por que o readiness é a fórmula central:**
```
readiness = Σ (acerto_na_area × peso_da_area) / Σ pesos
```
Só funciona porque `exam_areas.weight` está no banco. É por isso que o blueprint é pré-requisito
e não detalhe de auditoria.

**T0 é tabela de estratégias, não fórmula única.** No triagem a estratégia ótima se inverte:
deixar em branco quando está em dúvida é lucrativo. IA que só diz "acerte mais" dá advice errado
e custa ponto real.

---

## ADR-013 — OpenRouter como provedor de LLM

**Decisão.** OpenRouter, com roteamento por tarefa: `anthropic/claude-sonnet-4.6` para
diagnóstico, `anthropic/claude-haiku-4.5` para tutor.

**Preferência do usuário.** Custo: um salto extra de latência, um ponto único de falha, e o
acréscimo de um intermediário na cadeia de tratamento de dados sob LGPD.

**Mitigações.** `data_collection: "deny"` em toda requisição; zero PII no payload; interface
`AIProvider` em `apps/api/app/ai/provider.py` que torna o provedor detalhe de implementação;
todos os IDs de modelo em config, nunca hardcoded (o ID é do OpenRouter, não do vendor).

---

## ADR-014 — Cota mensal de créditos de IA

**Decisão.** 10 diagnósticos + 50 mensagens de tutor por mês no Pro. COGS ~R$ 3,05/mês por
assinante (~10% da receita a R$ 29).

**Motivo.** A cota existe para o **T1**, não para a matemática. Como o T0 é gratuito, a cota
custa pouco e controla o vetor de abuso — um usuário que rode milhares de mensagens de tutor
consome a margem inteira do plano.

**Guardrails.** Rate limit duro por usuário/dia por cima da cota; reconciliação mensal dos
tokens de `ai_reports` contra o dashboard do OpenRouter.

---

## ADR-015 — Não gerar questões por IA

**Decisão.** Fora de escopo, sem data.

**Motivos.** Resposta errada gerada em produto de certificação destrói reputação, e o
simulado autoral tem validação (`normalize.py` + auditor). Imitar conteúdo de prova da AWS é
risco jurídico.

**Equivalente sem risco, para o futuro.** *Drill* adaptativo que recombina questões **já
aprovadas**, ponderadas pelas áreas fracas do usuário. Mesmo valor pedagógico, zero alucinação.

---

## ADR-016 — Guardrails de grounding no T1

**Decisão.** Saída em JSON com schema Pydantic fixo, que **não tem campo para conteúdo novo**.
Teste que valida que todo `area_code` citado existe na entrada. `temperature` 0.2–0.4.
`prompt_version` gravado.

**Motivo.** A IA não pode inventar questão nem gabarito porque não existe onde colocar. Alucinar
nome de área vira erro de teste, não texto bonito. `prompt_version` permite comparar v1 vs v2 na
mesma entrada.

---

## ADR-017 — Segunda certificação de TI antes do ENEM

**Decisão.** Fase 9 importa AZ-900 (ou equivalente) para validar a abstração. ENEM na Fase 10.

**Motivo.** A Fase 9 é o teste de arquitetura: se uma segunda certificação de TI couber sem
tocar em schema novo, a abstração funciona. Pular direto para o ENEM mistura dois mecanismos
novos (triagem + essay) sem antes validar o simples.

**Contraprova.** O ENEM é o teste definitivo, porque é o único caso que exige `triagem`,
`composite` e `exam_tasks` — os três mecanismos que a ADR-010 deixou prepared.

---

## ADR-018 — Conteúdo ENEM vem do INEP

**Decisão.** Importar provas públicas do INEP, não autorar do zero.

**Motivo.** O INEP publica as provas oficialmente. Base legal clara, volume alto de conteúdo
real, e é o oposto do risco jurídico do conteúdo comunitário de certificação (ADR-002).

**Pipeline.** PDF → extração de texto → parser de enunciado/alternativas → `normalize.py` →
auditor. Parser novo; o restante do pipeline é reuso.

**Armadilha operacional.** O gabarito do INEM é **provisório e muda**: sai, abre contestação,
questões são anuladas ou o gabarito é alterado, e só depois vem o final. O importador precisa
reimportar a chave final como etapa explícita. Vale para concurso também.

**Questões com figura** exigem extração de imagem do PDF. v1: importar só as que não dependem
de imagem e sinalizar o resto para revisão manual.
