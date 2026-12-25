# AWS Certified Cloud Practitioner - Simulado 02 (CLF-C02)
## Total: 65 Questões | Tempo Recomendado: 90 minutos

---

## DOMÍNIO 1: Cloud Concepts (24%)

### Questão 01
Qual é o principal benefício da "agilidade" na computação em nuvem?

A) Redução do tempo para disponibilizar novos recursos e funcionalidades
B) Eliminação de todos os custos de TI
C) Garantia de que os dados nunca serão perdidos
D) Não é necessário monitoramento

**Resposta: A**
**Explicação:** Agilidade na nuvem permite provisionar recursos em minutos, acelerando o lançamento de novos produtos e funcionalidades, sem longos ciclos de compra de hardware.

---

### Questão 02
Qual dos seguintes modelos de nuvem é mantido e operado por uma empresa terceirizada?

A) Nuvem privada
B) Nuvem pública
C) Nuvem híbrida
D) On-premises

**Resposta: B**
**Explicação:** Na nuvem pública, a infraestrutura é operada por um provedor terceiro (como a AWS) e disponibilizada para uso público ou de organizações específicas.

---

### Questão 03
O conceito de "infraestrutura como código" (Infrastructure as Code) permite:

A) Programar apenas em Python
B) Provisionar e gerenciar infraestrutura usando arquivos de configuração
C) Criar aplicações mobile
D) Gerenciar apenas bancos de dados

**Resposta: B**
**Explicação:** IaC permite definir infraestrutura usando arquivos de template (como CloudFormation), automatizando o provisionamento e garantindo consistência.

---

### Questão 04
Qual das alternativas apresenta um exemplo de "trabalhos com uso constante"?

A) Um site de e-commerce durante o Black Friday
B) Um servidor de e-mail corporativo com tráfego previsível
C) Um sistema de processamento de imagens com picos
D) Um cluster de computação científica intermitente

**Resposta: B**
**Explicação:** Trabalhos com uso constante possuem demanda previsível e estável. Para esses casos,instâncias reservadas ou Savings Plans podem ser mais econômicos.

---

### Questão 05
O conceito de "economias de escala" na AWS se refere a:

A) Redução de custos porque a AWS compra hardware em grandes quantidades
B) Aumento de custos conforme mais usuários usam a nuvem
C) Necessidade de comprar mais servidores
D) Aumento de custos de energia

**Resposta: A**
**Explicação:** A AWS beneficia-se de economias de escala ao comprar infraestrutura em larga escala, repassando esses economias aos clientes com preços mais baixos.

---

### Questão 06
Qual das alternativas apresenta um "antipadrão" na arquitetura em nuvem?

A) Usar serviços gerenciados
B) "Lift and shift" sem otimizações
C) Usar auto scaling
D) Implementar alta disponibilidade

**Resposta: B**
**Explicação:** "Lift and shift" simples (migrar sem alterações) é considerado um antipadrão porque não aproveita os benefícios nativos da nuvem, como escalabilidade e serviços gerenciados.

---

### Questão 07
Qual é a diferença entre "fault tolerance" e "alta disponibilidade"?

A) São conceitos idênticos
B) Fault tolerance evita falhas; alta disponibilidade minimiza tempo de inatividade
C) Fault tolerance é para hardware; alta disponibilidade é para software
D) Não existe diferença

**Resposta: B**
**Explicação:** Fault tolerance é a capacidade de continuar operando mesmo com falhas. Alta disponibilidade minimiza o downtime, usando redundância e failover automático.

---

### Questão 08
Qual das alternativas apresenta um benefício da "computação em nuvem" em relação a TI tradicional?

A) Maior controle sobre hardware físico
B) Menor dependência de profissionais de TI
C) Maior velocidade de inovação e lançamento de produtos
D) Eliminação de todos os riscos

**Resposta: C**
**Explicação:** A nuvem permite inovar mais rápido, provisionando recursos em minutos e testando ideias rapidamente, sem investimento antecipado em infraestrutura.

---

### Questão 09
Qual das alternativas apresenta um "design principle" do AWS Well-Architected Framework?

A) Projetar para falhas
B) Usar o mínimo de serviços possível
C) Evitar a automação
D) Usar apenas serviços on-premises

**Resposta: A**
**Explicação:** Um dos princípios e projetar sabendo que falhas podem acontecer, implementando mecanismos de tolerância a falhas e recuperação.

---

### Questão 10
O "Shared Responsibility Model" da AWS estabelece que:

A) A AWS é responsável por tudo
B) O cliente é responsável por tudo
C) A responsabilidade é compartilhada entre AWS e cliente
D) Ninguém é responsável

**Resposta: C**
**Explicação:** O modelo de responsabilidade compartilhada define que a AWS gerencia a segurança DA nuvem e o cliente é responsável pela segurança NA nuvem.

---

### Questão 11
Qual das alternativas apresenta um pilar do AWS Well-Architected Framework?

A) Segurança
B) Inovação
C) Velocidade
D) Simplicidade

**Resposta: A**
**Explicação:** Segurança é um dos 6 pilares do Framework de Arquitetura Bem Projetada da AWS, juntamente com Excelência Operacional, Confiabilidade, Eficiência de Desempenho, Otimização de Custos e Sustentabilidade.

---

### Questão 12
O conceito de "global infrastructure" da AWS permite:

A) Executar aplicações apenas em um data center
B) Implantar aplicações em múltiplas regiões e zonas de disponibilidade ao redor do mundo
C) Apenas armazenar dados
D) Gerenciar apenas uma conta

**Resposta: B**
**Explicação:** A infraestrutura global da AWS inclui múltiplas regiões e Zonas de Disponibilidade, permitindo implantar aplicações globalmente com alta disponibilidade.

---

## DOMÍNIO 2: Security and Compliance (30%)

### Questão 13
No modelo de responsabilidade compartilhada, a AWS é responsável por:

A) Configurar o firewall das instâncias
B) Proteger a infraestrutura física dos data centers
C) Gerenciar os usuários IAM
D) Aplicar patches no SO do cliente

**Resposta: B**
**Explicação:** A AWS é responsável pela segurança DA nuvem, incluindo infraestrutura física, hardware, software de rede e virtualização.

---

### Questão 14
O AWS IAM permite criar:

A) Bancos de dados
B) Usuários, grupos e políticas de acesso
C) Redes virtuais
D) Funções Lambda

**Resposta: B**
**Explicação:** O IAM permite criar usuários, grupos e roles com políticas de permissão detalhadas, controlando quem pode acessar quais recursos da AWS.

---

### Questão 15
Qual é a melhor prática para gerenciar chaves de acesso da AWS?

A) Compartilhar entre usuários
B) Rotacionar regularmente e nunca armazenar no código-fonte
C) Usar sempre a mesma chave
D) Salvar em um repositório público

**Resposta: B**
**Explicação:** Chaves de acesso devem ser rotacionadas regularmente e nunca incorporadas em código-fonte ou repositórios públicos para evitar acesso não autorizado.

---

### Questão 16
O AWS WAF (Web Application Firewall) protege contra:

A) DDoS
B) Injeção SQL, Cross-Site Scripting e outras ameaças web
C) Perda de dados
D) Falhas de hardware

**Resposta: B**
**Explicação:** O WAF protege aplicações web contra exploits comuns como injeção SQL, Cross-Site Scripting (XSS) e outras ameaças baseadas em HTTP.

---

### Questão 17
Qual das alternativas apresenta um "security best practice" na AWS?

A) Usar a raiz (root) da conta para operações diárias
B) Ativar MFA e seguir o princípio do menor privilégio
C) Desabilitar logs de auditoria
D) Usar apenas contas de administrador

**Resposta: B**
**Explicação:** Ativar MFA e usar o princípio do menor privilégio são práticas fundamentais de segurança, minimizando riscos de acesso não autorizado.

---

### Questão 18
O AWS CloudTrail registra:

A) Métricas de performance
B) Chamadas de API feitas na conta AWS
C) Dados de custos
D) Configurações de rede

**Resposta: B**
**Explicação:** O CloudTrail é essencial para auditoria, registrando quem fez o que, quando e de onde, em relação a chamadas de API da AWS.

---

### Questão 19
Qual serviço da AWS detecta ameaças usando machine learning?

A) AWS Inspector
B) Amazon GuardDuty
C) AWS Config
D) AWS Macie

**Resposta: B**
**Explicação:** O GuardDuty usa machine learning e feeds de inteligência de ameaças para detectar atividades suspeitas e potencialmente maliciosas na conta AWS.

---

### Questão 20
O que é um "security group" em termos simples?

A) Um grupo de usuários
B) Um firewall de estado (stateful) para instâncias EC2
C) Um serviço de criptografia
D) Um tipo de banco de dados

**Resposta: B**
**Explicação:** Security groups são firewalls de estado que controlam o tráfego de entrada e saída das instâncias EC2, sendo stateful (responde automaticamente ao tráfego de retorno).

---

### Questão 21
Qual das alternativas apresenta um exemplo de "data encryption" na AWS?

A) Usar senhas fortes
B) Criptografar dados em repouso com AWS KMS
C) Usar VPN
D) Configurar security groups

**Resposta: B**
**Explicação:** O AWS KMS permite criptografar dados em repouso (S3, EBS, RDS) e em trânsito, protegendo informações confidenciais.

---

### Questão 22
O AWS Secrets Manager é usado para:

A) Gerenciar segredos e credenciais de banco de dados
B) Armazenar dados de usuários
C) Monitorar custos
D) Criar backups

**Resposta: A**
**Explicação:** O Secrets Manager permite rotacionar, gerenciar e recuperar segredos como senhas de banco de dados, chaves de API e outros dados sensíveis.

---

### Questão 23
Qual serviço da AWS fornece proteção contra ataques DDoS em camada 7?

A) AWS Shield Standard
B) AWS Shield Advanced
C) AWS WAF
D) Amazon GuardDuty

**Resposta: B**
**Explicação:** O Shield Advanced fornece proteção avançada contra ataques DDoS em todas as camadas (3, 4 e 7), incluindo proteção para aplicações web.

---

### Questão 24
O AWS Config é diferente do CloudTrail porque:

A) Config monitora chamadas de API; CloudTrail monitora configurações
B) Config monitora configurações de recursos; CloudTrail monitora chamadas de API
C) São o mesmo serviço
D) Config é gratuito; CloudTrail é pago

**Resposta: B**
**Explicação:** O Config monitora e grava configurações dos recursos da AWS, enquanto o CloudTrail registra as chamadas de API feitas na conta.

---

### Questão 25
Qual é a forma correta de proteger dados em trânsito na AWS?

A) Usar apenas senhas fortes
B) Usar SSL/TLS para criptografar dados em movimento
C) Desabilitar criptografia
D) Usar apenas firewalls de rede

**Resposta: B**
**Explicação:** SSL/TLS criptografa dados em trânsito entre o cliente e os serviços da AWS, prevenindo interceptação e manipulação de dados.

---

### Questão 26
O AWS Audit Manager é usado para:

A) Gerenciar usuários
B) Simplificar a coleta de evidências para auditorias de compliance
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicação:** O Audit Manager facilita a coleta continua de evidências para auditorias, mantendo a conta AWS pronta para auditorias de compliance.

---

### Questão 27
Qual tipo de "AWS Artifact" fornece relatórios SOC?

A) Relatórios de segurança
B) Relatórios de conformidade (compliance reports)
C) Documentação técnica
D) Manuais de usuário

**Resposta: B**
**Explicação:** O AWS Artifact fornece relatórios de conformidade como SOC (Service Organization Control), ISO e PCI, essenciais para auditorias.

---

## DOMÍNIO 3: Cloud Technology and Services (34%)

### Questão 28
Qual serviço da AWS é um "data warehouse" na nuvem?

A) Amazon RDS
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon S3

**Resposta: B**
**Explicação:** O Amazon Redshift é um data warehouse na nuvem, otimizado para análise de dados e consultas complexas em grandes volumes de dados.

---

### Questão 29
O Amazon S3 é ideal para:

A) Executar aplicações de baixa latência
B) Armazenar arquivos, backups e data lakes
C) Rodar máquinas virtuais
D) Gerenciar bancos de dados relacionais

**Resposta: B**
**Explicação:** O S3 é ideal para armazenamento de objetos, incluindo backups, arquivos estáticos, data lakes e arquivamento de longo prazo.

---

### Questão 30
Qual é o banco de dados relacional gerenciado da AWS compatível com MySQL?

A) Amazon DynamoDB
B) Amazon Aurora
C) Amazon Neptune
D) Amazon DocumentDB

**Resposta: B**
**Explicação:** O Aurora é compatível com MySQL e PostgreSQL, oferecendo até 5x mais desempenho que o MySQL padrão com alta disponibilidade.

---

### Questão 31
O AWS Lambda executa código em resposta a:

A) Apenas comandos manuais
B) Eventos (triggers)
C) Apenas cron jobs
D) Apenas requisitos HTTP

**Resposta: B**
**Explicação:** O Lambda executa código em resposta a eventos como mudanças no S3, mensagens SQS, chamadas API Gateway ou cron jobs (EventBridge).

---

### Questão 32
Qual serviço da AWS permite criar e gerenciar bancos de dados NoSQL com desempenho de milissegundos?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Aurora
D) Amazon ElastiCache

**Resposta: B**
**Explicação:** O DynamoDB é um banco de dados NoSQL totalmente gerenciado, oferecendo desempenho de milissegundos com escalabilidade automática.

---

### Questão 33
O Amazon EBS (Elastic Block Store) e:

A) Um serviço de armazenamento de objetos
B) Um armazenamento de bloco para instâncias EC2
C) Um serviço de CDN
D) Um serviço de fila de mensagens

**Resposta: B**
**Explicação:** O EBS fornece armazenamento de bloco persistente para instâncias EC2, ideal para bancos de dados e aplicações que exigem acesso de baixa latência.

---

### Questão 34
Qual serviço da AWS é usado para orquestração de contêineres?

A) AWS Lambda
B) Amazon ECS / Amazon EKS
C) Amazon EC2
D) Amazon S3

**Resposta: B**
**Explicação:** O ECS (Elastic Container Service) e o EKS (Elastic Kubernetes Service) são serviços gerenciados de orquestração de contêineres Docker e Kubernetes.

---

### Questão 35
O Elastic Load Balancing distribui tráfego entre:

A) Apenas um servidor
B) Múltiplos alvos (instâncias EC2, contêineres, endereços IP)
C) Apenas banco de dados
D) Apenas usuários

**Resposta: B**
**Explicação:** O ELB distribui automaticamente o tráfego entre múltiplos alvos, melhorando a disponibilidade e fault tolerance das aplicações.

---

### Questão 36
Qual das alternativas apresenta um serviço de "analytics" na AWS?

A) Amazon Athena
B) Amazon S3
C) AWS Lambda
D) Amazon EC2

**Resposta: A**
**Explicação:** O Athena permite consultar dados no S3 usando SQL, sem necessidade de infraestrutura. Também existem Glue, Kinesis, EMR para analytics.

---

### Questão 37
O Amazon CloudFront acelera a entrega de conteúdo usando:

A) Armazenamento local
B) Rede global de edge locations
C) Armazenamento em fita magnética
D) Conexão direta ao banco de dados

**Resposta: B**
**Explicação:** O CloudFront distribui conteúdo através de edge locations globalmente distribuídas, reduzindo a latência para usuários finais.

---

### Questão 38
Qual serviço da AWS permite criar redes privadas virtuais (VPC)?

A) AWS Direct Connect
B) Amazon VPC
C) Amazon Route 53
D) Amazon CloudFront

**Resposta: B**
**Explicação:** O VPC permite criar uma rede virtual isolada na AWS, definindo subnets, tabelas de rota, gateways e security groups.

---

### Questão 39
O AWS Step Functions é usado para:

A) Gerenciar bancos de dados
B) Orquestrar workloads compostos por múltiplas tarefas
C) Armazenar arquivos
D) Monitorar custos

**Resposta: B**
**Explicação:** Step Functions permite orquestrar workloads complexos, coordenando múltiplos serviços da AWS em fluxos de trabalho visuais.

---

### Questão 40
Qual serviço da AWS é usado para "serverless databases"?

A) Amazon EC2
B) Amazon Aurora Serverless
C) Amazon S3
D) Amazon EBS

**Resposta: B**
**Explicação:** O Aurora Serverless é um banco de dados relacional que escala automaticamente conforme a demanda, sem necessidade de provisionar capacidade.

---

### Questão 41
O Amazon ElastiCache suporta quais tecnologias?

A) MySQL e PostgreSQL
B) Redis e Memcached
C) MongoDB e CouchDB
D) Oracle e SQL Server

**Resposta: B**
**Explicação:** O ElastiCache suporta Redis e Memcached, oferecendo cache em memória para acelerar aplicações.

---

### Questão 42
Qual serviço da AWS é usado para criar APIs RESTful e HTTP?

A) Amazon API Gateway
B) AWS Lambda
C) Amazon EC2
D) Amazon SQS

**Resposta: A**
**Explicação:** O API Gateway permite criar, publicar e gerenciar APIs RESTful e HTTP de forma totalmente gerenciada, integrando-se com Lambda e outros serviços.

---

### Questão 43
O Amazon SNS (Simple Notification Service) é usado para:

A) Armazenar dados
B) Enviar notificações (push, SMS, e-mail)
C) Executar código
D) Gerenciar bancos de dados

**Resposta: B**
**Explicação:** O SNS é um serviço de mensagens que permite enviar notificações push, SMS e e-mail para assinantes, integrando-se com SQS, Lambda e outros serviços.

---

### Questão 44
Qual das alternativas apresenta um serviço de "machine learning" para iniciantes?

A) Amazon SageMaker
B) Amazon Rekognition
C) Amazon Comprehend
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece vários serviços de ML: SageMaker (construir modelos), Rekognition (imagens/vídeo), Comprehend (texto), entre outros.

---

### Questão 45
O AWS IoT Core é usado para:

A) Gerenciar bancos de dados
B) Conectar dispositivos IoT a nuvem AWS
C) Armazenar arquivos
D) Executar aplicações web

**Resposta: B**
**Explicação:** O IoT Core permite conectar dispositivos de Internet das Coisas a nuvem AWS de forma segura e escalável.

---

### Questão 46
Qual serviço da AWS permite criar"data pipelines" (tubulações de dados)?

A) AWS Glue
B) AWS Data Pipeline
C) Amazon Kinesis
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos serviços para movimentação e transformação de dados: Glue (ETL), Data Pipeline (automação) e Kinesis (streaming).

---

### Questão 47
O Amazon ECS é diferente do EKS porque:

A) ECS usa Kubernetes; EKS usa Docker
B) ECS usa Docker; EKS usa Kubernetes
C) São o mesmo serviço
D) ECS é gratuito; EKS é pago

**Resposta: B**
**Explicação:** O ECS é um orquestrador de contêineres próprio da AWS (usa Docker), enquanto o EKS é o serviço gerenciado de Kubernetes da AWS.

---

### Questão 48
Qual das alternativas apresenta um serviço de "monitoramento" e "observabilidade"?

A) AWS CloudWatch
B) AWS CloudTrail
C) AWS Config
D) AWS X-Ray

**Resposta: A**
**Explicação:** O CloudWatch fornece monitoramento completo com métricas, logs e alarmes, sendo o principal serviço de observabilidade da AWS.

---

### Questão 49
O Amazon SQS garante que as mensagens:

A) Sejam entregues apenas uma vez
B) Não sejam perdidas, mesmo em caso de falhas
C) Sejam sempre processadas instantaneamente
D) Não precisam de processamento

**Resposta: B**
**Explicação:** O SQS é altamente disponível e durável, garantindo que as mensagens não sejam perdidas, mesmo em caso de falhas de infraestrutura.

---

### Questão 50
Qual serviço da AWS permite criar "data lakes"?

A) AWS Lake Formation
B) Amazon S3
C) Amazon Athena
D) Todos acima

**Resposta: D**
**Explicação:** A AWS fornece ferramentas completas para data lakes: S3 (armazenamento), Lake Formation (configuração), Athena (consultas), Glue (ETL).

---

## DOMÍNIO 4: Billing, Pricing, and Support (12%)

### Questão 51
Qual é o modelo de cobrança do AWS Lambda?

A) Pagar por hora de instância
B) Pagar pelo tempo de execução e memória consumida
C) Pagar por conexão
D) Gratuito sempre

**Resposta: B**
**Explicação:** O Lambda cobra pelo tempo de execução (em milissegundos) e pela memória alocada, sem cobrança quando o código não está executando.

---

### Questão 52
O AWS Cost Explorer permite:

A) Criar backups
B) Visualizar e analisar padrões de custo e uso
C) Gerenciar usuários
D) Monitorar segurança

**Resposta: B**
**Explicação:** O Cost Explorer fornece gráficos e relatórios detalhados sobre custos e uso, ajudando a identificar oportunidades de otimização.

---

### Questão 53
O AWS Savings Plans são:

A) Planos de suporte
B) Compromissos de uso com desconto em troca de compromisso de gastos
C) Planos de treinamento
D) Planos de segurança

**Resposta: B**
**Explicação:** Savings Plans oferecem flexibilidade e economia significativa em troca de um compromisso de gastos por hora por 1 ou 3 anos, funcionando para EC2, Fargate e Lambda.

---

### Questão 54
Qual nível de suporte da AWS fornece "Technical Account Manager" (TAM)?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Básico

**Resposta: C**
**Explicação:** O plano Enterprise fornece um Technical Account Manager (TAM) dedicado, suporte proativo e acesso a ferramentas avançadas de suporte.

---

### Questão 55
O AWS Budgets envia alertas quando:

A) Um serviço é criado
B) Custos ou uso ultrapassam limites definidos
C) Um usuário é criado
D) Um backup é concluído

**Resposta: B**
**Explicação:** O Budgets permite definir limites de custo ou uso e receber notificações por e-mail ou SNS quando os limites são atingidos.

---

### Questão 56
Qual das alternativas apresenta um "pricing model" da AWS?

A) Pague pelo que usar
B) Pagamento antecipado com desconto
C) Compromisso de uso por tempo determinado
D) Todos acima

**Resposta: D**
**Explicação:** A AWS oferece múltiplos modelos: pay-as-you-go, savings plans, reserved instances e spot instances, cada um com vantagens diferentes.

---

### Questão 57
O AWS Marketplace permite:

A) Vender hardware
B) Comprar e implantar software de terceiros
C) Criar backups
D) Gerenciar usuários

**Resposta: B**
**Explicação:** O Marketplace é um catálogo digital com milhares de soluções de software de terceiros, facilitando a compra e implantação.

---

### Questão 58
O AWS Cost and Usage Report fornece:

A) Informações básicas de custo
B) Dados granulares sobre uso e custos, incluindo por serviço, região e tag
C) Apenas dados de um mês
D) Apenas dados de uma região

**Resposta: B**
**Explicação:** O Cost and Usage Report é o relatório mais detalhado, fornecendo dados granulares por serviço, região, tag de alocação e outros dimensões.

---

### Questão 59
Qual plano de suporte da AWS fornece "Infrastructure Event Management"?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Básico

**Resposta: C**
**Explicação:** O Enterprise Support inclui Infrastructure Event Management, suporte proativo para eventos de infraestrutura como migrações e lançamentos.

---

### Questão 60
O AWS Organizations permite:

A) Gerenciar uma única conta
B) Aplicar políticas de segurança e custo em múltiplas contas
C) Criar backups
D) Monitorar custos

**Resposta: B**
**Explicação:** O Organizations permite governar múltiplas contas AWS, aplicando Service Control Policies (SCPs) e consolidando faturamento.

---

### Questão 61
Qual das alternativas apresenta um benefício do "consolidated billing"?

A) Desconto por volume
B) Conta única para todas as contas da organização
C) Redução de custos ao combinar uso entre contas
D) Todos acima

**Resposta: D**
**Explicação:** O consolidated billing oferece desconto por volume, faturamento centralizado e compartilhamento de benefícios de preços entre contas da organização.

---

### Questão 62
O AWS Trusted Advisor verifica:

A) Apenas custos
B) Custo, desempenho, segurança, tolerância a falhas e limites de serviço
C) Apenas segurança
D) Apenas desempenho

**Resposta: B**
**Explicação:** O Trusted Advisor analisa a conta AWS em 5 categorias e fornece recomendações para otimização em todas elas.

---

### Questão 63
Qual é o custo do AWS Basic Support?

A) $29/mês
B) $100/mês
C) Gratuito
D) $50/mês

**Resposta: C**
**Explicação:** O Basic Support é gratuito e inclui acesso à documentação, fóruns da comunidade e ferramentas de suporte básicas.

---

### Questão 64
O AWS Compute Optimizer recomenda:

A) Melhor região para implantar
B) Configuração ótima de instâncias com base em padrões de uso
C) Melhor banco de dados para usar
D) Melhor serviço de armazenamento

**Resposta: B**
**Explicação:** O Compute Optimizer analisa métricas de uso e recomenda configurações ótimas de instâncias (tipo, tamanho) para otimizar custo e desempenho.

---

### Questão 65
Qual das alternativas apresenta um fator que afeta o custo do Amazon EC2?

A) Tipo de instância
B) região
C) Tempo de uso
D) Todos acima

**Resposta: D**
**Explicação:** O custo do EC2 depende do tipo de instância, região, modelo de pagamento (on-demand, reserved, spot) e tempo de uso.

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

**Pontuação para aprovação: 70% (46 acertos de 65 questões)**

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
