# AWS Certified Cloud Practitioner - Simulado 04 (CLF-C02)
## Total: 65 Questões | Tempo Recomendado: 90 minutos

---

## DOMÍNIO 1: Cloud Concepts (24%)

### Questão 01
Qual das alternativas apresenta um modelo de deploy de nuvem?

A) Nuvem pública, privada e híbrida
B) Apenas nuvem pública
C) Apenas nuvem privada
D) Apenas on-premises

**Resposta: A**
**Explicação:** A AWS reconhece três modelos principais de deploy: nuvem pública, privada e híbrida, cada um com características e casos de uso específicos.

---

### Questão 02
O conceito de "CapEx" (Capital Expenditure) se refere a:

A) Gastos operacionais recorrentes
B) Investimento antecipado em ativos de longo prazo
C) Custos variáveis mensais
D) Custos de energia

**Resposta: B**
**Explicação:** CapEx e investimento antecipado em infraestrutura (servidores, data centers). A nuvem converte CapEx em OpEx (gastos operacionais recorrentes).

---

### Questão 03
Qual das alternativas apresenta um benefício da "elasticidade" na nuvem?

A) Capacidade fixa e previsível
B) Escalabilidade automática para cima e para baixo conforme demanda
C) Necessidade de intervention manual sempre
D) Custo fixo mensal

**Resposta: B**
**Explicação:** Elasticidade permite ajustar recursos automaticamente para cima (escalar) e para baixo (desescalar) conforme a demanda muda.

---

### Questão 04
A AWS Divide sua infraestrutura em:

A) Data centers únicos
B) Regiões e Zonas de Disponibilidade (AZs)
C) Apenas continentes
D) Apenas países

**Resposta: B**
**Explicação:** A infraestrutura da AWS é organizada em regiões (áreas geográficas) e Zonas de Disponibilidade (data centers isolados dentro de uma região).

---

### Questão 05
Qual das alternativas apresenta um exemplo de "workload stateless"?

A) Banco de dados relacional
B) Aplicação web que não armazena estado entre requisições
C) Sistema de arquivos compartilhado
D) Aplicação com cache local

**Resposta: B**
**Explicação:** Aplicações stateless não armazenam estado entre requisições, sendo mais fáceis de escalar horizontalmente na nuvem.

---

### Questão 06
O "AWS Well-Architected Tool" é usado para:

A) Criar servidores
B) Revisar arquiteturas e identificar melhorias
C) Monitorar custos
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O Well-Architected Tool ajuda a revisar workloads e identificar melhorias baseadas nos 6 pilares do Framework de Arquitetura Bem Projetada.

---

### Questão 07
Qual pilar do Well-Architected Framework foca em "garantir que sistemas realizem funções como esperado"?

A) Excelência Operacional
B) Segurança
C) Confiabilidade
D) Eficiência de Desempenho

**Resposta: C**
**Explicação:** Confiabilidade foca em garantir que sistemas realizem funções corretamente e recuperem-se de falhas, atendendo as demandas do negócio.

---

### Questão 08
Qual das alternativas apresenta um "antipadrão" de segurança na nuvem?

A) Usar MFA
B) Compartilhar chaves de acesso entre usuários
C) Seguir o princípio do menor privilégio
D) Usar VPC

**Resposta: B**
**Explicação:** Compartilhar chaves de acesso é um antipadrão porque dificulta rastreabilidade e aumenta riscos de segurança.

---

### Questão 09
O conceito de "reliability" na AWS inclui:

A) Apenas redundância de hardware
B) Capacidade de se recuperar de falhas e continuar operando
C) Apenas backups diários
D) Apenas monitoramento básico

**Resposta: B**
**Explicação:** Confiabilidade inclui redundância, tolerância a falhas, failover automático e recuperação de desastres para garantir continuidade operacional.

---

### Questão 10
Qual das alternativas apresenta um benefício da "computação em nuvem" para startups?

A) Necessidade de grande investimento inicial
B) Capacidade de iniciar sem grandes investimentos em infraestrutura
C) Obrigação de contratar equipe grande de TI
D) Impossibilidade de escalar

**Resposta: B**
**Explicação:** A nuvem permite startups começarem com investimento mínimo, pagando apenas pelo que usam e escalando conforme crescem.

---

### Questão 11
O "auto scaling" na AWS:

A) Aumenta capacidade apenas manualmente
B) Ajusta automaticamente o número de instâncias conforme demanda
C) Reduz custos sempre
D) Apenas monitora

**Resposta: B**
**Explicação:** O Auto Scaling ajusta automaticamente o número de instâncias EC2, mantendo desempenho adequado e otimizando custos.

---

### Questão 12
Qual das alternativas apresenta um "benefício econômico" da nuvem?

A) Custo fixo mensal sempre
B) Pay-as-you-go e ausência de investimento antecipado
C) Todos os serviços são gratuitos
D) Desconto garantido de 100%

**Resposta: B**
**Explicação:** O modelo pay-as-you-go elimina investimento antecipado e permite pagar apenas pelo que usa, otimizando custos.

---

## DOMÍNIO 2: Security and Compliance (30%)

### Questão 13
Qual é o serviço de gerenciamento de identidade da AWS?

A) AWS IAM
B) Amazon S3
C) Amazon EC2
D) AWS Lambda

**Resposta: A**
**Explicação:** O AWS IAM (Identity and Access Management) gerencia identidades (usuários, grupos, roles) e controle de acesso aos serviços da AWS.

---

### Questão 14
O "principle of least privilege" é importante porque:

A) Aumenta custos
B) Minimiza riscos ao conceder apenas acesso necessário
C) Facilita gerenciamento
D) Elimina necessidade de monitoramento

**Resposta: B**
**Explicação:** Conceder apenas o acesso estritamente necessário minimiza riscos de acesso não autorizado e dano acidental.

---

### Questão 15
Qual das alternativas apresenta um "IAM best practice"?

A) Usar a conta root para operações diárias
B) Criar usuários IAM individuais com permissões específicas
C) Compartilhar senhas entre usuários
D) Desabilitar logs

**Resposta: B**
**Explicação:** Criar usuários IAM individuais com permissões específicas é uma prática recomendada, evitando uso da conta root para tarefas diárias.

---

### Questão 16
O AWS CloudTrail é importante para:

A) Monitorar custos
B) Auditoria e rastreabilidade de chamadas de API
C) Criptografar dados
D) Gerenciar backups

**Resposta: B**
**Explicação:** O CloudTrail fornece histórico de chamadas de API, essencial para auditoria, compliance e investigação de incidentes de segurança.

---

### Questão 17
Qual serviço da AWS permite detectar dados sensíveis em repositórios S3?

A) AWS GuardDuty
B) Amazon Macie
C) AWS Config
D) AWS WAF

**Resposta: B**
**Explicação:** O Macie usa machine learning para detectar dados sensíveis (PII, dados financeiros) no S3, ajudando a proteger informações confidenciais.

---

### Questão 18
Um "IAM role" é diferente de um "usuário do IAM" porque:

A) Roles são para pessoas; users são para serviços
B) Roles são para entidades da AWS (EC2, Lambda); users são para pessoas
C) São a mesma coisa
D) Roles são mais seguros

**Resposta: B**
**Explicação:** IAM roles são usados por entidades da AWS (EC2, Lambda) para acessar outros serviços. usuários do IAM são para pessoas que interagem com a AWS.

---

### Questão 19
Qual das alternativas apresenta um "encryption key type" no AWS KMS?

A) Customer managed key
B) AWS managed key
C) AWS owned key
D) Todos acima

**Resposta: D**
**Explicação:** O KMS oferece três tipos de chaves: customer managed (cliente gerencia), AWS managed (AWS gerencia) e AWS owned (propriedade da AWS).

---

### Questão 20
O AWS Shield Advanced é diferenciado do Standard porque:

A) Shield Advanced é gratuito
B) Shield Advanced oferece proteção avançada, suporte 24/7 e proteção contra ataques em camada 7
C) Shield Standard é mais completo
D) Não existe diferença

**Resposta: B**
**Explicação:** O Shield Advanced fornece proteção avançada contra DDoS, incluindo camada 7, suporte 24/7 e reembolso de custos de escala.

---

### Questão 21
Qual é a função do AWS WAF?

A) Gerenciar usuários
B) Proteger aplicações web contra exploits comuns (SQL injection, XSS)
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicação:** O WAF é um firewall de aplicação web que protege contra ameaças comuns como injeção SQL e Cross-Site Scripting.

---

### Questão 22
Qual das alternativas apresenta um "network security" feature da AWS?

A) Security Groups
B) Network ACLs
C) VPC Flow Logs
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos recursos de segurança de rede: security groups (stateful), NACLs (stateless) e VPC Flow Logs (monitoramento).

---

### Questão 23
O AWS GuardDuty monitora:

A) Custos da conta
B) Atividades suspeitas e potenciais ameaças de segurança
C) Configurações de rede
D) Performance de aplicações

**Resposta: B**
**Explicação:** O GuardDuty monitora continuamente a conta AWS em busca de atividades suspeitas, usando machine learning e inteligência de ameaças.

---

### Questão 24
Qual das alternativas apresenta um "compliance requirement" que a AWS ajuda a atender?

A) HIPAA (Health Insurance Portability and Accountability Act)
B) PCI DSS (Payment Card Industry Data Security Standard)
C) GDPR (General Data Protection Regulation)
D) Todos acima

**Resposta: D**
**Explicação:** A AWS fornece ferramentas, certificações e documentação para ajudar clientes a atender múltiplos requisitos de compliance.

---

### Questão 25
Qual é a diferença entre "security IN the cloud" e "security OF the cloud"?

A) São a mesma coisa
B) IN the cloud é responsabilidade do cliente; OF the cloud é responsabilidade da AWS
C) IN the cloud é para hardware; OF the cloud é para software
D) Não existe diferença

**Resposta: B**
**Explicação:** No modelo de responsabilidade compartilhada, segurança DA nuvem (OF) é responsabilidade da AWS, enquanto segurança NA nuvem (IN) é responsabilidade do cliente.

---

### Questão 26
Qual das alternativas apresenta um "security best practice" para dados em repouso?

A) Usar apenas senhas fortes
B) Criptografar dados usando AWS KMS
C) Desabilitar criptografia
D) Usar apenas firewalls

**Resposta: B**
**Explicação:** Criptografar dados em repouso com KMS protege dados mesmo se o armazenamento for comprometido.

---

### Questão 27
O AWS Artifact é usado para:

A) Criar artefatos de deploy
B) Acessar relatórios de compliance e certificações da AWS
C) Armazenar dados
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O AWS Artifact fornece acesso a relatórios de compliance (SOC, ISO, PCI) e certificações da AWS, essenciais para auditorias.

---

## DOMÍNIO 3: Cloud Technology and Services (34%)

### Questão 28
Qual é o serviço de armazenamento de "cold storage" da AWS?

A) Amazon S3 Standard
B) Amazon S3 Glacier
C) Amazon EBS
D) Amazon EFS

**Resposta: B**
**Explicação:** O S3 Glacier é ideal para armazenamento de longo prazo e arquivamento, com custo baixo mas latência maior para recuperação.

---

### Questão 29
O Amazon EC2 permite escolher entre quais modelos de pagamento?

A) Apenas on-demand
B) On-demand, Reserved, Spot e Dedicated
C) Apenas Reserved
D) Apenas Spot

**Resposta: B**
**Explicação:** O EC2 oferece múltiplos modelos: On-Demand (pague por hora), Reserved (compromisso), Spot (leilão) e Dedicated (hardware dedicado).

---

### Questão 30
Qual das alternativas apresenta um serviço de "analytics" na AWS?

A) Amazon Athena
B) AWS Glue
C) Amazon EMR
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos serviços de analytics: Athena (consultas SQL), Glue (ETL), EMR (Hadoop/Spark) e outros.

---

### Questão 31
O Amazon S3 suporta quais classes de armazenamento?

A) Apenas S3 Standard
B) Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier e Glacier Deep Archive
C) Apenas Glacier
D) Apenas Standard e Glacier

**Resposta: B**
**Explicação:** O S3 oferece múltiplas classes de armazenamento para otimizar custos conforme padrão de acesso dos dados.

---

### Questão 32
Qual serviço da AWS é usado para criar "data pipelines"?

A) AWS Glue
B) AWS Step Functions
C) AWS Data Pipeline
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece várias opções: Glue (ETL), Step Functions (orquestração) e Data Pipeline (automação de fluxo de dados).

---

### Questão 33
O Amazon ECS permite:

A) Apenas executar contêineres Docker
B) Orquestrar contêineres com integração nativa com outros serviços da AWS
C) Apenas gerenciar bancos de dados
D) Apenas armazenar arquivos

**Resposta: B**
**Explicação:** O ECS é um orquestrador de contêineres nativo da AWS, oferecendo integração profunda com IAM, ALB, CloudWatch e outros serviços.

---

### Questão 34
Qual serviço da AWS permite criar "functions as a service"?

A) Amazon EC2
B) AWS Lambda
C) Amazon ECS
D) Amazon Lightsail

**Resposta: B**
**Explicação:** O Lambda é o serviço FaaS (Functions as a Service) da AWS, permitindo executar código sem gerenciar servidores.

---

### Questão 35
O Amazon ElastiCache suporta quais protocolos de cache?

A) Apenas Redis
B) Redis e Memcached
C) Apenas Memcached
D) Apenas MongoDB

**Resposta: B**
**Explicação:** O ElastiCache suporta Redis (mais funcionalidades) e Memcached (mais simples e leve), ambos para cache em memória.

---

### Questão 36
Qual das alternativas apresenta um serviço de "monitoramento" e "observabilidade"?

A) AWS CloudWatch
B) AWS X-Ray
C) AWS CloudTrail
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece ferramentas complementares: CloudWatch (métricas/logs), X-Ray (tracing) e CloudTrail (auditoria de API).

---

### Questão 37
O Amazon SQS é um serviço de:

A) Armazenamento
B) Fila de mensagens
C) Banco de dados
D) CDN

**Resposta: B**
**Explicação:** O SQS fornece filas de mensagens que desacoplam componentes de aplicações, garantindo que mensagens não sejam perdidas.

---

### Questão 38
Qual serviço da AWS é usado para "machine learning" sem escrever código?

A) Amazon SageMaker Canvas
B) Amazon EC2
C) Amazon S3
D) AWS Lambda

**Resposta: A**
**Explicação:** O SageMaker Canvas permite criar modelos de machine learning usando interface visual, sem necessidade de escrever código.

---

### Questão 39
O AWS CloudFormation é "declarativo" porque:

A) Permite usar código imperativo
B) Define o estado desejado da infraestrutura e a AWS cria os recursos
C) Não suporta templates
D) É baseado em XML

**Resposta: B**
**Explicação:** O CloudFormation é declarativo: você define o estado final desejado em um template e a AWS provisiona e configura os recursos automaticamente.

---

### Questão 40
Qual das alternativas apresenta um serviço de "Integration"?

A) Amazon SQS
B) Amazon SNS
C) AWS Step Functions
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos serviços de integração: SQS (filas), SNS (notificações) e Step Functions (orquestração).

---

### Questão 41
O que o recurso Global Tables do Amazon DynamoDB permite fazer?

A) Apenas tabelas locais
B) Manter réplicas em várias regiões para aumentar a disponibilidade global
C) Apenas uma região
D) Apenas dados de leitura

**Resposta: B**
**Explicação:** O Global Tables replica os dados em várias regiões da AWS. As aplicações podem ler e gravar dados em uma região próxima aos usuários, o que reduz a latência e aumenta a disponibilidade.

---

### Questão 42
Qual serviço da AWS permite criar "REST APIs"?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon S3

**Resposta: A**
**Explicação:** O API Gateway permite criar, publicar e gerenciar APIs RESTful e HTTP de forma totalmente gerenciada.

---

### Questão 43
O AWS Kinesis Data Firehose é usado para:

A) Consultar dados
B) Carregar dados de streaming em destinos como S3, Redshift e Elasticsearch
C) Armazenar dados
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O Firehose captura e carrega automaticamente dados de streaming em destinos de armazenamento ou análise na AWS.

---

### Questão 44
Qual das alternativas apresenta um serviço de "security analytics"?

A) Amazon GuardDuty
B) AWS Security Hub
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece ecossistema de segurança: GuardDuty (detecção), Security Hub (consolidação) e Detective (investigação).

---

### Questão 45
O AWS App Runner é usado para:

A) Criar aplicações web containerizadas sem gerenciar infraestrutura
B) Gerenciar bancos de dados
C) Armazenar arquivos
D) Monitorar custos

**Resposta: A**
**Explicação:** O App Runner é um serviço serverless que implanta automaticamente aplicações web e APIs a partir de código-fonte ou imagem de contêiner.

---

### Questão 46
Qual serviço da AWS permite criar "APIs HTTP" com autenticação?

A) Amazon API Gateway + AWS Lambda
B) Amazon S3
C) Amazon EC2
D) Amazon RDS

**Resposta: A**
**Explicação:** A combinação de API Gateway e Lambda permite criar APIs HTTP serverless com autenticação via IAM, Cognito ou API keys.

---

### Questão 47
O AWS Lambda "Layers" permitem:

A) Criar múltiplos servidores
B) Compartilhar bibliotecas e dependências entre funções
C) Gerenciar bancos de dados
D) Monitorar custos

**Resposta: B**
**Explicação:** Layers permitem empacotar código e dependências comuns, evitando duplicação e reduzindo tamanho dos pacotes de funções Lambda.

---

### Questão 48
Qual das alternativas apresenta um serviço de "developer tools"?

A) AWS CodeCommit
B) AWS CodeBuild
C) AWS CodeDeploy
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece suíte completa de ferramentas para desenvolvedores: CodeCommit (repositório), CodeBuild (build), CodeDeploy (deploy) e CodePipeline (CI/CD).

---

### Questão 49
O Amazon EventBridge permite:

A) Apenas eventos de cron
B) Criar regras baseadas em eventos para conectar serviços da AWS e aplicativos
C) Apenas monitorar custos
D) Apenas gerenciar usuários

**Resposta: B**
**Explicação:** O EventBridge permite criar regras baseadas em eventos de aplicações da AWS, serviços SaaS e aplicações customizadas, automatizando fluxos de trabalho.

---

### Questão 50
Qual serviço da AWS é usado para "chatops" e notificações operacionais?

A) Amazon SNS + AWS Chatbot
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicação:** O AWS Chatbot integra SNS com Slack e Chime para notificações operacionais e chatops, facilitando colaboração em tempo real.

---

## DOMÍNIO 4: Billing, Pricing, and Support (12%)

### Questão 51
O "AWS Free Tier" inclui quais categorias?

A) Always Free, 12 Months Free e Trials
B) Apenas Always Free
C) Apenas Trials
D) Todos os serviços são gratuitos

**Resposta: A**
**Explicação:** O Free Tier inclui Always Free (sempre gratuito), 12 Months Free (12 meses após criação da conta) e Trials (períodos de teste).

---

### Questão 52
Qual das alternativas apresenta um benefício do "Savings Plans"?

A) Flexibilidade de instância, região e OS
B) Desconto em troca de compromisso de uso por 1 ou 3 anos
C) Todos os serviços da AWS
D) Todos acima

**Resposta: D**
**Explicação:** Savings Plans oferecem flexibilidade, desconto significativo e funcionam para EC2, Fargate e Lambda, com compromisso de 1 ou 3 anos.

---

### Questão 53
O AWS Budgets permite criar alertas baseados em:

A) Apenas custo
B) Custo, uso e utilização de instâncias Reserved
C) Apenas uso
D) Apenas tag

**Resposta: B**
**Explicação:** Budgets permite criar alertas baseados em custo total, uso de serviços e utilização de instâncias Reserved ou Savings Plans.

---

### Questão 54
Qual plano de suporte da AWS fornece "Concierge Support Service"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Básico

**Resposta: C**
**Explicação:** O Enterprise Support inclui Concierge Support Service, suporte especializado para serviços de faturamento e conta.

---

### Questão 55
O "AWS Pricing Calculator" permite:

A) Comprar serviços
B) Estimar custos antes de criar recursos na AWS
C) Gerenciar usuários
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Pricing Calculator fornece estimativas de custo antes de iniciar recursos, ajudando no planejamento financeiro.

---

### Questão 56
Qual é o custo do AWS Enterprise Support?

A) $29/mês
B) $15,000/mês (ou baseado em uso)
C) Gratuito
D) $100/mês

**Resposta: B**
**Explicação:** O Enterprise Support tem custo baseado em uso da conta, com valor mínimo mensal, e inclui TAM dedicado e suporte 24/7.

---

### Questão 57
O AWS Marketplace permite:

A) Vender hardware
B) Comprar software de terceiros já configurado para rodar na AWS
C) Criar backups
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O Marketplace é um catálogo digital com soluções de software de terceiros, facilitando busca, compra e implantação.

---

### Questão 58
Qual das alternativas apresenta um "pricing model" para Amazon EC2?

A) On-Demand
B) Reserved (1 ano ou 3 anos)
C) Spot (leilão)
D) Todos acima

**Resposta: D**
**Explicação:** O EC2 oferece quatro modelos de precificação, cada um com vantagens diferentes para diferentes casos de uso.

---

### Questão 59
O "AWS Cost and Usage Report" é exportado para:

A) Apenas e-mail
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: B**
**Explicação:** O Cost and Usage Report é exportado automaticamente para S3, onde pode ser analisado com Athena, QuickSight ou outras ferramentas.

---

### Questão 60
Qual das alternativas apresenta um benefício do "consolidated billing"?

A) Desconto por volume
B) Conta única para faturamento
C) Compartilhamento de Savings Plans entre contas
D) Todos acima

**Resposta: D**
**Explicação:** O consolidated billing oferece desconto por volume, faturamento centralizado e permite compartilhar benefícios de preços entre contas.

---

### Questão 61
O AWS Cost Explorer permite:

A) Criar alertas
B) Visualizar, analisar e gerenciar custos e uso ao longo do tempo
C) Gerenciar usuários
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Cost Explorer fornece gráficos, filtros e análises detalhadas de custos e uso, ajudando a identificar tendências e oportunidades de otimização.

---

### Questão 62
Qual nível de suporte da AWS fornece "Third-Party Software Support"?

A) Suporte Básico
B) Suporte Developer
C) Suporte Business
D) Suporte Enterprise

**Resposta: D**
**Explicação:** O Enterprise Support inclui suporte para software de terceiros que roda na AWS, ajudando a resolver problemas integrados.

---

### Questão 63
O AWS Compute Optimizer analisa:

A) Apenas custos
B) Analisa métricas de uso e recomenda configurações de instâncias
C) Apenas segurança
D) Apenas configurações de rede

**Resposta: B**
**Explicação:** O Compute Optimizer usa machine learning para analisar padrões de uso e recomendar o tipo e tamanho ideal de instâncias.

---

### Questão 64
Qual das alternativas apresenta um "tag" útil para governança?

A) Ambiente: produção
B) Dono: time-backend
C) Crítico: sim
D) Todos acima

**Resposta: D**
**Explicação:** Tags como Ambiente, Dono e Crítico ajudam a implementar governança, controlar acessos e gerenciar custos por categoria.

---

### Questão 65
O AWS Budgets pode enviar notificações via:

A) Apenas e-mail
B) E-mail e Amazon SNS
C) Apenas SNS
D) Apenas Slack

**Resposta: B**
**Explicação:** Budgets permite configurar notificações por e-mail e/ou SNS (que pode integrar com Slack, Lambda e outros).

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

**Pontuação para aprovação: 70% (46 acertos de 65 questões)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
