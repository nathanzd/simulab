# AWS Certified Cloud Practitioner - Simulado 05 (CLF-C02)
## Total: 65 Questões | Tempo Recomendado: 90 minutos

---

## DOMÍNIO 1: Cloud Concepts (24%)

### Questão 01
Qual é a diferença entre "agilidade" e "elasticidade" na nuvem?

A) São a mesma coisa
B) Agilidade é a velocidade para provisionar recursos; elasticidade e ajuste automático de capacidade
C) Agilidade é para custos; elasticidade é para segurança
D) Elasticidade é mais rápida que agilidade

**Resposta: B**
**Explicação:** Agilidade refere-se à velocidade de provisionamento e lançamento de recursos. Elasticidade é a capacidade de ajustar automaticamente a capacidade conforme demanda.

---

### Questão 02
A "nuvem privada" é caracterizada por:

A) Ser operada por um provedor terceiro
B) Ser operada para uso exclusivo de uma única organização
C) Ser sempre gratuita
D) Não exigir manutenção

**Resposta: B**
**Explicação:** Na nuvem privada, a infraestrutura é dedicada a uma única organização, podendo ser hospedada localmente ou por um provedor terceiro.

---

### Questão 03
Qual das alternativas apresenta um "cloud computing deployment model"?

A) Nuvem pública
B) Nuvem privada
C) Nuvem híbrida
D) Todos acima

**Resposta: D**
**Explicação:** A AWS reconhece três modelos de deploy: pública (compartilhada), privada (dedicada) e híbrida (combinação).

---

### Questão 04
O "pay-per-use" na AWS permite:

A) Pagar por recursos que não são utilizados
B) Pagar apenas pelos recursos efetivamente consumidos
C) Pagar uma taxa fixa mensal sempre
D) Não ter custos

**Resposta: B**
**Explicação:** O modelo pay-per-use cobra apenas pelo que é efetivamente consumido, eliminando desperdício e otimizando custos.

---

### Questão 05
Qual das alternativas apresenta um "benefício econômico" da nuvem?

A) Investimento antecipado em hardware
B) Ausência de CapEx e foco em OpEx variável
C) Custo fixo mensal sempre
D) Todos os serviços são baratos

**Resposta: B**
**Explicação:** A nuvem converte CapEx (investimento antecipado) em OpEx (gastos operacionais variáveis), liberando capital para inovação.

---

### Questão 06
Qual pilar do Well-Architected Framework foca em "reduzir impacto ambiental"?

A) Segurança
B) Sustentabilidade
C) Eficiência de Desempenho
D) Otimização de Custos

**Resposta: B**
**Explicação:** Sustentabilidade é o pilar mais recente, focado em minimizar o impacto ambiental dos workloads na nuvem.

---

### Questão 07
Qual das alternativas apresenta um "design principle" da AWS?

A) Projetar para falhas
B) Implementar automatização
C) Otimizar para custo
D) Todos acima

**Resposta: D**
**Explicação:** Os princípios de design incluem projetar para falhas, automatizar tarefas e otimizar custos, entre outros.

---

### Questão 08
O conceito de "serverless" na AWS significa:

A) Ainda existem servidores, mas são gerenciados pela AWS
B) Não existem servidores de forma alguma
C) É necessário gerenciar servidores
D) Apenas para aplicações web

**Resposta: A**
**Explicação:** Serverless não significa ausência de servidores, mas sim que a AWS gerencia a infraestrutura, permitindo focar no código.

---

### Questão 09
Qual das alternativas apresenta um "cloud migration strategy" do AWS?

A) Re-hosting (lift and shift)
B) Re-platforming
C) Re-architecting
D) Todos acima

**Resposta: D**
**Explicação:** A AWS define múltiplas estratégias de migração: re-hosting, re-platforming, re-architecting, repurchasing e retiring.

---

### Questão 10
Qual é o "Global Infrastructure" da AWS composto por?

A) Apenas data centers nos EUA
B) Múltiplas regiões e Zonas de Disponibilidade globalmente distribuídas
C) Apenas continentes
D) Apenas países

**Resposta: B**
**Explicação:** A infraestrutura global inclui múltiplas regiões geográficas, cada uma com múltiplas AZs isoladas, e edge locations para CDN.

---

### Questão 11
Qual das alternativas apresenta um "benefício" da computação em nuvem?

A) Maior velocidade de inovação
B) Flexibilidade e escalabilidade
C) Segurança e compliance
D) Todos acima

**Resposta: D**
**Explicação:** A nuvem oferece múltiplos benefícios: velocidade, flexibilidade, segurança, compliance, economia e alcance global.

---

### Questão 12
O conceito de "horizontal scaling" (scaling out) na AWS se refere a:

A) Aumentar o tamanho de uma instância
B) Adicionar mais instâncias para compartilhar carga
C) Diminuir instâncias
D) Mover para outra região

**Resposta: B**
**Explicação:** Scaling out adiciona mais instâncias para distribuir a carga. Scaling up aumenta o tamanho de uma instância existente.

---

## DOMÍNIO 2: Security and Compliance (30%)

### Questão 13
Qual é a responsabilidade do CLIENTE no modelo de responsabilidade compartilhada?

A) Manter data centers
B) Gerenciar segurança dos dados e configurações na nuvem
C) Manter hardware de rede
D) Proteger infraestrutura física

**Resposta: B**
**Explicação:** O cliente é responsável pela segurança DOS seus dados, configurações de rede, sistema operacional e aplicações na nuvem.

---

### Questão 14
Qual das alternativas apresenta um "IAM policy" element?

A) Effect (Allow/Deny)
B) Action
C) Resource
D) Todos acima

**Resposta: D**
**Explicação:** Uma policy IAM inclui Effect (permitir/negar), Action (ações permitidas) e Resource (recursos afetados).

---

### Questão 15
O AWS Secrets Manager é ideal para:

A) Armazenar dados de usuário
B) Rotacionar automaticamente credenciais de banco de dados
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicação:** O Secrets Manager rotaciona automaticamente segredos como senhas de RDS, reduzindo riscos de credenciais expostas.

---

### Questão 16
Qual serviço da AWS fornece "insights" sobre atividades de segurança?

A) AWS Security Hub
B) Amazon GuardDuty
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece ecossistema de segurança: Security Hub (consolidação), GuardDuty (detecção) e Detective (investigação).

---

### Questão 17
O AWS Certificate Manager é gratuito porque:

A) É um serviço básico
B) Fornece certificados SSL/TLS sem custo adicional
C) É pago por outros serviços
D) Não existe

**Resposta: B**
**Explicação:** O ACM fornece certificados SSL/TLS públicos gratuitamente, integrando-se com ELB, CloudFront e API Gateway.

---

### Questão 18
Qual das alternativas apresenta um "compliance control"?

A) Criptografia de dados
B) Controle de acesso baseado em função
C) Auditoria de logs
D) Todos acima

**Resposta: D**
**Explicação:** Controles de compliance incluem criptografia, controle de acesso, auditoria de logs e monitoramento contínuo.

---

### Questão 19
O AWS GuardDuty pode detectar:

A) Contas comprometidas
B) Movimentação incomum de dados
C) Acesso a partir de endereços IP maliciosos
D) Todos acima

**Resposta: D**
**Explicação:** O GuardDuty detecta múltiplos tipos de ameaças: contas comprometidas, movimentação suspeita, IPs maliciosos e mais.

---

### Questão 20
Qual é a função do "AWS Shield Standard"?

A) Proteção contra todas as ameaças
B) Proteção básica e automática contra ataques DDoS mais comuns
C) Proteção apenas para aplicações web
D) Proteção contra malware

**Resposta: B**
**Explicação:** O Shield Standard é gratuito e fornece proteção automática contra ataques DDoS nas camadas 3 e 4.

---

### Questão 21
Qual das alternativas apresenta um "security group rule"?

A) Inbound rules (tráfego de entrada)
B) Outbound rules (tráfego de saída)
C) Ambos A e B
D) Nenhum dos anteriores

**Resposta: C**
**Explicação:** Security groups definem regras para tráfego de entrada (inbound) e saída (outbound), controlando o acesso à instâncias EC2.

---

### Questão 22
O AWS KMS permite criar:

A) Chaves de criptografia gerenciadas pelo cliente
B) Chaves gerenciadas pela AWS
C) Chaves de acesso para IAM
D) Apenas A e B

**Resposta: D**
**Explicação:** O KMS permite criar chaves customer-managed e fornece AWS-managed keys, ambas integradas com serviços da AWS.

---

### Questão 23
Qual das alternativas apresenta um "network isolation" feature?

A) Amazon VPC
B) Subnets
C) Security Groups
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece isolamento de rede em múltiplos níveis: VPC (rede virtual), subnets (segmentação) e security groups (controle de acesso).

---

### Questão 24
O AWS Macie pode detectar:

A) Dados de cartão de crédito no S3
B) Dados pessoais identificáveis (PII)
C) Dados financeiros sensíveis
D) Todos acima

**Resposta: D**
**Explicação:** O Macie usa machine learning para detectar dados sensíveis como PCI, PII e dados financeiros em buckets S3.

---

### Questão 25
Qual é a diferença entre "authentication" e "authorization"?

A) São a mesma coisa
B) Authentication identifica quem você e; authorization define o que você pode fazer
C) Authentication é para hardware; authorization é para software
D) Não existe diferença

**Resposta: B**
**Explicação:** Authentication verifica identidade (quem você e). Authorization determina permissões (o que você pode fazer).

---

### Questão 26
Qual das alternativas apresenta um "IAM best practice"?

A) Ativar MFA
B) Usar roles em vez de chaves de acesso long-term
C) Revisar permissões regularmente
D) Todos acima

**Resposta: D**
**Explicação:** Best practices IAM incluem MFA, uso de roles e revisão regular de permissões para manter segurança.

---

### Questão 27
O AWS Config é diferente do CloudTrail porque:

A) Config monitora configurações; CloudTrail monitora chamadas de API
B) Config é gratuito; CloudTrail é pago
C) São o mesmo serviço
D) Config é para segurança; CloudTrail é para custos

**Resposta: A**
**Explicação:** Config registra configurações de recursos e avaliação de conformidade. CloudTrail registra chamadas de API para auditoria.

---

## DOMÍNIO 3: Cloud Technology and Services (34%)

### Questão 28
Qual é o serviço de "streaming data" da AWS?

A) Amazon Kinesis
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicação:** O Kinesis permite coletar, processar e analisar dados de streaming em tempo real, como logs, eventos e métricas.

---

### Questão 29
O Amazon S3 "lifecycle policies" permitem:

A) Gerenciar usuários
B) Mover automaticamente dados entre classes de armazenamento
C) Criptografar dados
D) Monitorar custos

**Resposta: B**
**Explicação:** Lifecycle policies movem automaticamente dados entre classes de armazenamento (ex: S3 Standard para Glacier) com base em regras de idade.

---

### Questão 30
Qual das alternativas apresenta um serviço de "database" na AWS?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Aurora
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos serviços de banco de dados: RDS (relacional), DynamoDB (NoSQL) e Aurora (relacional gerenciado).

---

### Questão 31
O AWS Fargate é diferenciado do ECS porque:

A) Fargate gerencia infraestrutura de contêineres; ECS não
B) ECS é para contêineres; Fargate é para VMs
C) São a mesma coisa
D) Fargate é mais caro

**Resposta: A**
**Explicação:** O Fargate é um mecanismo de compute serverless para contêineres que elimina a necessidade de provisionar e gerenciar instâncias EC2.

---

### Questão 32
Qual serviço da AWS permite criar "data warehouse" na nuvem?

A) Amazon Aurora
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicação:** O Redshift é otimizado para análise de dados e consultas complexas em grandes volumes, sendo o data warehouse da AWS.

---

### Questão 33
O Amazon ElastiCache é ideal para:

A) Armazenamento de longo prazo
B) Redução de latência via cache em memória
C) Backup de dados
D) Execução de aplicações

**Resposta: B**
**Explicação:** O ElastiCache armazena dados em memória (Redis/Memcached), reduzindo a latência ao evitar consultas repetidas ao banco de dados.

---

### Questão 34
Qual das alternativas apresenta um serviço de "monitoramento"?

A) Amazon CloudWatch
B) AWS X-Ray
C) AWS CloudTrail
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece ferramentas complementares de monitoramento: CloudWatch (métricas), X-Ray (tracing) e CloudTrail (auditoria).

---

### Questão 35
O AWS Glue é usado para:

A) Computação
B) ETL (Extract, Transform, Load) gerenciado
C) Armazenamento
D) Rede

**Resposta: B**
**Explicação:** O Glue facilita preparação de dados para análise, integrando-se com S3, RDS e outras fontes de dados.

---

### Questão 36
Qual serviço da AWS permite criar "websockets"?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon S3

**Resposta: A**
**Explicação:** O API Gateway suporta APIs WebSocket, permitindo comunicação bidirecional em tempo real entre clientes e servidores.

---

### Questão 37
O Amazon EventBridge integra com:

A) Apenas serviços da AWS
B) Serviços da AWS e aplicações SaaS
C) Apenas bancos de dados
D) Apenas armazenamento

**Resposta: B**
**Explicação:** O EventBridge integra com serviços da AWS e parceiros SaaS, permitindo automatizar fluxos de trabalho baseados em eventos.

---

### Questão 38
Qual das alternativas apresenta um serviço de "security analytics"?

A) Amazon GuardDuty
B) AWS Security Hub
C) Amazon Detective
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece suíte de segurança: GuardDuty (detecção), Security Hub (consolidação) e Detective (investigação).

---

### Questão 39
O AWS Step Functions permite:

A) Apenas processamento sequencial
B) Orquestrar workflows complexos com passos paralelos e condicionais
C) Apenas processamento de imagens
D) Apenas gerenciar filas

**Resposta: B**
**Explicação:** Step Functions orquestra workflows complexos com lógica condicional, paralelismo e tratamento de erros visualmente.

---

### Questão 40
Qual serviço da AWS é usado para "data lake" gerenciado?

A) AWS Lake Formation
B) Amazon S3
C) Amazon Athena
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece solução completa para data lakes: S3 (armazenamento), Lake Formation (configuração), Athena (consultas).

---

### Questão 41
O Amazon SageMaker permite:

A) Apenas treinar modelos
B) Construir, treinar e implantar modelos de machine learning
C) Apenas analisar dados
D) Apenas armazenar modelos

**Resposta: B**
**Explicação:** O SageMaker é uma plataforma completa para ML, incluindo ferramentas para construir, treinar, ajustar e implantar modelos.

---

### Questão 42
Qual das alternativas apresenta um serviço de "edge computing"?

A) AWS Outposts
B) AWS Wavelength
C) AWS Snow Family
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece opções de edge: Outposts (infraestrutura local), Wavelength (5G) e Snow (dispositivos físicos).

---

### Questão 43
O AWS CodePipeline é usado para:

A) Armazenar código-fonte
B) Automatizar pipelines de CI/CD
C) Monitorar custos
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O CodePipeline automatiza fluxos de trabalho de build, teste e deploy, integrando-se com CodeCommit, CodeBuild e CodeDeploy.

---

### Questão 44
Qual serviço da AWS permite criar "chatbots"?

A) Amazon Lex
B) AWS Chatbot
C) Amazon Connect
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece Lex (NLU), Chatbot (integração com Slack/Chime) e Connect (call center) para soluções de conversa.

---

### Questão 45
O Amazon Connect é um serviço de:

A) Call center na nuvem
B) Armazenamento de objetos
C) Banco de dados
D) CDN

**Resposta: A**
**Explicação:** O Connect é um serviço de call center na nuvem que permite criar experiência de atendimento ao cliente personalizada.

---

### Questão 46
Qual das alternativas apresenta um serviço de "end user computing"?

A) Amazon WorkSpaces
B) Amazon AppStream 2.0
C) Amazon WorkSpaces Web
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece soluções de desktop virtual (WorkSpaces), streaming de aplicações (AppStream) e navegador gerenciado (WorkSpaces Web).

---

### Questão 47
O AWS Transfer Family permite:

A) Gerenciar transferências de arquivo via SFTP, FTP e FTPS
B) Transferir dados para o S3
C) Gerenciar usuários
D) Monitorar custos

**Resposta: A**
**Explicação:** O Transfer Family fornece transferência de arquivo gerenciada via protocolos SFTP, FTP e FTPS diretamente para S3.

---

### Questão 48
Qual serviço da AWS é usado para "IoT analytics"?

A) AWS IoT Analytics
B) Amazon Kinesis
C) AWS Glue
D) Todos acima

**Resposta: A**
**Explicação:** O IoT Analytics é um serviço dedicado para análise de dados de dispositivos IoT, facilitando processamento e visualização.

---

### Questão 49
O Amazon Lookout for Vision é um serviço de:

A) Visão computacional para detectar anomalias em imagens
B) Armazenamento de imagens
C) Processamento de vídeo
D) Reconhecimento facial

**Resposta: A**
**Explicação:** O Lookout for Vision usa machine learning para detectar anomalias e defeitos em imagens, útil para controle de qualidade.

---

### Questão 50
Qual das alternativas apresenta um "analytics service" para dados não estruturados?

A) Amazon Comprehend
B) Amazon Textract
C) Amazon Transcribe
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece: Comprehend (NLP), Textract (extração de texto de documentos) e Transcribe (conversão de áudio em texto).

---

## DOMÍNIO 4: Billing, Pricing, and Support (12%)

### Questão 51
Qual é o modelo de cobrança do Amazon S3?

A) Pago por hora
B) Pago por dados armazenados, transferidos e requisições
C) Pago por conexão
D) Gratuito

**Resposta: B**
**Explicação:** O S3 cobra por armazenamento, transferência de dados (egress), requisições (GET, PUT) e recursos adicionais como versionamento.

---

### Questão 52
O "AWS Cost Explorer" permite criar:

A) Alertas de custo
B) Relatórios customizados com gráficos e análises
C) Usuários IAM
D) Configurações de rede

**Resposta: B**
**Explicação:** O Cost Explorer permite criar relatórios customizados com gráficos, filtros e análises detalhadas de custos e uso.

---

### Questão 53
Qual nível de suporte da AWS fornece "24/7 access to Cloud Support Associates"?

A) Suporte Básico
B) Suporte Developer
C) Suporte Business
D) Todos acima

**Resposta: C**
**Explicação:** O Business Support oferece suporte 24/7 via telefone, chat e e-mail, com tempo de resposta de até 1 hora para problemas críticos.

---

### Questão 54
O "AWS Budgets" permite criar alertas baseados em:

A) Custo total
B) Uso de serviços específicos
C) Utilização de Savings Plans/Reserved Instances
D) Todos acima

**Resposta: D**
**Explicação:** Budgets permite criar alertas para custo, uso de serviços e utilização de instâncias comprometidas (RI/Savings Plans).

---

### Questão 55
Qual das alternativas apresenta um "benefício do consolidated billing"?

A) Faturamento centralizado
B) Desconto por volume
C) Compartilhamento de benefícios entre contas
D) Todos acima

**Resposta: D**
**Explicação:** O consolidated billing oferece faturamento centralizado, desconto por volume e compartilhamento de Savings Plans entre contas.

---

### Questão 56
O "AWS Compute Optimizer" é gratuito porque:

A) É um serviço básico
B) Fornece recomendações sem custo adicional
C) É pago por outros serviços
D) Não existe

**Resposta: B**
**Explicação:** O Compute Optimizer fornece recomendações de otimização gratuitamente, ajuda a reduzir custos identificando configurações ideais.

---

### Questão 57
Qual plano de suporte da AWS fornece "Infrastructure Event Management"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Básico

**Resposta: C**
**Explicação:** O Enterprise Support inclui Infrastructure Event Management para suporte proativo em eventos de infraestrutura como migrações.

---

### Questão 58
O AWS Marketplace permite:

A) Vender software
B) Comprar e implantar soluções de terceiros
C) Gerenciar licenças
D) Todos acima

**Resposta: D**
**Explicação:** O Marketplace é um catálogo digital para comprar, vender e gerenciar software de terceiros na AWS.

---

### Questão 59
Qual das alternativas apresenta um "pricing model" da AWS?

A) Pay-as-you-go
B) Savings Plans
C) Spot Instances
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos modelos de precificação para diferentes necessidades e casos de uso.

---

### Questão 60
O "AWS Cost Anomaly Detection" envia alertas quando:

A) Um serviço é criado
B) Desvios significativos são detectados nós padrões de custo
C) Um usuário é criado
D) Um backup é concluído

**Resposta: B**
**Explicação:** O Cost Anomaly Detection usa machine learning para identificar desvios nós padrões de custo e enviar alertas automaticamente.

---

### Questão 61
Qual é o principal benefício do "AWS Organizations"?

A) Gerenciar múltiplas contas de forma centralizada
B) Aplicar políticas de segurança e custo
C) Consolidar faturamento
D) Todos acima

**Resposta: D**
**Explicação:** O Organizations permite gerenciar múltiplas contas, aplicar SCPs e consolidar faturamento de forma centralizada.

---

### Questão 62
O "AWS Service Catalog" é usado para:

A) Criar serviços
B) Fornecer catálogo de soluções aprovadas para usuários
C) Monitorar custos
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O Service Catalog permite criar catálogos de produtos aprovados, padronizando implantações e mantendo governança.

---

### Questão 63
Qual das alternativas apresenta um "tag" útil para compliance?

A) Regulamentação: GDPR
B) Dados: sensíveis
C) Retenção: 7-anos
D) Todos acima

**Resposta: D**
**Explicação:** Tags como Regulamentação, Dados e Retenção ajudam a identificar e gerenciar recursos para fins de compliance.

---

### Questão 64
O "AWS Pricing API" é útil para:

A) Consultar preços programaticamente
B) Integrar cálculos de custo em ferramentas próprias
C) Automatizar decisões de compra
D) Todos acima

**Resposta: D**
**Explicação:** O Pricing API fornece acesso programático a preços, útil para integrar em ferramentas de orçamento e decisões de compra.

---

### Questão 65
Qual das alternativas apresenta um "best practice" de gerenciamento de custos?

A) Usar tags para alocação de custos
B) Definir orçamentos e alertas
C) Revisar regularmente uso e configurações
D) Todos acima

**Resposta: D**
**Explicação:** Best practices incluem usar tags, definir orçamentos, revisar uso regularmente e utilizar ferramentas de otimização da AWS.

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

**Pontuação para aprovação: 70% (46 acertos de 65 questões)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
