# AWS Certified Cloud Practitioner - Simulado 03 (CLF-C02)
## Total: 65 Questões | Tempo Recomendado: 90 minutos

---

## DOMÍNIO 1: Cloud Concepts (24%)

### Questão 01
Qual das alternativas apresenta um conceito fundamental da computação em nuvem?

A) Propriedade exclusiva de hardware
B) Acesso sob demanda via rede
C) Processamento local obrigatório
D) Custos fixos mensais

**Resposta: B**
**Explicação:** A nuvem permite acessar recursos de computação sob demanda via rede, sem precisar de hardware próprio.

---

### Questão 02
A "nuvem híbrida" combina:

A) Apenas nuvem pública
B) Nuvem pública e infraestrutura on-premises (ou privada)
C) Apenas nuvem privada
D) Apenas data centers locais

**Resposta: B**
**Explicação:** A nuvem híbrida integra nuvens públicas com infraestrutura local ou privada, permitindo flexibilidade e otimização de workload.

---

### Questão 03
Qual é o principal motivo para empresas migrarem para a nuvem?

A) Eliminação total de profissionais de TI
B) Redução de custos operacionais e maior agilidade
C) Necessidade de possuir data centers
D) Garantia de que nunca haverá interrupções

**Resposta: B**
**Explicação:** A migração para nuvem visa reduzir custos (CapEx para OpEx), ganhar agilidade, escalabilidade e focar em inovação em vez de gerenciar infraestrutura.

---

### Questão 04
O conceito de "fault domain" na AWS se refere a:

A) Um domínio de DNS
B) Um grupo de infraestrutura física isolada dentro de uma zona de disponibilidade
C) Uma região da AWS
D) Uma conta de usuário

**Resposta: B**
**Explicação:** Fault domains são unidades de falha isoladas dentro de uma AZ, garantindo que falhas de hardware não afetem toda a zona.

---

### Questão 05
Qual das alternativas apresenta um exemplo de "trabalho intermitente"?

A) Um servidor de e-mail 24/7
B) Um cluster de análise de dados que roda uma vez por mês
C) Um site de notícias com tráfego constante
D) Um banco de dados com consultas frequentes

**Resposta: B**
**Explicação:** Trabalhos intermitentes não rodam continuamente. Para esses casos, instâncias spot ou Lambda podem ser mais econômicos.

---

### Questão 06
O AWS Well-Architected Framework ajuda arquitetos a:

A) Criar apenas servidores físicos
B) Projetar sistemas na nuvem seguindo melhores práticas
C) Eliminar todos os custos
D) Evitar o uso de serviços gerenciados

**Resposta: B**
**Explicação:** O Framework fornece um conjunto de princípios e melhores práticas para projetar sistemas escaláveis, seguros e eficientes na AWS.

---

### Questão 07
Qual pilar do Well-Architected Framework foca em "reduzir esforços não necessários"?

A) Segurança
B) Eficiência de Desempenho
C) Excelência Operacional
D) Otimização de Custos

**Resposta: C**
**Explicação:** Excelência Operacional foca em executar e monitorar sistemas para entregar valor e reduzir esforços e recursos não necessários.

---

### Questão 08
Qual das alternativas apresenta um benefício do "elastic scaling"?

A) Capacidade fixa de recursos
B) Ajuste automático de recursos conforme a demanda
C) Necessidade de intervention manual sempre
D) Custo fixo mensal

**Resposta: B**
**Explicação:** Elastic scaling ajusta automaticamente a capacidade de recursos para atender à demanda, otimizando custos e desempenho.

---

### Questão 09
O conceito de "global footprint" da AWS permite:

A) Trabalhar apenas em um país
B) Implantar aplicações próximas a usuários em todo o mundo
C) Reduzir o número de regiões
D) Aumentar custos

**Resposta: B**
**Explicação:** Com múltiplas regiões e edge locations, a AWS permite implantar aplicações geograficamente próximas aos usuários, reduzindo a latência.

---

### Questão 10
Qual das alternativas apresenta um "cloud design pattern"?

A) Single point of failure
B) Redundância e failover
C) Monólito sem modularização
D) Dependência de único servidor

**Resposta: B**
**Explicação:** Redundância e failover são padrões que aumentam disponibilidade e tolerância a falhas, eliminando pontos únicos de falha.

---

### Questão 11
A "computação serverless" na AWS:

A) Ainda requer gerenciamento de servidores
B) Elimina a necessidade de gerenciar infraestrutura de servidores
C) É apenas para aplicações web
D) Não suporta escala

**Resposta: B**
**Explicação:** Serverless (como Lambda, Fargate) elimina a necessidade de gerenciar servidores, focando no código da aplicação.

---

### Questão 12
Qual das alternativas apresenta um benefício da "elasticidade" em relação a "escalabilidade"?

A) Elasticidade é mais lenta
B) Elasticidade ajusta recursos automaticamente e rapidamente; escalabilidade é mais manual
C) Não existe diferença
D) Escalabilidade é sempre automática

**Resposta: B**
**Explicação:** Elasticidade ajusta recursos automaticamente em resposta a mudanças de demanda. Escalabilidade pode ser manual ou automatizada, geralmente mais planejada.

---

## DOMÍNIO 2: Security and Compliance (30%)

### Questão 13
Na AWS, o conceito de "least privilege" significa:

A) Conceder acesso total aos usuários
B) Conceder apenas as permissões mínimas necessárias para executar uma tarefa
C) Desabilitar todas as permissões
D) Conceder permissões apenas a administradores

**Resposta: B**
**Explicação:** O princípio do menor privilégio minimiza riscos ao conceder apenas o acesso estritamente necessário para cada tarefa.

---

### Questão 14
O AWS IAM suporta qual tipo de autenticação?

A) Apenas senha
B) Senha e chaves de acesso (access keys)
C) Apenas certificados
D) Apenas biometria

**Resposta: B**
**Explicação:** O IAM suporta autenticação via senha (console) e chaves de acesso (API/CLI), além de federação com identidade (SAML, OpenID).

---

### Questão 15
Qual serviço da AWS permite definir políticas de segurança em nível de conta?

A) AWS IAM
B) AWS Organizations (Service Control Policies)
C) Amazon S3
D) Amazon EC2

**Resposta: B**
**Explicação:** As SCPs (Service Control Policies) do Organizations permitem definir políticas de segurança e acesso em nível de organização, afetando todas as contas.

---

### Questão 16
O AWS Inspector é usado para:

A) Gerenciar usuários
B) Avaliar aplicações em busca de vulnerabilidades e desvios de melhores práticas
C) Monitorar custos
D) Criar backups

**Resposta: B**
**Explicação:** O Inspector analisa aplicações e infraestrutura em busca de vulnerabilidades, fornecendo recomendações de segurança.

---

### Questão 17
Qual é a função do AWS KMS?

A) Gerenciar usuários
B) Criar e gerenciar chaves de criptografia
C) Monitorar custos
D) Armazenar dados

**Resposta: B**
**Explicação:** O KMS fornece chaves de criptografia gerenciadas para proteger dados em repouso e em trânsito, integrando-se com muitos serviços da AWS.

---

### Questão 18
Um "network ACL" na AWS é diferente de um "security group" porque:

A) É stateful; security group é stateless
B) É stateless; security group é stateful
C) São o mesmo conceito
D) NACL é para EC2; security group é para S3

**Resposta: B**
**Explicação:** NACLs são stateless (devem regerar regras para tráfego de retorno); security groups são stateful (tráfego de retorno é permitido automaticamente).

---

### Questão 19
Qual das alternativas apresenta um "compliance framework" suportado pela AWS?

A) SOX (Sarbanes-Oxley)
B) HIPAA
C) PCI DSS
D) Todos acima

**Resposta: D**
**Explicação:** A AWS atende e fornece suporte para múltiplos frameworks de compliance, incluindo SOX, HIPAA, PCI DSS, GDPR, ISO 27001 e outros.

---

### Questão 20
O AWS Macie é usado para:

A) Gerenciar filas de mensagens
B) Detectar dados sensíveis armazenados no Amazon S3
C) Monitorar custos
D) Criar redes virtuais

**Resposta: B**
**Explicação:** O Macie usa machine learning para detectar dados sensíveis (PII, dados financeiros) no S3, ajudando a proteger informações confidenciais.

---

### Questão 21
Qual é o papel do "AWS Certificate Manager"?

A) Gerenciar certificados de usuário
B) Provisionar e gerenciar certificados SSL/TLS
C) Criar certificados de domínio
D) Gerenciar chaves de criptografia

**Resposta: B**
**Explicação:** O ACM provisiona, gerencia e renova certificados SSL/TLS gratuitamente para uso com ELB, CloudFront e API Gateway.

---

### Questão 22
Qual serviço da AWS fornece "vulnerability management" para instâncias EC2?

A) AWS GuardDuty
B) Amazon Inspector
C) AWS Config
D) AWS WAF

**Resposta: B**
**Explicação:** O Inspector foca em vulnerabilidades em instâncias EC2 e aplicações containerizadas, analisando_SO, configurações e dependências.

---

### Questão 23
O AWS RAM (Resource Access Manager) permite:

A) Gerenciar memória
B) Compartilhar recursos da AWS entre contas da organização
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicação:** O RAM permite compartilhar recursos (subnets, security groups,-prefix lists) entre contas da mesma organização, evitando duplicação.

---

### Questão 24
Qual das alternativas apresenta um risco de não usar MFA?

A) Aumento de custos
B) Maior vulnerabilidade a ataques de credenciais
C) Redução de desempenho
D) Perda de dados

**Resposta: B**
**Explicação:** Sem MFA, contas são mais vulneráveis a ataques de força bruta, phishing e vazamento de credenciais, pois dependem apenas de senha.

---

### Questão 25
O AWS Shield Standard fornece:

A) Proteção contra todas as ameaças de rede
B) Proteção básica contra ataques DDoS mais comuns
C) Proteção apenas para aplicações web
D) Proteção contra malware

**Resposta: B**
**Explicação:** O Shield Standard é gratuito e fornece proteção básica contra ataques DDoS mais comuns nas camadas 3 e 4.

---

### Questão 26
Qual é a diferença entre "encryption at rest" e "encryption in transit"?

A) São a mesma coisa
B) At rest protege dados armazenados; in transit protege dados em movimento
C) At rest é para S3; in transit é para EC2
D) At rest é gratuito; in transit é pago

**Resposta: B**
**Explicação:** Encryption at rest protege dados armazenados (disco, bucket). Encryption in transit protege dados trafegando pela rede (SSL/TLS).

---

### Questão 27
O AWS Config permite:

A) Criptografar dados
B) Avaliar conformidade das configurações de recursos com políticas
C) Gerenciar usuários
D) Criar backups

**Resposta: B**
**Explicação:** O Config registra e avalia configurações de recursos, verificando conformidade com políticas e regras definidas pelo administrador.

---

## DOMÍNIO 3: Cloud Technology and Services (34%)

### Questão 28
Qual é o serviço de armazenamento de bloco da AWS?

A) Amazon S3
B) Amazon EBS
C) Amazon EFS
D) Amazon Glacier

**Resposta: B**
**Explicação:** O EBS (Elastic Block Store) fornece armazenamento de bloco persistente e de baixa latência para instâncias EC2.

---

### Questão 29
O Amazon EFS (Elastic File System) e:

A) Armazenamento de blocos
B) Sistema de arquivos compartilhado (NFS)
C) Armazenamento de objetos
D) Serviço de backup

**Resposta: B**
**Explicação:** O EFS fornece um sistema de arquivos NFS compartilhado, permitindo que múltiplas instâncias EC2 acessem os mesmos dados simultaneamente.

---

### Questão 30
Qual serviço da AWS permite executar funções sem gerenciar servidores?

A) Amazon EC2
B) AWS Lambda
C) Amazon ECS
D) Amazon Lightsail

**Resposta: B**
**Explicação:** O Lambda é o principal serviço serverless da AWS, executando código em resposta a eventos sem necessidade de provisionar servidores.

---

### Questão 31
O Amazon RDS suporta quais bancos de dados relacionais?

A) Apenas MySQL
B) MySQL, PostgreSQL, Oracle, SQL Server e Aurora
C) Apenas PostgreSQL
D) Apenas Oracle

**Resposta: B**
**Explicação:** O RDS suporta múltiplos motores de banco de dados relacional, incluindo Aurora (criado pela AWS), MySQL, PostgreSQL, Oracle e SQL Server.

---

### Questão 32
Qual é o serviço de DNS da AWS?

A) Amazon Route 53
B) Amazon CloudFront
C) AWS Direct Connect
D) Amazon VPC

**Resposta: A**
**Explicação:** O Route 53 é um serviço DNS que roteia usuários para aplicações, traduzindo nomes de domínio em endereços IP.

---

### Questão 33
O Amazon CloudFront é frequentemente usado em conjunto com:

A) Amazon S3 (para conteúdo estático)
B) Amazon RDS
C) AWS Lambda
D) Amazon DynamoDB

**Resposta: A**
**Explicação:** O CloudFront distribui conteúdo do S3 (e outros origens) globalmente, acelerando a entrega para usuários via edge locations.

---

### Questão 34
Qual serviço da AWS permite criar "streaming data" em tempo real?

A) Amazon Kinesis
B) Amazon S3
C) Amazon RDS
D) Amazon EBS

**Resposta: A**
**Explicação:** O Kinesis permite coletar, processar e analisar dados de streaming em tempo real, ideal para IoT, logs e métricas.

---

### Questão 35
O AWS Glue é um serviço de:

A) Computação
B) ETL (Extract, Transform, Load) gerenciado
C) Armazenamento
D) Rede

**Resposta: B**
**Explicação:** O Glue é um serviço de ETL gerenciado que facilita a preparação de dados para análise, integrando-se com S3, RDS e outros fontes de dados.

---

### Questão 36
Qual das alternativas apresenta um serviço de "message queue" da AWS?

A) Amazon SNS
B) Amazon SQS
C) Amazon S3
D) Amazon EC2

**Resposta: B**
**Explicação:** O SQS é um serviço de fila de mensagens que permite desacoplar componentes de aplicações distribuídas de forma confiável.

---

### Questão 37
O Amazon SNS é um serviço de:

A) Fila de mensagens
B) Notificações pub/sub
C) Armazenamento
D) Banco de dados

**Resposta: B**
**Explicação:** O SNS é um serviço de notificações pub/sub que permite enviar mensagens para assinantes via push, SMS, e-mail ou Lambda.

---

### Questão 38
Qual serviço da AWS permite executar contêineres sem gerenciar infraestrutura?

A) Amazon EC2
B) AWS Fargate
C) Amazon S3
D) Amazon RDS

**Resposta: B**
**Explicação:** O Fargate é um mecanismo de compute serverless para contêineres que elimina a necessidade de gerenciar instâncias EC2 para rodar contêineres.

---

### Questão 39
O Amazon DynamoDB suporta:

A) Apenas consultas SQL
B) Chave-valor e documentos (JSON)
C) Apenas dados binários
D) Apenas dados tabulares

**Resposta: B**
**Explicação:** O DynamoDB suporta modelos de dados chave-valor e documento (JSON), oferecendo flexibilidade para diferentes tipos de aplicações.

---

### Questão 40
Qual serviço da AWS é usado para "data lake" na nuvem?

A) Amazon S3 + AWS Lake Formation
B) Amazon RDS
C) Amazon EC2
D) AWS Lambda

**Resposta: A**
**Explicação:** O S3 fornece armazenamento escalável para data lakes, enquanto o Lake Formation facilita a configuração e gerenciamento de data lakes seguros.

---

### Questão 41
O Amazon ElastiCache é ideal para:

A) Armazenamento de longo prazo
B) Cache de dados para reduzir latência de consultas ao banco de dados
C) Backup de dados
D) Execução de aplicações

**Resposta: B**
**Explicação:** O ElastiCache armazena dados em memória (Redis/Memcached), reduzindo a necessidade de acessar o banco de dados repetidamente.

---

### Questão 42
Qual serviço da AWS permite criar "chatbots"?

A) Amazon Lex
B) Amazon S3
C) Amazon RDS
D) Amazon EC2

**Resposta: A**
**Explicação:** O Amazon Lex permite criar chatbots usando processamento de linguagem natural, integrando-se com Lambda e outros serviços.

---

### Questão 43
O AWS CodeDeploy é usado para:

A) Armazenar código-fonte
B) Automatizar implantação de código em instâncias e contêineres
C) Monitorar custos
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O CodeDeploy automatiza implantações de código, reduzindo o risco de erros manuais e permitindo implantações progressivas.

---

### Questão 44
Qual das alternativas apresenta um serviço de "monitoramento de rede"?

A) Amazon VPC Flow Logs
B) AWS CloudTrail
C) Amazon S3
D) AWS Lambda

**Resposta: A**
**Explicação:** VPC Flow Logs capturam informações sobre tráfego IP na VPC, ajudando a monitorar e depurar conectividade e segurança de rede.

---

### Questão 45
O AWS CloudFormation suporta quais linguagens de template?

A) Apenas JSON
B) JSON e YAML
C) Apenas XML
D) Python

**Resposta: B**
**Explicação:** O CloudFormation suporta templates em JSON e YAML, permitindo definir infraestrutura como código de forma declarativa.

---

### Questão 46
Qual serviço da AWS permite criar "data warehouses" na nuvem?

A) Amazon Aurora
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicação:** O Redshift é otimizado para análise de dados e consultas complexas em grandes volumes, funcionando como data warehouse na nuvem.

---

### Questão 47
O Amazon Athena é diferente do Redshift porque:

A) Athena é para consultas ad-hoc; Redshift é para data warehouse
B) Athena é mais caro
C) Redshift é mais flexível
D) Não existe diferença

**Resposta: A**
**Explicação:** Athena permite consultas SQL interativas diretamente no S3 (ad-hoc), enquanto Redshift é um data warehouse para análises complexas e escaláveis.

---

### Questão 48
Qual serviço da AWS permite criar "migração de banco de dados"?

A) AWS Database Migration Service (DMS)
B) Amazon S3
C) AWS Lambda
D) Amazon EC2

**Resposta: A**
**Explicação:** O DMS facilita a migração de bancos de dados para a AWS, suportando homologação e replicação contínua durante o processo.

---

### Questão 49
O AWS Secrets Manager é diferente do Parameter Store porque:

A) São o mesmo serviço
B) Secrets Manager rotaciona automaticamente segredos; Parameter Store armazena dados de configuração
C) Parameter Store é mais caro
D) Secrets Manager é apenas para bancos de dados

**Resposta: B**
**Explicação:** O Secrets Manager é focado em segredos com rotação automática, enquanto o Parameter Store (SSM) armazena configurações e parâmetros de forma mais simples.

---

### Questão 50
Qual das alternativas apresenta um serviço de "analytics" para dados de streaming?

A) Amazon Kinesis Data Analytics
B) Amazon S3
C) Amazon RDS
D) AWS Lambda

**Resposta: A**
**Explicação:** O Kinesis Data Analytics permite analisar dados de streaming em tempo real usando SQL ou Apache Flink.

---

## DOMÍNIO 4: Billing, Pricing, and Support (12%)

### Questão 51
Qual é o principal benefício do "pay-as-you-go"?

A) Custo fixo mensal
B) Flexibilidade para escalar sem investimento antecipado
C) Desconto garantido de 50%
D) Todos os serviços são gratuitos

**Resposta: B**
**Explicação:** O pay-as-you-go elimina investimento antecipado, permitindo escalar conforme necessidade e pagando apenas pelo que usa.

---

### Questão 52
O AWS Budgets é diferente do Cost Explorer porque:

A) Budgets é para visualizar; Cost Explorer é para criar alertas
B) Budgets cria alertas de custo; Cost Explorer visualiza padrões de custo
C) São o mesmo serviço
D) Budgets é gratuito; Cost Explorer é pago

**Resposta: B**
**Explicação:** Budgets permite definir orçamentos e alertas. Cost Explorer fornece gráficos e análises detalhadas de padrões de custo e uso.

---

### Questão 53
Qual é o custo do AWS Developer Support?

A) Gratuito
B) $29/mês (ou baseado em uso)
C) $100/mês
D) $500/mês

**Resposta: B**
**Explicação:** O Developer Support tem custo baseado em uso da conta, com suporte via e-mail durante horário comercial e tempo de resposta de 12-24 horas.

---

### Questão 54
O AWS Cost Anomaly Detection é usado para:

A) Criar backups
B) Detectar desvios incomuns nos padrões de custo
C) Gerenciar usuários
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Cost Anomaly Detection usa machine learning para identificar desvios nós padrões de custo, enviando alertas quando anomalias são detectadas.

---

### Questão 55
Qual das alternativas apresenta um fator de precificação do Amazon S3?

A) Tipo de instância
B) Quantidade de dados armazenados e transferidos
C) Número de usuários
D) Região do usuário

**Resposta: B**
**Explicação:** O S3 cobra pelo armazenamento, transferência de dados (egress), requisições e recursos adicionais como versionamento e lifecycle policies.

---

### Questão 56
O AWS Savings Plans são mais flexíveis que Reserved Instances porque:

A) Savings Plans são gratuitos
B) Savings Plans permitem flexibilidade de instância, região e OS dentro do compromisso
C) Reserved Instances são mais baratos
D) Não existe diferença

**Resposta: B**
**Explicação:** Savings Plans oferecem mais flexibilidade que Reserved Instances, permitindo mudar tipo de instância, região e OS enquanto mantém o compromisso de gastos.

---

### Questão 57
Qual nível de suporte da AWS fornece "24/7 phone, chat, and e-mail support"?

A) Suporte Básico
B) Suporte Developer
C) Suporte Business
D) Suporte Enterprise

**Resposta: C**
**Explicação:** O Business Support oferece suporte 24/7 via telefone, chat e e-mail, com tempo de resposta de até 1 hora para problemas críticos.

---

### Questão 58
O AWS Partner Network (APN) e:

A) Uma rede de parceiros de hardware
B) Um programa que conecta empresas a parceiros especializados em soluções AWS
C) Um serviço de suporte
D) Um serviço de armazenamento

**Resposta: B**
**Explicação:** O APN conecta empresas a parceiros especializados em consultoria, migração e desenvolvimento de soluções na AWS.

---

### Questão 59
Qual das alternativas apresenta um tipo de "Reserved Instance"?

A) All Upfront
B) Partial Upfront
C) No Upfront
D) Todos acima

**Resposta: D**
**Explicação:** As Reserved Instances oferecem três opções de pagamento: All Upfront (maior desconto), Partial Upfront e No Upfront (menor desconto).

---

### Questão 60
O AWS Service Catalog é usado para:

A) Criar serviços
B) Fornecer catálogo de soluções aprovadas para usuários da organização
C) Gerenciar custos
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Service Catalog permite criar e gerenciar catálogos de produtos aprovados, padronizando implantações e mantendo governança.

---

### Questão 61
Qual é o principal benefício do "consolidated billing"?

A) Desconto por volume ao combinar uso entre contas
B) Redução de custos fixos
C) Eliminação de todos os custos
D) Aumento de custos

**Resposta: A**
**Explicação:** O consolidated billing combina uso entre contas, desbloqueando descontos por volume e simplificando o faturamento.

---

### Questão 62
O AWS TrustedAdvisor gratuito fornece:

A) Todas as verificações de segurança
B) Verificações básicas de custo, desempenho e segurança
C) Apenas verificações de custo
D) Nenhuma verificação

**Resposta: B**
**Explicação:** O TrustedAdvisor básico (gratuito) fornece verificações limitadas em custo, desempenho, segurança e limites de serviço.

---

### Questão 63
Qual serviço da AWS permite criar "cost allocation tags"?

A) AWS Cost Explorer
B) AWS Billing
C) AWS IAM
D) Amazon S3

**Resposta: B**
**Explicação:** A AWS Billing permite ativar cost allocation tags, que categorizam recursos para rastreiar custos por projeto, departamento ou ambiente.

---

### Questão 64
O "AWS Pricing API" permite:

A) Criar serviços
B) Consultar preços dos serviços da AWS programaticamente
C) Gerenciar usuários
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Pricing API fornece acesso programático a informações de preço da AWS, permitindo integrar cálculos de custo em ferramentas próprias.

---

### Questão 65
Qual das alternativas apresenta um "tag" útil para gerenciamento de custos?

A) Ambiente: produção
B) Departamento: Marketing
C) Projeto: Lançamento-2024
D) Todos acima

**Resposta: D**
**Explicação:** Tags como Ambiente, Departamento e Projeto ajudam a categorizar e rastreiar custos, facilitando a análise e otimização de gastos.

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

**Pontuação para aprovação: 70% (46 acertos de 65 questões)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
