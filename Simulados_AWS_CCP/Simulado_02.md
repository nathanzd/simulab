# AWS Certified Cloud Practitioner - Simulado 02 (CLF-C02)
## Total: 65 Questoes | Tempo Recomendado: 90 minutos

---

## DOMINIO 1: Cloud Concepts (24%)

### Questao 01
Qual e o principal beneficio da "agilidade" na computacao em nuvem?

A) Reducao do tempo para disponibilizar novos recursos e funcionalidades
B) Eliminacao de todos os custos de TI
C) Garantia de que os dados nunca serao perdidos
D) Nao e necessario monitoramento

**Resposta: A**
**Explicacao:** Agilidade na nuvem permite provisionar recursos em minutos, acelerando o lancamento de novos produtos e funcionalidades, sem longos ciclos de compra de hardware.

---

### Questao 02
Qual dos seguintes modelos de nuvem e mantido e operado por uma empresa terceira?

A) Nuvem privada
B) Nuvem publica
C) Nuvem hibrida
D) On-premises

**Resposta: B**
**Explicacao:** Na nuvem publica, a infraestrutura e operada por um provedor terceiro (como a AWS) e disponibilizada para uso publico ou de organizacoes especificas.

---

### Questao 03
O conceito de "infraestrutura como codigo" (Infrastructure as Code) permite:

A) Programar apenas em Python
B) Provisionar e gerenciar infraestrutura usando arquivos de configuracao
C) Criar aplicacoes mobile
D) Gerenciar apenas bancos de dados

**Resposta: B**
**Explicacao:** IaC permite definir infraestrutura usando arquivos de template (como CloudFormation), automatizando o provisionamento e garantindo consistencia.

---

### Questao 04
Qual dos seguintes e um exemplo de "trabalhos com uso constante"?

A) Um site de e-commerce durante o Black Friday
B) Um servidor de e-mail corporativo com trafego previsivel
C) Um sistema de processamento de imagens com picos
D) Um cluster de computacao cientifica intermitente

**Resposta: B**
**Explicacao:** Trabalhos com uso constante possuem demanda previsivel e estavel. Para esses casos,instancias reservadas ou Savings Plans podem ser mais economicos.

---

### Questao 05
O conceito de "economias de escala" na AWS se refere a:

A) Reducao de custos porque a AWS compra hardware em grandes quantidades
B) Aumento de custos conforme mais usuarios usam a nuvem
C) Necessidade de comprar mais servidores
D) Aumento de custos de energia

**Resposta: A**
**Explicacao:** A AWS beneficia-se de economias de escala ao comprar infraestrutura em larga escala, repassando esses economias aos clientes com precos mais baixos.

---

### Questao 06
Qual dos seguintes e um "anti-pattern" na arquitetura em nuvem?

A) Usar servicos gerenciados
B) "Lift and shift" sem otimizacoes
C) Usar auto scaling
D) Implementar alta disponibilidade

**Resposta: B**
**Explicacao:** "Lift and shift" simples (migrar sem alteracoes) e considerado um anti-pattern porque nao aproveita os beneficios nativos da nuvem, como escalabilidade e servicos gerenciados.

---

### Questao 07
Qual e a diferenca entre "fault tolerance" e "alta disponibilidade"?

A) Sao conceitos identicos
B) Fault tolerance evita falhas; alta disponibilidade minimiza tempo de inatividade
C) Fault tolerance e para hardware; alta disponibilidade e para software
D) Nao existe diferenca

**Resposta: B**
**Explicacao:** Fault tolerance e a capacidade de continuar operando mesmo com falhas. Alta disponibilidade minimiza o downtime, usando redundancia e failover automatico.

---

### Questao 08
Qual dos seguintes e um beneficio da "computacao em nuvem" em relacao a TI tradicional?

A) Maior controle sobre hardware fisico
B) Menor dependencia de profissionais de TI
C) Maior velocidade de inovacao e lancamento de produtos
D) Eliminacao de todos os riscos

**Resposta: C**
**Explicacao:** A nuvem permite inovar mais rapido, provisionando recursos em minutos e testando ideias rapidamente, sem investimento antecipado em infraestrutura.

---

### Questao 09
Qual dos seguintes e um "design principle" do AWS Well-Architected Framework?

A) Projetar para falhas
B) Usar o minimo de servicos possivel
C) Evitar a automacao
D) Usar apenas servicos on-premises

**Resposta: A**
**Explicacao:** Um dos principios e projetar sabendo que falhas podem acontecer, implementando mecanismos de tolerancia a falhas e recuperacao.

---

### Questao 10
O "Shared Responsibility Model" da AWS estabelece que:

A) A AWS e responsavel por tudo
B) O cliente e responsavel por tudo
C) A responsabilidade e compartilhada entre AWS e cliente
D) Ninguem e responsavel

**Resposta: C**
**Explicacao:** O modelo de responsabilidade compartilhada define que a AWS gerencia a seguranca DA nuvem e o cliente e responsavel pela seguranca NA nuvem.

---

### Questao 11
Qual dos seguintes e um pilar do AWS Well-Architected Framework?

A) Seguranca
B) Inovacao
C) Velocidade
D) Simplicidade

**Resposta: A**
**Explicacao:** Seguranca e um dos 6 pilares do Framework de Arquitetura Bem Projetada da AWS, juntamente com Excelencia Operacional, Confiabilidade, Eficiencia de Desempenho, Otimizacao de Custos e Sustentabilidade.

---

### Questao 12
O conceito de "global infrastructure" da AWS permite:

A) Executar aplicacoes apenas em um data center
B) Implantar aplicacoes em multiplas regioes e zonas de disponibilidade ao redor do mundo
C) Apenas armazenar dados
D) Gerenciar apenas uma conta

**Resposta: B**
**Explicacao:** A infraestrutura global da AWS inclui multiplas Regioes e Zonas de Disponibilidade, permitindo implantar aplicacoes globalmente com alta disponibilidade.

---

## DOMINIO 2: Security and Compliance (30%)

### Questao 13
No modelo de responsabilidade compartilhada, a AWS e responsavel por:

A) Configurar o firewall das instancias
B) Proteger a infraestrutura fisica dos datacenters
C) Gerenciar os usuarios IAM
D) Aplicar patches no SO do cliente

**Resposta: B**
**Explicacao:** A AWS e responsavel pela seguranca DA nuvem, incluindo infraestrutura fisica, hardware, software de rede e virtualizacao.

---

### Questao 14
O AWS IAM permite criar:

A) Bancos de dados
B) Usuarios, grupos e politicas de acesso
C) Redes virtuais
D) Funcoes Lambda

**Resposta: B**
**Explicacao:** O IAM permite criar usuarios, grupos e roles com politicas de permissao detalhadas, controlando quem pode acessar quais recursos da AWS.

---

### Questao 15
Qual e a melhor pratica para gerenciar chaves de acesso da AWS?

A) Compartilhar entre usuarios
B) Rotacionar regularmente e nunca armazenar no codigo-fonte
C) Usar sempre a mesma chave
D) Salvar em um repositorio publico

**Resposta: B**
**Explicacao:** Chaves de acesso devem ser rotacionadas regularmente e nunca incorporadas em codigo-fonte ou repositorios publicos para evitar acesso nao autorizado.

---

### Questao 16
O AWS WAF (Web Application Firewall) protege contra:

A) DDoS
B) Injecao SQL, Cross-Site Scripting e outras ameacas web
C) Perda de dados
D) Falhas de hardware

**Resposta: B**
**Explicacao:** O WAF protege aplicacoes web contra exploits comuns como injecao SQL, Cross-Site Scripting (XSS) e autres ameacas baseadas em HTTP.

---

### Questao 17
Qual dos seguintes e um "security best practice" na AWS?

A) Usar a raiz (root) da conta para operacoes diarias
B) Ativar MFA e seguir o principio do menor privilegio
C) Desabilitar logs de auditoria
D) Usar apenas contas de administrador

**Resposta: B**
**Explicacao:** Ativar MFA e usar o principio do menor privilegio sao praticas fundamentais de seguranca, minimizando riscos de acesso nao autorizado.

---

### Questao 18
O AWS CloudTrail registra:

A) Metricas de performance
B) Chamadas de API feitas na conta AWS
C) Dados de custos
D) Configuracoes de rede

**Resposta: B**
**Explicacao:** O CloudTrail e essencial para auditoria, registrando quem fez o que, quando e de onde, em relacao a chamadas de API da AWS.

---

### Questao 19
Qual servico da AWS detecta ameacas usando machine learning?

A) AWS Inspector
B) Amazon GuardDuty
C) AWS Config
D) AWS Macie

**Resposta: B**
**Explicacao:** O GuardDuty usa machine learning e feeds de inteligencia de ameacas para detectar atividades suspeitas e potencialmente maliciosas na conta AWS.

---

### Questao 20
O que e um "security group" em termos simples?

A) Um grupo de usuarios
B) Um firewall de estado (stateful) para instancias EC2
C) Um servico de criptografia
D) Um tipo de banco de dados

**Resposta: B**
**Explicacao:** Security groups sao firewalls de estado que controlam o trafego de entrada e saida das instancias EC2, sendo stateful (responde automaticamente ao trafego de retorno).

---

### Questao 21
Qual dos seguintes e um exemplo de "data encryption" na AWS?

A) Usar senhas fortes
B) Criptografar dados em repouso com AWS KMS
C) Usar VPN
D) Configurar security groups

**Resposta: B**
**Explicacao:** O AWS KMS permite criptografar dados em repouso (S3, EBS, RDS) e em transito, protegendo informacoes confidenciais.

---

### Questao 22
O AWS Secrets Manager e usado para:

A) Gerenciar segredos e credenciais de banco de dados
B) Armazenar dados de usuarios
C) Monitorar custos
D) Criar backups

**Resposta: A**
**Explicacao:** O Secrets Manager permite rotacionar, gerenciar e recuperar segredos como senhas de banco de dados, chaves de API e outros dados sensiveis.

---

### Questao 23
Qual servico da AWS fornece protecao contra ataques DDoS em camada 7?

A) AWS Shield Standard
B) AWS Shield Advanced
C) AWS WAF
D) Amazon GuardDuty

**Resposta: B**
**Explicacao:** O Shield Advanced fornece protecao avancada contra ataques DDoS em todas as camadas (3, 4 e 7), incluindo protecao para aplicacoes web.

---

### Questao 24
O AWS Config e diferente do CloudTrail porque:

A) Config monitora chamadas de API; CloudTrail monitora configuracoes
B) Config monitora configuracoes de recursos; CloudTrail monitora chamadas de API
C) Sao o mesmo servico
D) Config e gratuito; CloudTrail e pago

**Resposta: B**
**Explicacao:** O Config monitora e grava configuracoes dos recursos da AWS, enquanto o CloudTrail registra as chamadas de API feitas na conta.

---

### Questao 25
Qual e a forma correta de proteger dados em transito na AWS?

A) Usar apenas senhas fortes
B) Usar SSL/TLS para criptografar dados em movimento
C) Desabilitar criptografia
D) Usar apenas firewalls de rede

**Resposta: B**
**Explicacao:** SSL/TLS criptografa dados em transito entre o cliente e os servicos da AWS, prevenindo interceptacao e manipulacao de dados.

---

### Questao 26
O AWS Audit Manager e usado para:

A) Gerenciar usuarios
B) Simplificar a coleta de evidencias para auditorias de compliance
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicacao:** O Audit Manager facilita a coleta continua de evidencias para auditorias, mantendo a conta AWS pronta para auditorias de compliance.

---

### Questao 27
Qual tipo de "AWS Artifact" fornece relatorios SOC?

A) Relatorios de seguranca
B) Relatorios de conformidade (compliance reports)
C) Documentacao tecnica
D) Manuais de usuario

**Resposta: B**
**Explicacao:** O AWS Artifact fornece relatorios de conformidade como SOC (Service Organization Control), ISO e PCI, essenciais para auditorias.

---

## DOMINIO 3: Cloud Technology and Services (34%)

### Questao 28
Qual servico da AWS e um "data warehouse" na nuvem?

A) Amazon RDS
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicacao:** O Amazon Redshift e um data warehouse na nuvem, otimizado para analise de dados e consultas complexas em grandes volumes de dados.

---

### Questao 29
O Amazon S3 e ideal para:

A) Executar aplicacoes de baixa latencia
B) Armazenar arquivos, backups e data lakes
C) Rodar maquinas virtuais
D) Gerenciar bancos de dados relacionais

**Resposta: B**
**Explicacao:** O S3 e ideal para armazenamento de objetos, incluindo backups, arquivos estaticos, data lakes e arquivamento de longo prazo.

---

### Questao 30
Qual e o banco de dados relacional gerenciado da AWS compativel com MySQL?

A) Amazon DynamoDB
B) Amazon Aurora
C) Amazon Neptune
D) Amazon DocumentDB

**Resposta: B**
**Explicacao:** O Aurora e compativel com MySQL e PostgreSQL, oferecendo ate 5x mais desempenho que o MySQL padrao com alta disponibilidade.

---

### Questao 31
O AWS Lambda executa codigo em resposta a:

A) Apenas comandos manuais
B) Eventos (triggers)
C) Apenas cron jobs
D) Apenas requisitos HTTP

**Resposta: B**
**Explicacao:** O Lambda executa codigo em resposta a eventos como mudancas no S3, mensagens SQS, chamadas API Gateway ou cron jobs (EventBridge).

---

### Questao 32
Qual servico da AWS permite criar e gerenciar bancos de dados NoSQL com desempenho de milissegundos?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Aurora
D) Amazon ElastiCache

**Resposta: B**
**Explicacao:** O DynamoDB e um banco de dados NoSQL totalmente gerenciado, oferecendo desempenho de milissegundos com escalabilidade automatica.

---

### Questao 33
O Amazon EBS (Elastic Block Store) e:

A) Um servico de armazenamento de objetos
B) Um armazenamento de bloco para instancias EC2
C) Um servico de CDN
D) Um servico de fila de mensagens

**Resposta: B**
**Explicacao:** O EBS fornece armazenamento de bloco persistente para instancias EC2, ideal para bancos de dados e aplicacoes que exigem acesso de baixa latencia.

---

### Questao 34
Qual servico da AWS e usado para orquestracao de containers?

A) AWS Lambda
B) Amazon ECS / Amazon EKS
C) Amazon EC2
D) Amazon S3

**Resposta: B**
**Explicacao:** O ECS (Elastic Container Service) e EKS (Elastic Kubernetes Service) sao servicos gerenciados de orquestracao de containers Docker e Kubernetes.

---

### Questao 35
O Elastic Load Balancing distribui trafego entre:

A) Apenas um servidor
B) Multiplos alvos (instancias EC2, containers, enderecos IP)
C) Apenas banco de dados
D) Apenas usuarios

**Resposta: B**
**Explicacao:** O ELB distribui automaticamente o trafego entre multiplos alvos, melhorando a disponibilidade e fault tolerance das aplicacoes.

---

### Questao 36
Qual dos seguintes e um servico de "analytics" na AWS?

A) Amazon Athena
B) Amazon S3
C) AWS Lambda
D) Amazon EC2

**Resposta: A**
**Explicacao:** O Athena permite consultar dados no S3 usando SQL, sem necessidade de infraestrutura. Tambem existem Glue, Kinesis, EMR para analytics.

---

### Questao 37
O Amazon CloudFront acelera a entrega de conteudo usando:

A) Armazenamento local
B) Rede global de edge locations
C) Armazenamento em fita magnetica
D) Conexao direta ao banco de dados

**Resposta: B**
**Explicacao:** O CloudFront distribui conteudo atraves de edge locations globalmente distribuidas, reduzindo latencia para usuarios finais.

---

### Questao 38
Qual servico da AWS permite criar redes privadas virtuais (VPC)?

A) AWS Direct Connect
B) Amazon VPC
C) Amazon Route 53
D) Amazon CloudFront

**Resposta: B**
**Explicacao:** O VPC permite criar uma rede virtual isolada na AWS, definindo subnets, tabelas de rota, gateways e security groups.

---

### Questao 39
O AWS Step Functions e usado para:

A) Gerenciar bancos de dados
B) Orquestrar workloads compostos por multiplas tarefas
C) Armazenar arquivos
D) Monitorar custos

**Resposta: B**
**Explicacao:** Step Functions permite orquestrar workloads complexos, coordenando multiplos servicos da AWS em fluxos de trabalho visuais.

---

### Questao 40
Qual servico da AWS e usado para "serverless databases"?

A) Amazon EC2
B) Amazon Aurora Serverless
C) Amazon S3
D) Amazon EBS

**Resposta: B**
**Explicacao:** O Aurora Serverless e um banco de dados relacional que escala automaticamente conforme a demanda, sem necessidade de provisionar capacidade.

---

### Questao 41
O Amazon ElastiCache suporta quais tecnologias?

A) MySQL e PostgreSQL
B) Redis e Memcached
C) MongoDB e CouchDB
D) Oracle e SQL Server

**Resposta: B**
**Explicacao:** O ElastiCache suporta Redis e Memcached, oferecendo cache em memoria para acelerar aplicacoes.

---

### Questao 42
Qual servico da AWS e usado para criar APIs RESTful e HTTP?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon SQS

**Resposta: A**
**Explicacao:** O API Gateway permite criar, publicar e gerenciar APIs RESTful e HTTP de forma totalmente gerenciada, integrando-se com Lambda e outros servicos.

---

### Questao 43
O Amazon SNS (Simple Notification Service) e usado para:

A) Armazenar dados
B) Enviar notificacoes (push, SMS, e-mail)
C) Executar codigo
D) Gerenciar bancos de dados

**Resposta: B**
**Explicacao:** O SNS e um servico de mensagens que permite enviar notificacoes push, SMS e e-mail para assinantes, integrando-se com SQS, Lambda e outros servicos.

---

### Questao 44
Qual dos seguintes e um servico de "machine learning" para iniciantes?

A) Amazon SageMaker
B) Amazon Rekognition
C) Amazon Comprehend
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece varios servicos de ML: SageMaker (construir modelos), Rekognition (imagens/video), Comprehend (texto), entre outros.

---

### Questao 45
O AWS IoT Core e usado para:

A) Gerenciar bancos de dados
B) Conectar dispositivos IoT a nuvem AWS
C) Armazenar arquivos
D) Executar aplicacoes web

**Resposta: B**
**Explicacao:** O IoT Core permite conectar dispositivos de Internet das Coisas a nuvem AWS de forma segura e escalavel.

---

### Questao 46
Qual servico da AWS permite criar"data pipelines" (tubulacoes de dados)?

A) AWS Glue
B) AWS Data Pipeline
C) Amazon Kinesis
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos servicos para movimentacao e transformacao de dados: Glue (ETL), Data Pipeline (automacao) e Kinesis (streaming).

---

### Questao 47
O Amazon ECS e diferente do EKS porque:

A) ECS usa Kubernetes; EKS usa Docker
B) ECS usa Docker; EKS usa Kubernetes
C) Sao o mesmo servico
D) ECS e gratuito; EKS e pago

**Resposta: B**
**Explicacao:** O ECS e um orquestrador de containers proprio da AWS (usa Docker), enquanto o EKS e o servico gerenciado de Kubernetes da AWS.

---

### Questao 48
Qual dos seguintes e um servico de "monitoramento" e "observabilidade"?

A) AWS CloudWatch
B) AWS CloudTrail
C) AWS Config
D) AWS X-Ray

**Resposta: A**
**Explicacao:** O CloudWatch fornece monitoramento completo com metricas, logs e alarmes, sendo o principal servico de observabilidade da AWS.

---

### Questao 49
O Amazon SQS garante que as mensagens:

A) Sejam entregues apenas uma vez
B) Nao sejam perdidas, mesmo em caso de falhas
C) Sejam sempre processadas instantaneamente
D) Nao precisam de processamento

**Resposta: B**
**Explicacao:** O SQS e altamente disponivel e duravel, garantindo que as mensagens nao sejam perdidas, mesmo em caso de falhas de infraestrutura.

---

### Questao 50
Qual servico da AWS permite criar "data lakes"?

A) AWS Lake Formation
B) Amazon S3
C) Amazon Athena
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS fornece ferramentas completas para data lakes: S3 (armazenamento), Lake Formation (configuracao), Athena (consultas), Glue (ETL).

---

## DOMINIO 4: Billing, Pricing, and Support (12%)

### Questao 51
Qual e o modelo de cobranca do AWS Lambda?

A) Pagar por hora de instancia
B) Pagar pelo tempo de execucao e memoria consumida
C) Pagar por conexao
D) Gratuito sempre

**Resposta: B**
**Explicacao:** O Lambda cobra pelo tempo de execucao (em milissegundos) e pela memoria alocada, sem cobranca quando o codigo nao esta executando.

---

### Questao 52
O AWS Cost Explorer permite:

A) Criar backups
B) Visualizar e analisar padroes de custo e uso
C) Gerenciar usuarios
D) Monitorar seguranca

**Resposta: B**
**Explicacao:** O Cost Explorer fornece graficos e relatorios detalhados sobre custos e uso, ajudando a identificar oportunidades de otimizacao.

---

### Questao 53
O AWS Savings Plans sao:

A) Planos de suporte
B) Compromissos de uso com desconto em troca de compromisso de gastos
C) Planos de treinamento
D) Planos de seguranca

**Resposta: B**
**Explicacao:** Savings Plans oferecem flexibilidade e economia significativa em troca de um compromisso de gastos por hora por 1 ou 3 anos, funcionando para EC2, Fargate e Lambda.

---

### Questao 54
Qual nivel de suporte da AWS fornece "Technical Account Manager" (TAM)?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Basico

**Resposta: C**
**Explicacao:** O plano Enterprise fornece um Technical Account Manager (TAM) dedicado, suporte proativo e acesso a ferramentas avancadas de suporte.

---

### Questao 55
O AWS Budgets envia alertas quando:

A) Um servico e criado
B) Custos ou uso ultrapassam limites definidos
C) Um usuario e criado
D) Um backup e concluido

**Resposta: B**
**Explicacao:** O Budgets permite definir limites de custo ou uso e receber notificacoes por e-mail ou SNS quando os limites sao atingidos.

---

### Questao 56
Qual dos seguintes e um "pricing model" da AWS?

A) Pague pelo que usar
B) Pagamento antecipado com desconto
C) Compromisso de uso por tempo determinado
D) Todos acima

**Resposta: D**
**Explicacao:** A AWS oferece multiplos modelos: pay-as-you-go, savings plans, reserved instances e spot instances, cada um com vantagens diferentes.

---

### Questao 57
O AWS Marketplace permite:

A) Vender hardware
B) Comprar e implantar software de terceiros
C) Criar backups
D) Gerenciar usuarios

**Resposta: B**
**Explicacao:** O Marketplace e um catalogo digital com milhares de solucoes de software de terceiros, facilitando a compra e implantacao.

---

### Questao 58
O AWS Cost and Usage Report fornece:

A) Informacoes basicas de custo
B) Dados granulares sobre uso e custos, incluindo por servico, regiao e tag
C) Apenas dados de um mes
D) Apenas dados de uma regiao

**Resposta: B**
**Explicacao:** O Cost and Usage Report e o relatorio mais detalhado, fornecendo dados granulares por servico, regiao, tag de alocacao e outros dimensoes.

---

### Questao 59
Qual plano de suporte da AWS fornece "Infrastructure Event Management"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Basico

**Resposta: C**
**Explicacao:** O Enterprise Support inclui Infrastructure Event Management, suporte proativo para eventos de infraestrutura como migracoes e lancamentos.

---

### Questao 60
O AWS Organizations permite:

A) Gerenciar uma unica conta
B) Aplicar politicas de seguranca e custo em multiplas contas
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicacao:** O Organizations permite governar multiplas contas AWS, aplicando Service Control Policies (SCPs) e consolidando faturamento.

---

### Questao 61
Qual dos seguintes e um beneficio do "consolidated billing"?

A) Desconto por volume
B) Conta unica para todas as contas da organizacao
C) Reducao de custos ao combinar uso entre contas
D) Todos acima

**Resposta: D**
**Explicacao:** O consolidated billing oferece desconto por volume, faturamento centralizado e compartilhamento de beneficios de precos entre contas da organizacao.

---

### Questao 62
O AWS Trusted Advisor verifica:

A) Apenas custos
B) Custo, desempenho, seguranca, tolerancia a falhas e limites de servico
C) Apenas seguranca
D) Apenas desempenho

**Resposta: B**
**Explicacao:** O Trusted Advisor analisa a conta AWS em 5 categorias e fornece recomendacoes para otimizacao em todas elas.

---

### Questao 63
Qual e o custo do AWS Basic Support?

A) $29/mes
B) $100/mes
C) Gratuito
D) $50/mes

**Resposta: C**
**Explicacao:** O Basic Support e gratuito e inclui acesso a documentacao, fóruns da comunidade e ferramentas de suporte basicas.

---

### Questao 64
O AWS Compute Optimizer recomenda:

A) Melhor regiao para implantar
B) Configuracao otima de instancias com base em padroes de uso
C) Melhor banco de dados para usar
D) Melhor servico de armazenamento

**Resposta: B**
**Explicacao:** O Compute Optimizer analisa metricas de uso e recomenda configuracoes otimas de instancias (tipo, tamanho) para otimizar custo e desempenho.

---

### Questao 65
Qual dos seguintes e um fator que afeta o custo do Amazon EC2?

A) Tipo de instancia
B) Regiao
C) Tempo de uso
D) Todos acima

**Resposta: D**
**Explicacao:** O custo do EC2 depende do tipo de instancia, regiao, modelo de pagamento (on-demand, reserved, spot) e tempo de uso.

---

## Gabarito

| Questao | Resposta | Questao | Resposta | Questao | Resposta | Questao | Resposta |
|---------|----------|---------|----------|---------|----------|---------|----------|
| 01 | A | 18 | B | 35 | B | 52 | B |
| 02 | B | 19 | B | 36 | A | 53 | B |
| 03 | B | 20 | B | 37 | B | 54 | C |
| 04 | B | 21 | B | 38 | B | 55 | B |
| 05 | A | 22 | A | 39 | B | 56 | D |
| 06 | B | 23 | B | 40 | B | 57 | B |
| 07 | B | 24 | B | 41 | B | 58 | B |
| 08 | C | 25 | B | 42 | A | 59 | C |
| 09 | A | 26 | B | 43 | B | 60 | B |
| 10 | C | 27 | B | 44 | D | 61 | D |
| 11 | A | 28 | B | 45 | B | 62 | B |
| 12 | B | 29 | B | 46 | D | 63 | C |
| 13 | B | 30 | B | 47 | B | 64 | B |
| 14 | B | 31 | B | 48 | A | 65 | D |
| 15 | B | 32 | B | 49 | B | | |
| 16 | B | 33 | B | 50 | D | | |
| 17 | B | 34 | B | 51 | B | | |

---

**Pontuacao para aprovacao: 70% (46 acertos de 65 questoes)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
