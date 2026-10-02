# AWS Certified Cloud Practitioner - Simulado 03 (CLF-C02)
## Total: 65 Questoes | Tempo Recomendado: 90 minutos

---

## DOMINIO 1: Cloud Concepts (24%)

### Questao 01
Qual dos seguintes e um conceito fundamental da computacao em nuvem?

A) Propriedade exclusiva de hardware
B) Acesso sob demanda via rede
C) Processamento local obrigatorio
D) Custos fixos mensais

**Resposta: B**
**Explicacao:** A nuvem permite acessar recursos de computacao sob demanda via rede, sem necessidade de possuir hardware proprio.

---

### Questao 02
A "nuvem hibrida" combina:

A) Apenas nuvem publica
B) Nuvem publica e infraestrutura on-premises (ou privada)
C) Apenas nuvem privada
D) Apenas data centers locais

**Resposta: B**
**Explicacao:** A nuvem hibrida integra nuvens publicas com infraestrutura local ou privada, permitindo flexibilidade e otimizacao de workload.

---

### Questao 03
Qual e o principal motivo para empresas migrarem para a nuvem?

A) Eliminacao total de profissionais de TI
B) Reducao de custos operacionais e maior agilidade
C) Necessidade de possuir data centers
D) Garantia de que nunca havera interrupcoes

**Resposta: B**
**Explicacao:** A migracao para nuvem visa reduzir custos (CapEx para OpEx), ganhar agilidade, escalabilidade e focar em inovacao em vez de gerenciar infraestrutura.

---

### Questao 04
O conceito de "fault domain" na AWS se refere a:

A) Um dominio de DNS
B) Um grupo de infraestrutura fisica isolada dentro de uma zona de disponibilidade
C) Uma regiao da AWS
D) Uma conta de usuario

**Resposta: B**
**Explicacao:** Fault domains sao unidades de falha isoladas dentro de uma AZ, garantindo que falhas de hardware nao afetem toda a zona.

---

### Questao 05
Qual dos seguintes e um exemplo de "trabalho intermitente"?

A) Um servidor de e-mail 24/7
B) Um cluster de analise de dados que roda uma vez por mes
C) Um site de noticias com trafego constante
D) Um banco de dados com consultas frequentes

**Resposta: B**
**Explicacao:** Trabalhos intermitentes nao rodam continuamente. Para esses casos, instancias spot ou Lambda podem ser mais economicos.

---

### Questao 06
O AWS Well-Architected Framework ajuda arquitetos a:

A) Criar apenas servidores fisicos
B) Projetar sistemas na nuvem seguindo melhores praticas
C) Eliminar todos os custos
D) Evitar o uso de servicos gerenciados

**Resposta: B**
**Explicacao:** O Framework fornece um conjunto de principios e melhores praticas para projetar sistemas escalaveis, seguros e eficientes na AWS.

---

### Questao 07
Qual pilar do Well-Architected Framework foca em "reduzir esforcos nao necessarios"?

A) Seguranca
B) Eficiencia de Desempenho
C) Excelencia Operacional
D) Otimizacao de Custos

**Resposta: C**
**Explicacao:** Excelencia Operacional foca em executar e monitorar sistemas para entregar valor e reduzir esforcos e recursos nao necessarios.

---

### Questao 08
Qual dos seguintes e um beneficio do "elastic scaling"?

A) Capacidade fixa de recursos
B) Ajuste automatico de recursos conforme a demanda
C) Necessidade de intervention manual sempre
D) Custo fixo mensal

**Resposta: B**
**Explicacao:** Elastic scaling ajusta automaticamente a capacidade de recursos para atender a demanda, otimizando custos e desempenho.

---

### Questao 09
O conceito de "global footprint" da AWS permite:

A) Trabalhar apenas em um pais
B) Implantar aplicacoes proximas a usuarios em todo o mundo
C) Reduzir o numero de regioes
D) Aumentar custos

**Resposta: B**
**Explicacao:** Com multiplas regioes e edge locations, a AWS permite implantar aplicacoes geographicamente proximas aos usuarios, reduzindo latencia.

---

### Questao 10
Qual dos seguintes e um "cloud design pattern"?

A) Single point of failure
B) Redundancia e failover
C) Monolito sem modularizacao
D) Dependencia de unico servidor

**Resposta: B**
**Explicacao:** Redundancia e failover sao padroes que aumentam disponibilidade e tolerancia a falhas, eliminando pontos unicos de falha.

---

### Questao 11
A "computacao serverless" na AWS:

A) Ainda requer gerenciamento de servidores
B) Elimina a necessidade de gerenciar infraestrutura de servidores
C) E apenas para aplicacoes web
D) Nao suporta escala

**Resposta: B**
**Explicacao:** Serverless (como Lambda, Fargate) elimina a necessidade de gerenciar servidores, focando no codigo da aplicacao.

---

### Questao 12
Qual dos seguintes e um beneficio da "elasticidade" em relacao a "escalabilidade"?

A) Elasticidade e mais lenta
B) Elasticidade ajusta recursos automaticamente e rapidamente; escalabilidade e mais manual
C) Nao existe diferenca
D) Escalabilidade e sempre automatica

**Resposta: B**
**Explicacao:** Elasticidade ajusta recursos automaticamente em resposta a mudancas de demanda. Escalabilidade pode ser manual ou automatizada, geralmente mais planejada.

---

## DOMINIO 2: Security and Compliance (30%)

### Questao 13
Na AWS, o conceito de "least privilege" significa:

A) Conceder acesso total aos usuarios
B) Conceder apenas as permissoes minimas necessarias para executar uma tarefa
C) Desabilitar todas as permissoes
D) Conceder permissoes apenas a administradores

**Resposta: B**
**Explicacao:** O principio do menor privilegio minimiza riscos ao conceder apenas o acesso estritamente necessario para cada tarefa.

---

### Questao 14
O AWS IAM suporta qual tipo de autenticacao?

A) Apenas senha
B) Senha e chaves de acesso (access keys)
C) Apenas certificados
D) Apenas biometria

**Resposta: B**
**Explicacao:** O IAM suporta autenticacao via senha (console) e chaves de acesso (API/CLI), alem de federacao com identidade (SAML, OpenID).

---

### Questao 15
Qual servico da AWS permite definir politicas de seguranca em nivel de conta?

A) AWS IAM
B) AWS Organizations (Service Control Policies)
C) Amazon S3
D) Amazon EC2

**Resposta: B**
**Explicacao:** As SCPs (Service Control Policies) do Organizations permitem definir politicas de seguranca e acesso em nivel de organizacao, afetando todas as contas.

---

### Questao 16
O AWS Inspector e usado para:

A) Gerenciar usuarios
B) Avaliar aplicacoes em busca de vulnerabilidades e desvios de melhores praticas
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicacao:** O Inspector analisa aplicacoes e infreestrutura em busca de vulnerabilidades, fornecendo recomendacoes de seguranca.

---

### Questao 17
Qual e a funcao do AWS KMS?

A) Gerenciar usuarios
B) Criar e gerenciar chaves de criptografia
C) Monitorar custos
D) Armazenar dados

**Resposta: B**
**Explicacao:** O KMS fornece chaves de criptografia gerenciadas para proteger dados em repouso e em transito, integrando-se com muitos servicos da AWS.

---

### Questao 18
Um "network ACL" na AWS e diferente de um "security group" porque:

A) E stateful; security group e stateless
B) E stateless; security group e stateful
C) Sao o mesmo conceito
D) NACL e para EC2; security group e para S3

**Resposta: B**
**Explicacao:** NACLs sao stateless (devem regerar regras para trafego de retorno); security groups sao stateful (trafego de retorno e permitido automaticamente).

---

### Questao 19
Qual dos seguintes e um "compliance framework" suportado pela AWS?

A) SOX (Sarbanes-Oxley)
B) HIPAA
C) PCI DSS
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS atende e fornece suporte para multiplos frameworks de compliance, incluindo SOX, HIPAA, PCI DSS, GDPR, ISO 27001 e outros.

---

### Questao 20
O AWS Macie e usado para:

A) Gerenciar filas de mensagens
B) Detectar dados sensiveis armazenados no Amazon S3
C) Monitorar custos
D) Criar redes virtuais

**Resposta: B**
**Explicacao:** O Macie usa machine learning para detectar dados sensiveis (PII, dados financeiros) no S3, ajudando a proteger informacoes confidenciais.

---

### Questao 21
Qual e o papel do "AWS Certificate Manager"?

A) Gerenciar certificados de usuario
B) Provisionar e gerenciar certificados SSL/TLS
C) Criar certificados de dominio
D) Gerenciar chaves de criptografia

**Resposta: B**
**Explicacao:** O ACM provisiona, gerencia e renova certificados SSL/TLS gratuitamente para uso com ELB, CloudFront e API Gateway.

---

### Questao 22
Qual servico da AWS fornece "vulnerability management" para instancias EC2?

A) AWS GuardDuty
B) Amazon Inspector
C) AWS Config
D) AWS WAF

**Resposta: B**
**Explicacao:** O Inspector foca em vulnerabilidades em instancias EC2 e aplicacoes containerizadas, analisando_SO, configuracoes e dependencias.

---

### Questao 23
O AWS RAM (Resource Access Manager) permite:

A) Gerenciar memoria
B) Compartilhar recursos da AWS entre contas da organizacao
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicacao:** O RAM permite compartilhar recursos (subnets, security groups,-prefix lists) entre contas da mesma organizacao, evitando duplicacao.

---

### Questao 24
Qual dos seguintes e um risco de nao usar MFA?

A) Aumento de custos
B) Maior vulnerabilidade a ataques de credenciais
C) Reducao de desempenho
D) Perda de dados

**Resposta: B**
**Explicacao:** Sem MFA, contas sao mais vulneraveis a ataques de forca bruta, phishing e vazamento de credenciais, pois dependem apenas de senha.

---

### Questao 25
O AWS Shield Standard fornece:

A) Protecao contra todas as ameacas de rede
B) Protecao basica contra ataques DDoS mais comuns
C) Protecao apenas para aplicacoes web
D) Protecao contra malware

**Resposta: B**
**Explicacao:** O Shield Standard e gratuito e fornece protecao basica contra ataques DDoS mais comuns nas camadas 3 e 4.

---

### Questao 26
Qual e a diferenca entre "encryption at rest" e "encryption in transit"?

A) Sao a mesma coisa
B) At rest protege dados armazenados; in transit protege dados em movimento
C) At rest e para S3; in transit e para EC2
D) At rest e gratuito; in transit e pago

**Resposta: B**
**Explicacao:** Encryption at rest protege dados armazenados (disco, bucket). Encryption in transit protege dados trafegando pela rede (SSL/TLS).

---

### Questao 27
O AWS Config permite:

A) Criptografar dados
B) Avaliar conformidade das configuracoes de recursos com politicas
C) Gerenciar usuarios
D) Criar backups

**Resposta: B**
**Explicacao:** O Config registra e avalia configuracoes de recursos, verificando conformidade com politicas e regras definidas pelo administrador.

---

## DOMINIO 3: Cloud Technology and Services (34%)

### Questao 28
Qual e o servico de armazenamento de bloco da AWS?

A) Amazon S3
B) Amazon EBS
C) Amazon EFS
D) Amazon Glacier

**Resposta: B**
**Explicacao:** O EBS (Elastic Block Store) fornece armazenamento de bloco persistente e de baixa latencia para instancias EC2.

---

### Questao 29
O Amazon EFS (Elastic File System) e:

A) Armazenamento de blocos
B) Sistema de arquivos compartilhado (NFS)
C) Armazenamento de objetos
D) Servico de backup

**Resposta: B**
**Explicacao:** O EFS fornece um sistema de arquivos NFS compartilhado, permitindo que multiplas instancias EC2 acessem os mesmos dados simultaneamente.

---

### Questao 30
Qual servico da AWS permite executar funcoes sem gerenciar servidores?

A) Amazon EC2
B) AWS Lambda
C) Amazon ECS
D) Amazon Lightsail

**Resposta: B**
**Explicacao:** O Lambda e o principal servico serverless da AWS, executando codigo em resposta a eventos sem necessidade de provisionar servidores.

---

### Questao 31
O Amazon RDS suporta quais bancos de dados relacionais?

A) Apenas MySQL
B) MySQL, PostgreSQL, Oracle, SQL Server e Aurora
C) Apenas PostgreSQL
D) Apenas Oracle

**Resposta: B**
**Explicacao:** O RDS suporta multiplos motores de banco de dados relacional, incluindo Aurora (criado pela AWS), MySQL, PostgreSQL, Oracle e SQL Server.

---

### Questao 32
Qual e o servico de DNS da AWS?

A) Amazon Route 53
B) Amazon CloudFront
C) AWS Direct Connect
D) Amazon VPC

**Resposta: A**
**Explicacao:** O Route 53 e um servico DNS que roteia usuarios para aplicacoes, traduzindo nomes de dominio em enderecos IP.

---

### Questao 33
O Amazon CloudFront e frequentemente usado em conjunto com:

A) Amazon S3 (para conteudo estatico)
B) Amazon RDS
C) AWS Lambda
D) Amazon DynamoDB

**Resposta: A**
**Explicacao:** O CloudFront distribui conteudo do S3 (e outros origens) globalmente, acelerando a entrega para usuarios via edge locations.

---

### Questao 34
Qual servico da AWS permite criar "streaming data" em tempo real?

A) Amazon Kinesis
B) Amazon S3
C) Amazon RDS
D) Amazon EBS

**Resposta: A**
**Explicacao:** O Kinesis permite coletar, processar e analisar dados de streaming em tempo real, ideal para IoT, logs e metricas.

---

### Questao 35
O AWS Glue e um servico de:

A) Computacao
B) ETL (Extract, Transform, Load) gerenciado
C) Armazenamento
D) Rede

**Resposta: B**
**Explicacao:** O Glue e um servico de ETL gerenciado que facilita a preparacao de dados para analise, integrando-se com S3, RDS e outros fontes de dados.

---

### Questao 36
Qual dos seguintes e um servico de "message queue" da AWS?

A) Amazon SNS
B) Amazon SQS
C) Amazon S3
D) Amazon EC2

**Resposta: B**
**Explicacao:** O SQS e um servico de fila de mensagens que permite desacoplar componentes de aplicacoes distribuidas de forma confiavel.

---

### Questao 37
O Amazon SNS e um servico de:

A) Fila de mensagens
B) Notificacoes pub/sub
C) Armazenamento
D) Banco de dados

**Resposta: B**
**Explicacao:** O SNS e um servico de notificacoes pub/sub que permite enviar mensagens para assinantes via push, SMS, e-mail ou Lambda.

---

### Questao 38
Qual servico da AWS permite executar containers sem gerenciar infraestrutura?

A) Amazon EC2
B) AWS Fargate
C) Amazon S3
D) Amazon RDS

**Resposta: B**
**Explicacao:** O Fargate e um mecanismo de compute serverless para containers que elimina a necessidade de gerenciar instancias EC2 para rodar containers.

---

### Questao 39
O Amazon DynamoDB suporta:

A) Apenas consultas SQL
B) Chave-valor e documentos (JSON)
C) Apenas dados binarios
D) Apenas dados tabulares

**Resposta: B**
**Explicacao:** O DynamoDB suporta modelos de dados chave-valor e documento (JSON), oferecendo flexibilidade para diferentes tipos de aplicacoes.

---

### Questao 40
Qual servico da AWS e usado para "data lake" na nuvem?

A) Amazon S3 + AWS Lake Formation
B) Amazon RDS
C) Amazon EC2
D) AWS Lambda

**Resposta: A**
**Explicacao:** O S3 fornece armazenamento escalavel para data lakes, enquanto o Lake Formation facilita a configuracao e gerenciamento de data lakes seguros.

---

### Questao 41
O Amazon ElastiCache e ideal para:

A) Armazenamento de longo prazo
B) Cache de dados para reduzir latencia de consultas ao banco de dados
C) Backup de dados
D) Execucao de aplicacoes

**Resposta: B**
**Explicacao:** O ElastiCache armazena dados em memoria (Redis/Memcached), reduzindo a necessidade de acessar o banco de dados repetidamente.

---

### Questao 42
Qual servico da AWS permite criar "chatbots"?

A) Amazon Lex
B) Amazon S3
C) Amazon RDS
D) Amazon EC2

**Resposta: A**
**Explicacao:** O Amazon Lex permite criar chatbots usando processamento de linguagem natural, integrando-se com Lambda e outros servicos.

---

### Questao 43
O AWS CodeDeploy e usado para:

A) Armazenar codigo-fonte
B) Automatizar implantacao de codigo em instancias e containers
C) Monitorar custos
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O CodeDeploy automatiza implantacoes de codigo, reduzindo o risco de erros manuais e permitendo implantacoes progressivas.

---

### Questao 44
Qual dos seguintes e um servico de "monitoramento de rede"?

A) Amazon VPC Flow Logs
B) AWS CloudTrail
C) Amazon S3
D) AWS Lambda

**Resposta: A**
**Explicacao:** VPC Flow Logs capturam informacoes sobre trafego IP na VPC, ajudando a monitorear e depurar conectividade e seguranca de rede.

---

### Questao 45
O AWS CloudFormation suporta quais linguagens de template?

A) Apenas JSON
B) JSON e YAML
C) Apenas XML
D) Python

**Resposta: B**
**Explicacao:** O CloudFormation suporta templates em JSON e YAML, permitindo definir infraestrutura como codigo de forma declarativa.

---

### Questao 46
Qual servico da AWS permite criar "data warehouses" na nuvem?

A) Amazon Aurora
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicacao:** O Redshift e otimizado para analise de dados e consultas complexas em grandes volumes, funcionando como data warehouse na nuvem.

---

### Questao 47
O Amazon Athena e diferente do Redshift porque:

A) Athena e para consultas ad-hoc; Redshift e para data warehouse
B) Athena e mais caro
C) Redshift e mais flexivel
D) Nao existe diferenca

**Resposta: A**
**Explicacao:** Athena permite consultas SQL interativas diretamente no S3 (ad-hoc), enquanto Redshift e um data warehouse para analises complexas e escalaveis.

---

### Questao 48
Qual servico da AWS permite criar "migracao de banco de dados"?

A) AWS Database Migration Service (DMS)
B) Amazon S3
C) AWS Lambda
D) Amazon EC2

**Resposta: A**
**Explicacao:** O DMS facilita a migracao de bancos de dados para a AWS, suportando homologacao e replicacao continua durante o processo.

---

### Questao 49
O AWS Secrets Manager e diferente do Parameter Store porque:

A) Sao o mesmo servico
B) Secrets Manager rotaciona automaticamente segredos; Parameter Store armazena dados de configuracao
C) Parameter Store e mais caro
D) Secrets Manager e apenas para bancos de dados

**Resposta: B**
**Explicacao:** O Secrets Manager e focado em segredos com rotacao automatica, enquanto o Parameter Store (SSM) armazena configuracoes e parametros de forma mais simples.

---

### Questao 50
Qual dos seguintes e um servico de "analytics" para dados de streaming?

A) Amazon Kinesis Data Analytics
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicacao:** O Kinesis Data Analytics permite analisar dados de streaming em tempo real usando SQL ou Apache Flink.

---

## DOMINIO 4: Billing, Pricing, and Support (12%)

### Questao 51
Qual e o principal beneficio do "pay-as-you-go"?

A) Custo fixo mensal
B) Flexibilidade para escalar sem investimento antecipado
C) Desconto garantido de 50%
D) Todos os servicos sao gratuitos

**Resposta: B**
**Explicacao:** O pay-as-you-go elimina investimento antecipado, permitindo escalar conforme necessidade e pagando apenas pelo que usa.

---

### Questao 52
O AWS Budgets e diferente do Cost Explorer porque:

A) Budgets e para visualizar; Cost Explorer e para criar alertas
B) Budgets cria alertas de custo; Cost Explorer visualiza padroes de custo
C) Sao o mesmo servico
D) Budgets e gratuito; Cost Explorer e pago

**Resposta: B**
**Explicacao:** Budgets permite definir orcamentos e alertas. Cost Explorer fornece graficos e analises detalhadas de padroes de custo e uso.

---

### Questao 53
Qual e o custo do AWS Developer Support?

A) Gratuito
B) $29/mes (ou baseado em uso)
C) $100/mes
D) $500/mes

**Resposta: B**
**Explicacao:** O Developer Support tem custo baseado em uso da conta, com suporte via e-mail durante horario comercial e tempo de resposta de 12-24 horas.

---

### Questao 54
O AWS Cost Anomaly Detection e usado para:

A) Criar backups
B) Detectar desvios incomuns nos padroes de custo
C) Gerenciar usuarios
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Cost Anomaly Detection usa machine learning para identificar desvios nos padroes de custo, enviando alertas quando anomalias sao detectadas.

---

### Questao 55
Qual dos seguintes e um fator de precificacao do Amazon S3?

A) Tipo de instancia
B) Quantidade de dados armazenados e transferidos
C) Numero de usuarios
D) Regiao do usuario

**Resposta: B**
**Explicacao:** O S3 cobra pelo armazenamento, transferencia de dados (egress), requisicoes e recursos adicionais como versionamento e lifecycle policies.

---

### Questao 56
O AWS Savings Plans sao mais flexiveis que Reserved Instances porque:

A) Savings Plans sao gratuitos
B) Savings Plans permitem flexibilidade de instancia, regiao e OS dentro do compromisso
C) Reserved Instances sao mais baratos
D) Nao existe diferenca

**Resposta: B**
**Explicacao:** Savings Plans oferecem mais flexibilidade que Reserved Instances, permitindo mudar tipo de instancia, regiao e OS enquanto mantem o compromisso de gastos.

---

### Questao 57
Qual nivel de suporte da AWS fornece "24/7 phone, chat, and email support"?

A) Suporte Basico
B) Suporte Developer
C) Suporte Business
D) Suporte Enterprise

**Resposta: C**
**Explicacao:** O Business Support oferece suporte 24/7 via telefone, chat e e-mail, com tempo de resposta de ate 1 hora para problemas criticos.

---

### Questao 58
O AWS Partner Network (APN) e:

A) Uma rede de parceiros de hardware
B) Um programa que conecta empresas a parceiros especializados em solucoes AWS
C) Um servico de suporte
D) Um servico de armazenamento

**Resposta: B**
**Explicacao:** O APN conecta empresas a parceiros especializados em consultoria, migracao e desenvolvimento de solucoes na AWS.

---

### Questao 59
Qual dos seguintes e um tipo de "Reserved Instance"?

A) All Upfront
B) Partial Upfront
C) No Upfront
D) Todos acima

**Resposta: D**
**Explicacao:** As Reserved Instances oferecem tres opcoes de pagamento: All Upfront (maior desconto), Partial Upfront e No Upfront (menor desconto).

---

### Questao 60
O AWS Service Catalog e usado para:

A) Criar servicos
B) Fornecer catalogo de solucoes aprovadas para usuarios da organizacao
C) Gerenciar custos
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Service Catalog permite criar e gerenciar catalogos de produtos aprovados, padronizando implantacoes e mantendo governanca.

---

### Questao 61
Qual e o principal beneficio do "consolidated billing"?

A) Desconto por volume ao combinar uso entre contas
B) Reducao de custos fixos
C) Eliminacao de todos os custos
D) Aumento de custos

**Resposta: A**
**Explicacao:** O consolidated billing combina uso entre contas, desbloqueando descontos por volume e simplificando o faturamento.

---

### Questao 62
O AWS TrustedAdvisor gratuito fornece:

A) Todas as verificacoes de seguranca
B) Verificacoes basicas de custo, desempenho e seguranca
C) Apenas verificacoes de custo
D) Nenhuma verificacao

**Resposta: B**
**Explicacao:** O TrustedAdvisor basico (gratuito) fornece verificacoes limitadas em custo, desempenho, seguranca e limites de servico.

---

### Questao 63
Qual servico da AWS permite criar "cost allocation tags"?

A) AWS Cost Explorer
B) AWS Billing
C) AWS IAM
D) Amazon S3

**Resposta: B**
**Explicacao:** A AWS Billing permite ativar cost allocation tags, que categorizam recursos para rastrear custos por projeto, departamento ou ambiente.

---

### Questao 64
O "AWS Pricing API" permite:

A) Criar servicos
B) Consultar precos dos servicos da AWS programaticamente
C) Gerenciar usuarios
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Pricing API fornece acesso programatico a informacoes de preco da AWS, permitindo integrar calculos de custo em ferramentas proprias.

---

### Questao 65
Qual dos seguintes e um "tag" util para gerenciamento de custos?

A) Ambiente: Producao
B) Departamento: Marketing
C) Projeto: Lancamento-2024
D) Todos acima

**Resposta: D**
**Explicacao:** Tags como Ambiente, Departamento e Projeto ajudam a categorizar e rastrear custos, facilitando a analise e otimizacao de gastos.

---

## Gabarito

| Questao | Resposta | Questao | Resposta | Questao | Resposta | Questao | Resposta |
|---------|----------|---------|----------|---------|----------|---------|----------|
| 01 | B | 18 | B | 35 | B | 52 | B |
| 02 | B | 19 | D | 36 | B | 53 | B |
| 03 | B | 20 | B | 37 | B | 54 | B |
| 04 | B | 21 | B | 38 | B | 55 | B |
| 05 | B | 22 | B | 39 | B | 56 | B |
| 06 | B | 23 | B | 40 | A | 57 | C |
| 07 | C | 24 | B | 41 | B | 58 | B |
| 08 | B | 25 | B | 42 | A | 59 | D |
| 09 | B | 26 | B | 43 | B | 60 | B |
| 10 | B | 27 | B | 44 | A | 61 | A |
| 11 | B | 28 | B | 45 | B | 62 | B |
| 12 | B | 29 | B | 46 | B | 63 | B |
| 13 | B | 30 | B | 47 | A | 64 | B |
| 14 | B | 31 | B | 48 | A | 65 | D |
| 15 | B | 32 | A | 49 | B | | |
| 16 | B | 33 | A | 50 | A | | |
| 17 | B | 34 | A | 51 | B | | |

---

**Pontuacao para aprovacao: 70% (46 acertos de 65 questoes)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
