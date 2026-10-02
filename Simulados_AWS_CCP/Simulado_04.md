# AWS Certified Cloud Practitioner - Simulado 04 (CLF-C02)
## Total: 65 Questoes | Tempo Recomendado: 90 minutos

---

## DOMINIO 1: Cloud Concepts (24%)

### Questao 01
Qual dos seguintes e um modelo de deploy de nuvem?

A) Nuvem publica, privada e hibrida
B) Apenas nuvem publica
C) Apenas nuvem privada
D) Apenas on-premises

**Resposta: A**
**Explicacao:** A AWS reconhece tres modelos principais de deploy: nuvem publica, privada e hibrida, cada um com caracteristicas e casos de uso especificos.

---

### Questao 02
O conceito de "CapEx" (Capital Expenditure) se refere a:

A) Gastos operacionais recorrentes
B) Investimento antecipado em ativos de longo prazo
C) Custos variaveis mensais
D) Custos de energia

**Resposta: B**
**Explicacao:** CapEx e investimento antecipado em infraestrutura (servidores, data centers). A nuvem converte CapEx em OpEx (gastos operacionais recorrentes).

---

### Questao 03
Qual dos seguintes e um beneficio da "elasticidade" na nuvem?

A) Capacidade fixa e previsivel
B) Escalabilidade automatica para cima e para baixo conforme demanda
C) Necessidade de intervention manual sempre
D) Custo fixo mensal

**Resposta: B**
**Explicacao:** Elasticidade permite ajustar recursos automaticamente para cima (escalar) e para baixo (desescalar) conforme a demanda muda.

---

### Questao 04
A AWS Divide sua infraestrutura em:

A) Data centers unicos
B) Regioes e Zonas de Disponibilidade (AZs)
C) Apenas continentes
D) Apenas paises

**Resposta: B**
**Explicacao:** A infraestrutura da AWS e organizada em Regioes (areas geograficas) e Zonas de Disponibilidade (data centers isolados dentro de uma regiao).

---

### Questao 05
Qual dos seguintes e um exemplo de "workload stateless"?

A) Banco de dados relacional
B) Aplicacao web que nao armazena estado entre requisicoes
C) Sistema de arquivos compartilhado
D) Aplicacao com cache local

**Resposta: B**
**Explicacao:** Aplicacoes stateless nao armazenam estado entre requisicoes, sendo mais faceis de escalar horizontalmente na nuvem.

---

### Questao 06
O "AWS Well-Architected Tool" e usado para:

A) Criar servidores
B) Revisar arquiteturas e identificar melhorias
C) Monitorar custos
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O Well-Architected Tool ajuda a revisar workloads e identificar melhorias baseadas nos 6 pilares do Framework de Arquitetura Bem Projetada.

---

### Questao 07
Qual pilar do Well-Architected Framework foca em "garantir que sistemas realizem funcoes como esperado"?

A) Excelencia Operacional
B) Seguranca
C) Confiabilidade
D) Eficiencia de Desempenho

**Resposta: C**
**Explicacao:** Confiabilidade foca em garantir que sistemas realizem funcoes corretamente e recuperem-se de falhas, atendendo as demandas do negocio.

---

### Questao 08
Qual dos seguintes e um "anti-pattern" de seguranca na nuvem?

A) Usar MFA
B) Compartilhar chaves de acesso entre usuarios
C) Seguir o principio do menor privilegio
D) Usar VPC

**Resposta: B**
**Explicacao:** Compartilhar chaves de acesso e um anti-pattern porque dificulta rastreabilidade e aumenta riscos de seguranca.

---

### Questao 09
O conceito de "reliability" na AWS inclui:

A) Apenas redundancia de hardware
B) Capacidade de se recuperar de falhas e continuar operando
C) Apenas backups diarios
D) Apenas monitoramento basico

**Resposta: B**
**Explicacao:** Confiabilidade inclui redundancia, tolerancia a falhas, failover automatico e recuperacao de desastres para garantir continuidade operacional.

---

### Questao 10
Qual dos seguintes e um beneficio da "computacao em nuvem" para startups?

A) Necessidade de grande investimento inicial
B) Capacidade de iniciar sem grandes investimentos em infraestrutura
C) Obligacao de contratar equipe grande de TI
D) Impossibilidade de escalar

**Resposta: B**
**Explicacao:** A nuvem permite startups comecarem com investimento minimo, pagando apenas pelo que usam e escalando conforme crescem.

---

### Questao 11
O "auto scaling" na AWS:

A) Aumenta capacidade apenas manualmente
B) Ajusta automaticamente o numero de instancias conforme demanda
C) Reduz custos sempre
D) Apenas monitora

**Resposta: B**
**Explicacao:** O Auto Scaling ajusta automaticamente o numero de instancias EC2, mantendo desempenho adequado e otimizando custos.

---

### Questao 12
Qual dos seguintes e um "beneficio economico" da nuvem?

A) Custo fixo mensal sempre
B) Pay-as-you-go e ausencia de investimento antecipado
C) Todos os servicos sao gratuitos
D) Desconto garantido de 100%

**Resposta: B**
**Explicacao:** O modelo pay-as-you-go elimina investimento antecipado e permite pagar apenas pelo que usa, otimizando custos.

---

## DOMINIO 2: Security and Compliance (30%)

### Questao 13
Qual e o servico de gerenciamento de identidade da AWS?

A) AWS IAM
B) Amazon S3
C) Amazon EC2
D) AWS Lambda

**Resposta: A**
**Explicacao:** O AWS IAM (Identity and Access Management) gerencia identidades (usuarios, grupos, roles) e controle de acesso aos servicos da AWS.

---

### Questao 14
O "principle of least privilege" e importante porque:

A) Aumenta custos
B) Minimiza riscos ao conceder apenas acesso necessario
C) Facilita gerenciamento
D) Elimina necessidade de monitoramento

**Resposta: B**
**Explicacao:** Conceder apenas o acesso estritamente necessario minimiza riscos de acesso nao autorizado e dano acidental.

---

### Questao 15
Qual dos seguintes e um "IAM best practice"?

A) Usar a conta root para operacoes diarias
B) Criar usuarios IAM individuais com permissoes especificas
C) Compartilhar senhas entre usuarios
D) Desabilitar logs

**Resposta: B**
**Explicacao:** Criar usuarios IAM individuais com permissoes especificas e uma best practice fundamental, evitando uso da conta root para tarefas diarias.

---

### Questao 16
O AWS CloudTrail e importante para:

A) Monitorar custos
B) Auditoria e rastreabilidade de chamadas de API
C) Criptografar dados
D) Gerenciar backups

**Resposta: B**
**Explicacao:** O CloudTrail fornece historico de chamadas de API, essencial para auditoria, compliance e investigacao de incidentes de seguranca.

---

### Questao 17
Qual servico da AWS permite detectar dados sensiveis em repositorios S3?

A) AWS GuardDuty
B) Amazon Macie
C) AWS Config
D) AWS WAF

**Resposta: B**
**Explicacao:** O Macie usa machine learning para detectar dados sensiveis (PII, dados financeiros) no S3, ajudando a proteger informacoes confidenciais.

---

### Questao 18
Um "IAM role" e diferente de um "IAM user" porque:

A) Roles sao para pessoas; users sao para servicos
B) Roles sao para entidades da AWS (EC2, Lambda); users sao para pessoas
C) Sao a mesma coisa
D) Roles sao mais seguros

**Resposta: B**
**Explicacao:** IAM roles sao usados por entidades da AWS (EC2, Lambda) para acessar outros servicos. IAM users sao para pessoas que interagem com a AWS.

---

### Questao 19
Qual dos seguintes e um "encryption key type" no AWS KMS?

A) Customer managed key
B) AWS managed key
C) AWS owned key
D) Todos acima

**Resposta: D**
**Explicacao:** O KMS oferece tres tipos de chaves: customer managed (cliente gerencia), AWS managed (AWS gerencia) e AWS owned (propriedade da AWS).

---

### Questao 20
O AWS Shield Advanced e diferenciado do Standard porque:

A) Shield Advanced e gratuito
B) Shield Advanced oferece protecao avancada, suporte 24/7 e protecao contra ataques em camada 7
C) Shield Standard e mais completo
D) Nao existe diferenca

**Resposta: B**
**Explicacao:** O Shield Advanced fornece protecao avancada contra DDoS, incluindo camada 7, suporte 24/7 e reembolso de custos de escala.

---

### Questao 21
Qual e a funcao do AWS WAF?

A) Gerenciar usuarios
B) Proteger aplicacoes web contra exploits comuns (SQL injection, XSS)
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicacao:** O WAF e um firewall de aplicacao web que protege contra ameacas comuns como injecao SQL e Cross-Site Scripting.

---

### Questao 22
Qual dos seguintes e um "network security" feature da AWS?

A) Security Groups
B) Network ACLs
C) VPC Flow Logs
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos recursos de seguranca de rede: security groups (stateful), NACLs (stateless) e VPC Flow Logs (monitoramento).

---

### Questao 23
O AWS GuardDuty monitora:

A) Custos da conta
B) Atividades suspeitas e potenciais ameacas de seguranca
C) Configuracoes de rede
D) Performance de aplicacoes

**Resposta: B**
**Explicacao:** O GuardDuty monitora continuamente a conta AWS em busca de atividades suspeitas, usando machine learning e inteligencia de ameacas.

---

### Questao 24
Qual dos seguintes e um "compliance requirement" que a AWS ajuda a atender?

A) HIPAA (Health Insurance Portability and Accountability Act)
B) PCI DSS (Payment Card Industry Data Security Standard)
C) GDPR (General Data Protection Regulation)
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS fornece ferramentas, certificacoes e documentacao para ajudar clientes a atender multiplos requisitos de compliance.

---

### Questao 25
Qual e a diferenca entre "security IN the cloud" e "security OF the cloud"?

A) Sao a mesma coisa
B) IN the cloud e responsabilidade do cliente; OF the cloud e responsabilidade da AWS
C) IN the cloud e para hardware; OF the cloud e para software
D) Nao existe diferenca

**Resposta: B**
**Explicacao:** No modelo de responsabilidade compartilhada, seguranca DA nuvem (OF) e responsabilidade da AWS, enquanto seguranca NA nuvem (IN) e responsabilidade do cliente.

---

### Questao 26
Qual dos seguintes e um "security best practice" para dados em repouso?

A) Usar apenas senhas fortes
B) Criptografar dados usando AWS KMS
C) Desabilitar criptografia
D) Usar apenas firewalls

**Resposta: B**
**Explicacao:** Criptografar dados em repouso com KMS protege dados mesmo se o armazenamento for comprometido.

---

### Questao 27
O AWS Artifact e usado para:

A) Criar artefatos de deploy
B) Acessar relatorios de compliance e certificacoes da AWS
C) Armazenar dados
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O AWS Artifact fornece acesso a relatorios de compliance (SOC, ISO, PCI) e certificacoes da AWS, essenciais para auditorias.

---

## DOMINIO 3: Cloud Technology and Services (34%)

### Questao 28
Qual e o servico de armazenamento de "cold storage" da AWS?

A) Amazon S3 Standard
B) Amazon S3 Glacier
C) Amazon EBS
D) Amazon EFS

**Resposta: B**
**Explicacao:** O S3 Glacier e ideal para armazenamento de longo prazo e arquivamento, com custo baixo mas latencia maior para recuperacao.

---

### Questao 29
O Amazon EC2 permite escolher entre quais modelos de pagamento?

A) Apenas on-demand
B) On-demand, Reserved, Spot e Dedicated
C) Apenas Reserved
D) Apenas Spot

**Resposta: B**
**Explicacao:** O EC2 oferece multiplos modelos: On-Demand (pague por hora), Reserved (compromisso), Spot (leilao) e Dedicated (hardware dedicado).

---

### Questao 30
Qual dos seguintes e um servico de "analytics" na AWS?

A) Amazon Athena
B) AWS Glue
C) Amazon EMR
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos servicos de analytics: Athena (consultas SQL), Glue (ETL), EMR (Hadoop/Spark) e outros.

---

### Questao 31
O Amazon S3 suporta quais classes de armazenamento?

A) Apenas S3 Standard
B) Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier e Glacier Deep Archive
C) Apenas Glacier
D) Apenas Standard e Glacier

**Resposta: B**
**Explicacao:** O S3 oferece multiplas classes de armazenamento para otimizar custos conforme padrao de acesso dos dados.

---

### Questao 32
Qual servico da AWS e usado para criar "data pipelines"?

A) AWS Glue
B) AWS Step Functions
C) AWS Data Pipeline
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece varias opcoes: Glue (ETL), Step Functions (orquestracao) e Data Pipeline (automacao de fluxo de dados).

---

### Questao 33
O Amazon ECS permite:

A) Apenas executar containers Docker
B) Orquestrar containers com integracao nativa com outros servicos da AWS
C) Apenas gerenciar bancos de dados
D) Apenas armazenar arquivos

**Resposta: B**
**Explicacao:** O ECS e um orquestrador de containers nativo da AWS, oferecendo integracao profunda com IAM, ALB, CloudWatch e outros servicos.

---

### Questao 34
Qual servico da AWS permite criar "functions as a service"?

A) Amazon EC2
B) AWS Lambda
C) Amazon ECS
D) Amazon Lightsail

**Resposta: B**
**Explicacao:** O Lambda e o servico FaaS (Functions as a Service) da AWS, permitindo executar codigo sem gerenciar servidores.

---

### Questao 35
O Amazon ElastiCache suporta quais protocolos de cache?

A) Apenas Redis
B) Redis e Memcached
C) Apenas Memcached
D) Apenas MongoDB

**Resposta: B**
**Explicacao:** O ElastiCache suporta Redis (mais funcionalidades) e Memcached (mais simples e leve), ambos para cache em memoria.

---

### Questao 36
Qual dos seguintes e um servico de "monitoramento" e "observabilidade"?

A) AWS CloudWatch
B) AWS X-Ray
C) AWS CloudTrail
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece ferramentas complementares: CloudWatch (metricas/logs), X-Ray (tracing) e CloudTrail (auditoria de API).

---

### Questao 37
O Amazon SQS e um servico de:

A) Armazenamento
B) Fila de mensagens
C) Banco de dados
D) CDN

**Resposta: B**
**Explicacao:** O SQS fornece filas de mensagens que desacoplam componentes de aplicacoes, garantindo que mensagens nao sejam perdidas.

---

### Questao 38
Qual servico da AWS e usado para "machine learning" sem escrever codigo?

A) Amazon SageMaker Canvas
B) Amazon EC2
C) Amazon S3
D) AWS Lambda

**Resposta: A**
**Explicacao:** O SageMaker Canvas permite criar modelos de machine learning usando interface visual, sem necessidade de escrever codigo.

---

### Questao 39
O AWS CloudFormation e "declarativo" porque:

A) Permite usar codigo imperativo
B) Define o estado desejado da infraestrutura e a AWS cria os recursos
C) Nao suporta templates
D) E baseado em XML

**Resposta: B**
**Explicacao:** O CloudFormation e declarativo: voce define o estado final desejado em um template e a AWS provisiona e configura os recursos automaticamente.

---

### Questao 40
Qual dos seguintes e um servico de "Integration"?

A) Amazon SQS
B) Amazon SNS
C) AWS Step Functions
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos servicos de integracao: SQS (filas), SNS (notificacoes) e Step Functions (orquestracao).

---

### Questao 41
O Amazon DynamoDB "Global Tables" permite:

A) Apenas tabelas locais
B) Réplicas multi-regionais para alta disponibilidade global
C) Apenas uma regiao
D) Apenas dados de leitura

**Resposta: B**
**Explicacao:** Global Tables提供了多区域复制，使数据在全球范围内可用，提供低延迟读写。

---

### Questao 42
Qual servico da AWS permite criar "REST APIs"?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon S3

**Resposta: A**
**Explicacao:** O API Gateway permite criar, publicar e gerenciar APIs RESTful e HTTP de forma totalmente gerenciada.

---

### Questao 43
O AWS Kinesis Data Firehose e usado para:

A) Consultar dados
B) Carregar dados de streaming em destinos como S3, Redshift e Elasticsearch
C) Armazenar dados
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O Firehose captura e carrega automaticamente dados de streaming em destinos de armazenamento ou analise na AWS.

---

### Questao 44
Qual dos seguintes e um servico de "security analytics"?

A) Amazon GuardDuty
B) AWS Security Hub
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece ecossistema de seguranca: GuardDuty (deteccao), Security Hub (consolidacao) e Detective (investigacao).

---

### Questao 45
O AWS App Runner e usado para:

A) Criar aplicacoes web containerizadas sem gerenciar infraestrutura
B) Gerenciar bancos de dados
C) Armazenar arquivos
D) Monitorar custos

**Resposta: A**
**Explicacao:** O App Runner e um servico serverless que implanta automaticamente aplicacoes web e APIs a partir de codigo-fonte ou imagem de container.

---

### Questao 46
Qual servico da AWS permite criar "APIs HTTP" com autenticacao?

A) Amazon API Gateway + AWS Lambda
B) Amazon S3
C) Amazon EC2
D) Amazon RDS

**Resposta: A**
**Explicacao:** A combinacao de API Gateway e Lambda permite criar APIs HTTP serverless com autenticacao via IAM, Cognito ou API keys.

---

### Questao 47
O AWS Lambda "Layers" permitem:

A) Criar multiplos servidores
B) Compartilhar bibliotecas e dependencias entre funcoes
C) Gerenciar bancos de dados
D) Monitorar custos

**Resposta: B**
**Explicacao:** Layers permitem empacotar codigo e dependencias comuns, evitando duplicacao e reduzindo tamanho dos pacotes de funcoes Lambda.

---

### Questao 48
Qual dos seguintes e um servico de "developer tools"?

A) AWS CodeCommit
B) AWS CodeBuild
C) AWS CodeDeploy
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece suite completa de ferramentas para desenvolvedores: CodeCommit (repositorio), CodeBuild (build), CodeDeploy (deploy) e CodePipeline (CI/CD).

---

### Questao 49
O Amazon EventBridge permite:

A) Apenas eventos de cron
B) Criar regras baseadas em eventos para conectar servicos da AWS e aplicativos
C) Apenas monitorar custos
D) Apenas gerenciar usuarios

**Resposta: B**
**Explicacao:** O EventBridge permite criar regras baseadas em eventos de aplicacoes da AWS, servicos SaaS e aplicacoes customizadas, automatizando fluxos de trabalho.

---

### Questao 50
Qual servico da AWS e usado para "chatops" e notificacoes operacionais?

A) Amazon SNS + AWS Chatbot
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicacao:** O AWS Chatbot integra SNS com Slack e Chime para notificacoes operacionais e chatops, facilitando colaboracao em tempo real.

---

## DOMINIO 4: Billing, Pricing, and Support (12%)

### Questao 51
O "AWS Free Tier" inclui quais categorias?

A) Always Free, 12 Months Free e Trials
B) Apenas Always Free
C) Apenas Trials
D) Todos os servicos sao gratuitos

**Resposta: A**
**Explicacao:** O Free Tier inclui Always Free (sempre gratuito), 12 Months Free (12 meses apos criacao da conta) e Trials (periodos de teste).

---

### Questao 52
Qual dos seguintes e um beneficio do "Savings Plans"?

A) Flexibilidade de instancia, regiao e OS
B) Desconto em troca de compromisso de uso por 1 ou 3 anos
C) Todos os servicos da AWS
D) Todos acima

**Resposta: D**
**Explicacao:** Savings Plans oferecem flexibilidade, desconto significativo e funcionam para EC2, Fargate e Lambda, com compromisso de 1 ou 3 anos.

---

### Questao 53
O AWS Budgets permite criar alertas baseados em:

A) Apenas custo
B) Custo, uso e utilizacao de instancias Reserved
C) Apenas uso
D) Apenas tag

**Resposta: B**
**Explicacao:** Budgets permite criar alertas baseados em custo total, uso de servicos e utilizacao de instancias Reserved ou Savings Plans.

---

### Questao 54
Qual plano de suporte da AWS fornece "Concierge Support Service"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Basico

**Resposta: C**
**Explicacao:** O Enterprise Support inclui Concierge Support Service, suporte especializado para servicos de faturamento e conta.

---

### Questao 55
O "AWS Pricing Calculator" permite:

A) Comprar servicos
B) Estimar custos antes de criar recursos na AWS
C) Gerenciar usuarios
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Pricing Calculator fornece estimativas de custo antes de iniciar recursos, ajudando no planejamento financeiro.

---

### Questao 56
Qual e o custo do AWS Enterprise Support?

A) $29/mes
B) $15,000/mes (ou baseado em uso)
C) Gratuito
D) $100/mes

**Resposta: B**
**Explicacao:** O Enterprise Support tem custo baseado em uso da conta, com valor minimo mensal, e inclui TAM dedicado e suporte 24/7.

---

### Questao 57
O AWS Marketplace permite:

A) Vender hardware
B) Comprar software de terceiros ja configurado para rodar na AWS
C) Criar backups
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O Marketplace e um catalogo digital com solucoes de software de terceiros, facilitando busca, compra e implantacao.

---

### Questao 58
Qual dos seguintes e um "pricing model" para Amazon EC2?

A) On-Demand
B) Reserved (1 ano ou 3 anos)
C) Spot (leilao)
D) Todos acima

**Resposta: D**
**Explicacao:** O EC2 oferece quatro modelos de precificacao, cada um com vantagens diferentes para diferentes casos de uso.

---

### Questao 59
O "AWS Cost and Usage Report" e exportado para:

A) Apenas e-mail
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: B**
**Explicacao:** O Cost and Usage Report e exportado automaticamente para S3, onde pode ser analisado com Athena, QuickSight ou outras ferramentas.

---

### Questao 60
Qual dos seguintes e um beneficio do "consolidated billing"?

A) Desconto por volume
B) Conta unica para faturamento
C) Compartilhamento de Savings Plans entre contas
D) Todos acima

**Resposta: D**
**Explicacao:** O consolidated billing oferece desconto por volume, faturamento centralizado e permite compartilhar beneficios de precos entre contas.

---

### Questao 61
O AWS Cost Explorer permite:

A) Criar alertas
B) Visualizar, analisar e gerenciar custos e uso ao longo do tempo
C) Gerenciar usuarios
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Cost Explorer fornece graficos, filtros e analises detalhadas de custos e uso, ajudando a identificar tendencias e oportunidades de otimizacao.

---

### Questao 62
Qual nivel de suporte da AWS fornece "Third-Party Software Support"?

A) Suporte Basico
B) Suporte Developer
C) Suporte Business
D) Suporte Enterprise

**Resposta: D**
**Explicacao:** O Enterprise Support inclui suporte para software de terceiros que roda na AWS, ajudando a resolver problemas integrados.

---

### Questao 63
O AWS Compute Optimizer analisa:

A) Apenas custos
B) Metricas de uso e recomenda configuracoes otimas de instancias
C) Apenas seguranca
D) Apenas configuracoes de rede

**Resposta: B**
**Explicacao:** O Compute Optimizer usa machine learning para analisar padroes de uso e recomendar o tipo e tamanho ideal de instancias.

---

### Questao 64
Qual dos seguintes e um "tag" util para governanca?

A) Ambiente: Producao
B) Dono: time-backend
C) Critico: sim
D) Todos acima

**Resposta: D**
**Explicacao:** Tags como Ambiente, Dono e Critico ajudam a implementar governanca, controlar acessos e gerenciar custos por categoria.

---

### Questao 65
O AWS Budgets pode enviar notificacoes via:

A) Apenas e-mail
B) E-mail e Amazon SNS
C) Apenas SNS
D) Apenas Slack

**Resposta: B**
**Explicacao:** Budgets permite configurar notificacoes por e-mail e/ou SNS (que pode integrar com Slack, Lambda e outros).

---

## Gabarito

| Questao | Resposta | Questao | Resposta | Questao | Resposta | Questao | Resposta |
|---------|----------|---------|----------|---------|----------|---------|----------|
| 01 | A | 18 | B | 35 | B | 52 | D |
| 02 | B | 19 | D | 36 | D | 53 | B |
| 03 | B | 20 | B | 37 | B | 54 | C |
| 04 | B | 21 | B | 38 | A | 55 | B |
| 05 | B | 22 | D | 39 | B | 56 | B |
| 06 | B | 23 | B | 40 | D | 57 | B |
| 07 | C | 24 | D | 41 | B | 58 | D |
| 08 | B | 25 | B | 42 | A | 59 | B |
| 09 | B | 26 | B | 43 | B | 60 | D |
| 10 | B | 27 | B | 44 | D | 61 | B |
| 11 | B | 28 | B | 45 | A | 62 | D |
| 12 | B | 29 | B | 46 | A | 63 | B |
| 13 | A | 30 | D | 47 | B | 64 | D |
| 14 | B | 31 | B | 48 | D | 65 | B |
| 15 | B | 32 | D | 49 | B | | |
| 16 | B | 33 | B | 50 | A | | |
| 17 | B | 34 | B | 51 | A | | |

---

**Pontuacao para aprovacao: 70% (46 acertos de 65 questoes)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
