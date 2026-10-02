# AWS Certified Cloud Practitioner - Simulado 05 (CLF-C02)
## Total: 65 Questoes | Tempo Recomendado: 90 minutos

---

## DOMINIO 1: Cloud Concepts (24%)

### Questao 01
Qual e a diferenca entre "agilidade" e "elasticidade" na nuvem?

A) Sao a mesma coisa
B) Agilidade e velocidade para provisionar recursos; elasticidade e ajuste automatico de capacidade
C) Agilidade e para custos; elasticidade e para seguranca
D) Elasticidade e mais rapida que agilidade

**Resposta: B**
**Explicacao:** Agilidade refere-se a velocidade de provisionamento e lancamento de recursos. Elasticidade e a capacidade de ajustar automaticamente a capacidade conforme demanda.

---

### Questao 02
A "nuvem privada" e caracterizada por:

A) Ser operada por um provedor terceiro
B) Ser operada para uso exclusivo de uma unica organizacao
C) Ser sempre gratuita
D) Nao exigir manutencao

**Resposta: B**
**Explicacao:** Na nuvem privada, a infraestrutura e dedicada a uma unica organizacao, podendo ser hospedada localmente ou por um provedor terceiro.

---

### Questao 03
Qual dos seguintes e um "cloud computing deployment model"?

A) Nuvem publica
B) Nuvem privada
C) Nuvem hibrida
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS reconhece tres modelos de deploy: publica (compartilhada), privada (dedicada) e hibrida (combinacao).

---

### Questao 04
O "pay-per-use" na AWS permite:

A) Pagar por recursos que nao sao utilizados
B) Pagar apenas pelos recursos efetivamente consumidos
C) Pagar uma taxa fixa mensal sempre
D) Nao ter custos

**Resposta: B**
**Explicacao:** O modelo pay-per-use cobra apenas pelo que e efetivamente consumido, eliminando desperdicio e otimizando custos.

---

### Questao 05
Qual dos seguintes e um "beneficio economico" da nuvem?

A) Investimento antecipado em hardware
B) Ausencia de CapEx e foco em OpEx variavel
C) Custo fixo mensal sempre
D) Todos os servicos sao baratos

**Resposta: B**
**Explicacao:** A nuvem converte CapEx (investimento antecipado) em OpEx (gastos operacionais variaveis), liberando capital para inovacao.

---

### Questao 06
Qual pilar do Well-Architected Framework foca em "reduzir impacto ambiental"?

A) Seguranca
B) Sustentabilidade
C) Eficiencia de Desempenho
D) Otimizacao de Custos

**Resposta: B**
**Explicacao:** Sustentabilidade e o pilar mais recente, focado em minimizar o impacto ambiental dos workloads na nuvem.

---

### Questao 07
Qual dos seguintes e um "design principle" da AWS?

A) Projetar para falhas
B) Implementar automatizacao
C) Otimizar para custo
D) Todos acima

**Resposta: D**
**Explicacao:** Os principios de design incluem projetar para falhas, automatizar tarefas e otimizar custos, entre outros.

---

### Questao 08
O conceito de "serverless" na AWS significa:

A) Ainda existem servidores, mas sao gerenciados pela AWS
B) Nao existem servidores de forma alguma
C) E necessario gerenciar servidores
D) Apenas para aplicacoes web

**Resposta: A**
**Explicacao:** Serverless nao significa ausencia de servidores, mas sim que a AWS gerencia a infraestrutura, permitindo focar no codigo.

---

### Questao 09
Qual dos seguintes e um "cloud migration strategy" do AWS?

A) Re-hosting (lift and shift)
B) Re-platforming
C) Re-architecting
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS define multiplas estrategias de migracao: re-hosting, re-platforming, re-architecting, repurchasing e retiring.

---

### Questao 10
Qual e o "Global Infrastructure" da AWS composto por?

A) Apenas data centers nos EUA
B) Multiplas Regioes e Zonas de Disponibilidade globalmente distribuidas
C) Apenas continentes
D) Apenas paises

**Resposta: B**
**Explicacao:** A infraestrutura global inclui multiplas regioes geograficas, cada uma com multiplas AZs isoladas, e edge locations para CDN.

---

### Questao 11
Qual dos seguintes e um "beneficio" da computacao em nuvem?

A) Maior velocidade de inovacao
B) Flexibilidade e escalabilidade
C) Seguranca e compliance
D) Todos acima

**Resposta: D**
**Explicacao:** A nuvem oferece multiplos beneficios: velocidade, flexibilidade, seguranca, compliance, economia e alcance global.

---

### Questao 12
O conceito de "horizontal scaling" (scaling out) na AWS se refere a:

A) Aumentar o tamanho de uma instancia
B) Adicionar mais instancias para compartilhar carga
C) Diminuir instancias
D) Mover para outra regiao

**Resposta: B**
**Explicacao:** Scaling out adiciona mais instancias para distribuir a carga. Scaling up aumenta o tamanho de uma instancia existente.

---

## DOMINIO 2: Security and Compliance (30%)

### Questao 13
Qual e a responsabilidade do CLIENTE no modelo de responsabilidade compartilhada?

A) Manter data centers
B) Gerenciar seguranca dos dados e configuracoes na nuvem
C) Manter hardware de rede
D) Proteger infraestrutura fisica

**Resposta: B**
**Explicacao:** O cliente e responsavel pela seguranca DOS seus dados, configuracoes de rede, sistema operacional e aplicacoes na nuvem.

---

### Questao 14
Qual dos seguintes e um "IAM policy" element?

A) Effect (Allow/Deny)
B) Action
C) Resource
D) Todos acima

**Resposta: D**
**Explicacao:** Uma policy IAM inclui Effect (permitir/negar), Action (acoes permitidas) e Resource (recursos afetados).

---

### Questao 15
O AWS Secrets Manager e ideal para:

A) Armazenar dados de usuario
B) Rotacionar automaticamente credenciais de banco de dados
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicacao:** O Secrets Manager rotaciona automaticamente segredos como senhas de RDS, reduzindo riscos de credenciais expostas.

---

### Questao 16
Qual servico da AWS fornece "insights" sobre atividades de seguranca?

A) AWS Security Hub
B) Amazon GuardDuty
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece ecossistema de seguranca: Security Hub (consolidacao), GuardDuty (deteccao) e Detective (investigacao).

---

### Questao 17
O AWS Certificate Manager e gratuito porque:

A) E um servico basico
B) Fornece certificados SSL/TLS sem custo adicional
C) E pago por outros servicos
D) Nao existe

**Resposta: B**
**Explicacao:** O ACM fornece certificados SSL/TLS publicos gratuitamente, integrando-se com ELB, CloudFront e API Gateway.

---

### Questao 18
Qual dos seguintes e um "compliance control"?

A) Criptografia de dados
B) Controle de acesso baseado em funcao
C) Auditoria de logs
D) Todos acima

**Resposta: D**
**Explicacao:** Controles de compliance incluem criptografia, controle de acesso, auditoria de logs e monitoramento continuo.

---

### Questao 19
O AWS GuardDuty pode detectar:

A) Contas comprometidas
B) Movimentacao incomum de dados
C) Acesso a partir de enderecos IP maliciosos
D) Todos acima

**Resposta: D**
**Explicacao:** O GuardDuty detecta multiplos tipos de ameacas: contas comprometidas, movimentacao suspeita, IPs maliciosos e mais.

---

### Questao 20
Qual e a funcao do "AWS Shield Standard"?

A) Protecao contra todas as ameacas
B) Protecao basica e automatica contra ataques DDoS mais comuns
C) Protecao apenas para aplicacoes web
D) Protecao contra malware

**Resposta: B**
**Explicacao:** O Shield Standard e gratuito e fornece protecao automatica contra ataques DDoS nas camadas 3 e 4.

---

### Questao 21
Qual dos seguintes e um "security group rule"?

A) Inbound rules (trafego de entrada)
B) Outbound rules (trafego de saida)
C) Ambos A e B
D) Nenhum dos anteriores

**Resposta: C**
**Explicacao:** Security groups definem regras para trafego de entrada (inbound) e saida (outbound), controlando o acesso a instancias EC2.

---

### Questao 22
O AWS KMS permite criar:

A) Chaves de criptografia gerenciadas pelo cliente
B) Chaves gerenciadas pela AWS
C) Chaves de acesso para IAM
D) Apenas A e B

**Resposta: D**
**Explicacao:** O KMS permite criar chaves customer-managed e fornece AWS-managed keys, ambas integradas com servicos da AWS.

---

### Questao 23
Qual dos seguintes e um "network isolation" feature?

A) Amazon VPC
B) Subnets
C) Security Groups
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece isolamento de rede em multiplos niveis: VPC (rede virtual), subnets (segmentacao) e security groups (controle de acesso).

---

### Questao 24
O AWS Macie pode detectar:

A) Dados de cartao de credito no S3
B) Dados pessoais identificaveis (PII)
C) Dados financeiros sensiveis
D) Todos acima

**Resposta: D**
**Explicacao:** O Macie usa machine learning para detectar dados sensiveis como PCI, PII e dados financeiros em buckets S3.

---

### Questao 25
Qual e a diferenca entre "authentication" e "authorization"?

A) Sao a mesma coisa
B) Authentication identifica quem voce e; authorization define o que voce pode fazer
C) Authentication e para hardware; authorization e para software
D) Nao existe diferenca

**Resposta: B**
**Explicacao:** Authentication verifica identidade (quem voce e). Authorization determina permissoes (o que voce pode fazer).

---

### Questao 26
Qual dos seguintes e um "IAM best practice"?

A) Ativar MFA
B) Usar roles em vez de chaves de acesso long-term
C) Revisar permissoes regularmente
D) Todos acima

**Resposta: D**
**Explicacao:** Best practices IAM incluem MFA, uso de roles e revisao regular de permissoes para manter seguranca.

---

### Questao 27
O AWS Config e diferente do CloudTrail porque:

A) Config monitora configuracoes; CloudTrail monitora chamadas de API
B) Config e gratuito; CloudTrail e pago
C) Sao o mesmo servico
D) Config e para seguranca; CloudTrail e para custos

**Resposta: A**
**Explicacao:** Config registra configuracoes de recursos e avaliacao de conformidade. CloudTrail registra chamadas de API para auditoria.

---

## DOMINIO 3: Cloud Technology and Services (34%)

### Questao 28
Qual e o servico de "streaming data" da AWS?

A) Amazon Kinesis
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicacao:** O Kinesis permite coletar, processar e analisar dados de streaming em tempo real, como logs, eventos e metricas.

---

### Questao 29
O Amazon S3 "lifecycle policies" permitem:

A) Gerenciar usuarios
B) Mover automaticamente dados entre classes de armazenamento
C) Criptografar dados
D) Monitorar custos

**Resposta: B**
**Explicacao:** Lifecycle policies movem automaticamente dados entre classes de armazenamento (ex: S3 Standard para Glacier) com base em regras de idade.

---

### Questao 30
Qual dos seguintes e um servico de "database" na AWS?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Aurora
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos servicos de banco de dados: RDS (relacional), DynamoDB (NoSQL) e Aurora (relacional gerenciado).

---

### Questao 31
O AWS Fargate e diferenciado do ECS porque:

A) Fargate gerencia infraestrutura de containers; ECS nao
B) ECS e para containers; Fargate e para VMs
C) Sao a mesma coisa
D) Fargate e mais caro

**Resposta: A**
**Explicacao:** O Fargate é um mecanismo de compute serverless para containers que elimina a necessidade de provisionar e gerenciar instancias EC2.

---

### Questao 32
Qual servico da AWS permite criar "data warehouse" na nuvem?

A) Amazon Aurora
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicacao:** O Redshift e otimizado para analise de dados e consultas complexas em grandes volumes, sendo o data warehouse da AWS.

---

### Questao 33
O Amazon ElastiCache e ideal para:

A) Armazenamento de longo prazo
B) Reducao de latencia via cache em memoria
C) Backup de dados
D) Execucao de aplicacoes

**Resposta: B**
**Explicacao:** O ElastiCache armazena dados em memoria (Redis/Memcached), reduzindo latencia ao evitar consultas repetidas ao banco de dados.

---

### Questao 34
Qual dos seguintes e um servico de "monitoramento"?

A) Amazon CloudWatch
B) AWS X-Ray
C) AWS CloudTrail
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece ferramentas complementares de monitoramento: CloudWatch (metricas), X-Ray (tracing) e CloudTrail (auditoria).

---

### Questao 35
O AWS Glue e usado para:

A) Computacao
B) ETL (Extract, Transform, Load) gerenciado
C) Armazenamento
D) Rede

**Resposta: B**
**Explicacao:** O Glue facilita preparacao de dados para analise, integrando-se com S3, RDS e outras fontes de dados.

---

### Questao 36
Qual servico da AWS permite criar "websockets"?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon S3

**Resposta: A**
**Explicacao:** O API Gateway suporta APIs WebSocket, permitindo comunicacao bidirecional em tempo real entre clientes e servidores.

---

### Questao 37
O Amazon EventBridge integra com:

A) Apenas servicos da AWS
B) Servicos da AWS e aplicacoes SaaS
C) Apenas bancos de dados
D) Apenas armazenamento

**Resposta: B**
**Explicacao:** O EventBridge integra com servicos da AWS e parceiros SaaS, permitindo automatizar fluxos de trabalho baseados em eventos.

---

### Questao 38
Qual dos seguintes e um servico de "security analytics"?

A) Amazon GuardDuty
B) AWS Security Hub
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece suite de seguranca: GuardDuty (deteccao), Security Hub (consolidacao) e Detective (investigacao).

---

### Questao 39
O AWS Step Functions permite:

A) Apenas processamento sequencial
B) Orquestrar workflows complexos com passos paralelos e condicionais
C) Apenas processamento de imagens
D) Apenas gerenciar filas

**Resposta: B**
**Explicacao:** Step Functions orquestra workflows complexos com logica condicional, paralelismo e tratamento de erros visualmente.

---

### Questao 40
Qual servico da AWS e usado para "data lake" gerenciado?

A) AWS Lake Formation
B) Amazon S3
C) Amazon Athena
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece solucao completa para data lakes: S3 (armazenamento), Lake Formation (configuracao), Athena (consultas).

---

### Questao 41
O Amazon SageMaker permite:

A) Apenas treinar modelos
B) Construir, treinar e implantar modelos de machine learning
C) Apenas analisar dados
D) Apenas armazenar modelos

**Resposta: B**
**Explicacao:** O SageMaker e uma plataforma completa para ML, incluindo ferramentas para construir, treinar, ajustar e implantar modelos.

---

### Questao 42
Qual dos seguintes e um servico de "edge computing"?

A) AWS Outposts
B) AWS Wavelength
C) AWS Snow Family
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece opcoes de edge: Outposts (infraestrutura local), Wavelength (5G) e Snow (dispositivos fisicos).

---

### Questao 43
O AWS CodePipeline e usado para:

A) Armazenar codigo-fonte
B) Automatizar pipelines de CI/CD
C) Monitorar custos
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O CodePipeline automatiza fluxos de trabalho de build, teste e deploy, integrando-se com CodeCommit, CodeBuild e CodeDeploy.

---

### Questao 44
Qual servico da AWS permite criar "chatbots"?

A) Amazon Lex
B) AWS Chatbot
C) Amazon Connect
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece Lex (NLU), Chatbot (integracao com Slack/Chime) e Connect (call center) para solucoes de conversa.

---

### Questao 45
O Amazon Connect e um servico de:

A) Call center na nuvem
B) Armazenamento de objetos
C) Banco de dados
D) CDN

**Resposta: A**
**Explicacao:** O Connect e um servico de call center na nuvem que permite criar experiencia de atendimento ao cliente personalizada.

---

### Questao 46
Qual dos seguintes e um servico de "end user computing"?

A) Amazon WorkSpaces
B) Amazon AppStream 2.0
C) Amazon WorkSpaces Web
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece solucoes de desktop virtual (WorkSpaces), streaming de aplicacoes (AppStream) e navegador gerenciado (WorkSpaces Web).

---

### Questao 47
O AWS Transfer Family permite:

A) Gerenciar transferencias de arquivo via SFTP, FTP e FTPS
B) Transferir dados para o S3
C) Gerenciar usuarios
D) Monitorar custos

**Resposta: A**
**Explicacao:** O Transfer Family fornece transferencia de arquivo gerenciada via protocolos SFTP, FTP e FTPS diretamente para S3.

---

### Questao 48
Qual servico da AWS e usado para "IoT analytics"?

A) AWS IoT Analytics
B) Amazon Kinesis
C) AWS Glue
D) Todos acima

**Resposta: A**
**Explicacao:** O IoT Analytics e um servico dedicado para analise de dados de dispositivos IoT, facilitando processamento e visualizacao.

---

### Questao 49
O Amazon Lookout for Vision e um servico de:

A) Visao computacional para detectar anomalias em imagens
B) Armazenamento de imagens
C) Processamento de video
D) Reconhecimento facial

**Resposta: A**
**Explicacao:** O Lookout for Vision usa machine learning para detectar anomalias e defeitos em imagens, util para controle de qualidade.

---

### Questao 50
Qual dos seguintes e um "analytics service" para dados nao estruturados?

A) Amazon Comprehend
B) Amazon Textract
C) Amazon Transcribe
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece: Comprehend (NLP), Textract (extracao de texto de documentos) e Transcribe (conversao de audio em texto).

---

## DOMINIO 4: Billing, Pricing, and Support (12%)

### Questao 51
Qual e o modelo de cobranca do Amazon S3?

A) Pago por hora
B) Pago por dados armazenados, transferidos e requisicoes
C) Pago por conexao
D) Gratuito

**Resposta: B**
**Explicacao:** O S3 cobra por armazenamento, transferencia de dados (egress), requisicoes (GET, PUT) e recursos adicionais como versionamento.

---

### Questao 52
O "AWS Cost Explorer" permite criar:

A) Alertas de custo
B) Relatorios customizados com graficos e analises
C) Usuarios IAM
D) Configuracoes de rede

**Resposta: B**
**Explicacao:** O Cost Explorer permite criar relatorios customizados com graficos, filtros e analises detalhadas de custos e uso.

---

### Questao 53
Qual nivel de suporte da AWS fornece "24/7 access to Cloud Support Associates"?

A) Suporte Basico
B) Suporte Developer
C) Suporte Business
D) Todos acima

**Resposta: C**
**Explicacao:** O Business Support oferece suporte 24/7 via telefone, chat e e-mail, com tempo de resposta de ate 1 hora para problemas criticos.

---

### Questao 54
O "AWS Budgets" permite criar alertas baseados em:

A) Custo total
B) Uso de servicos especificos
C) Utilizacao de Savings Plans/Reserved Instances
D) Todos acima

**Resposta: D**
**Explicacao:** Budgets permite criar alertas para custo, uso de servicos e utilizacao de instancias comprometidas (RI/Savings Plans).

---

### Questao 55
Qual dos seguintes e um "beneficio do consolidated billing"?

A) Faturamento centralizado
B) Desconto por volume
C) Compartilhamento de beneficios entre contas
D) Todos acima

**Resposta: D**
**Explicacao:** O consolidated billing oferece faturamento centralizado, desconto por volume e compartilhamento de Savings Plans entre contas.

---

### Questao 56
O "AWS Compute Optimizer" e gratuito porque:

A) E um servico basico
B) Fornece recomendacoes sem custo adicional
C) E pago por outros servicos
D) Nao existe

**Resposta: B**
**Explicacao:** O Compute Optimizer fornece recomendacoes de otimizacao gratuitamente, ajuda a reduzir custos identificando configuracoes ideais.

---

### Questao 57
Qual plano de suporte da AWS fornece "Infrastructure Event Management"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Basico

**Resposta: C**
**Explicacao:** O Enterprise Support inclui Infrastructure Event Management para suporte proativo em eventos de infraestrutura como migracoes.

---

### Questao 58
O AWS Marketplace permite:

A) Vender software
B) Comprar e implantar solucoes de terceiros
C) Gerenciar licencas
D) Todos acima

**Resposta: D**
**Explicacao:** O Marketplace e um catalogo digital para comprar, vender e gerenciar software de terceiros na AWS.

---

### Questao 59
Qual dos seguintes e um "pricing model" da AWS?

A) Pay-as-you-go
B) Savings Plans
C) Spot Instances
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos modelos de precificacao para diferentes necessidades e casos de uso.

---

### Questao 60
O "AWS Cost Anomaly Detection" envia alertas quando:

A) Um servico e criado
B) Desvios significativos sao detectados nos padroes de custo
C) Um usuario e criado
D) Um backup e concluido

**Resposta: B**
**Explicacao:** O Cost Anomaly Detection usa machine learning para identificar desvios nos padroes de custo e enviar alertas automaticamente.

---

### Questao 61
Qual e o principal beneficio do "AWS Organizations"?

A) Gerenciar multiplas contas de forma centralizada
B) Aplicar politicas de seguranca e custo
C) Consolidar faturamento
D) Todos acima

**Resposta: D**
**Explicacao:** O Organizations permite gerenciar multiplas contas, aplicar SCPs e consolidar faturamento de forma centralizada.

---

### Questao 62
O "AWS Service Catalog" e usado para:

A) Criar servicos
B) Fornecer catalogo de solucoes aprovadas para usuarios
C) Monitorar custos
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O Service Catalog permite criar catalogos de produtos aprovados, padronizando implantacoes e mantendo governanca.

---

### Questao 63
Qual dos seguintes e um "tag" util para compliance?

A) Regulamentacao: GDPR
B) Dados: sensiveis
C) Retencao: 7-anos
D) Todos acima

**Resposta: D**
**Explicacao:** Tags como Regulamentacao, Dados e Retencao ajudam a identificar e gerenciar recursos para fins de compliance.

---

### Questao 64
O "AWS Pricing API" e util para:

A) Consultar precos programaticamente
B) Integrar calculos de custo em ferramentas proprias
C) Automatizar decisoes de compra
D) Todos acima

**Resposta: D**
**Explicacao:** O Pricing API fornece acesso programatico a precos, util para integrar em ferramentas de orcamento e decisoes de compra.

---

### Questao 65
Qual dos seguintes e um "best practice" de gerenciamento de custos?

A) Usar tags para alocacao de custos
B) Definir orcamentos e alertas
C) Revisar regularmente uso e configuracoes
D) Todos acima

**Resposta: D**
**Explicacao:** Best practices incluem usar tags, definir orcamentos, revisar uso regularmente e utilizar ferramentas de otimizacao da AWS.

---

## Gabarito

| Questao | Resposta | Questao | Resposta | Questao | Resposta | Questao | Resposta |
|---------|----------|---------|----------|---------|----------|---------|----------|
| 01 | B | 18 | D | 35 | B | 52 | B |
| 02 | B | 19 | D | 36 | A | 53 | C |
| 03 | D | 20 | B | 37 | B | 54 | D |
| 04 | B | 21 | C | 38 | D | 55 | D |
| 05 | B | 22 | D | 39 | B | 56 | B |
| 06 | B | 23 | D | 40 | D | 57 | C |
| 07 | D | 24 | D | 41 | B | 58 | D |
| 08 | A | 25 | B | 42 | D | 59 | D |
| 09 | D | 26 | D | 43 | B | 60 | B |
| 10 | B | 27 | A | 44 | D | 61 | D |
| 11 | D | 28 | A | 45 | A | 62 | B |
| 12 | B | 29 | B | 46 | D | 63 | D |
| 13 | B | 30 | D | 47 | A | 64 | D |
| 14 | D | 31 | A | 48 | A | 65 | D |
| 15 | B | 32 | B | 49 | A | | |
| 16 | D | 33 | B | 50 | D | | |
| 17 | B | 34 | D | 51 | B | | |

---

**Pontuacao para aprovacao: 70% (46 acertos de 65 questoes)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
