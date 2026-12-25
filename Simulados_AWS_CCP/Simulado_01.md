# AWS Certified Cloud Practitioner - Simulado 01 (CLF-C02)
## Total: 65 Questões | Tempo Recomendado: 90 minutos

---

## DOMÍNIO 1: Cloud Concepts (24%)

### Questão 01
Uma equipe de TI usa um sistema de arquivos apenas em dias úteis, das 8h às 18h. Fora desse horário, a demanda é mínima. A equipe decide migrar para a nuvem para evitar o custo de manter capacidade ociosa. Qual benefício explica essa decisão?

A) Reduzir o investimento inicial na compra de hardware
B) Ajustar a capacidade do ambiente conforme a demanda real
C) Substituir os servidores por um serviço gerenciado
D) Eliminar a necessidade de manutenção do ambiente

**Resposta: B**
**Explicação:** A elasticidade permite aumentar a capacidade durante o expediente e reduzi-la nos períodos de baixa demanda. Reduzir o investimento inicial (A) não resolve, por si só, a ociosidade. A migração não elimina toda a manutenção (D), e adotar um serviço gerenciado (C) não garante que a capacidade acompanhe a demanda.

---

### Questão 02
Uma empresa migrou 40 servidores para a AWS e reduziu o tempo de manutenção agendada. Qual mudança no modelo de operação explica esse ganho?

A) A AWS passa a responder por patches do sistema operacional
B) Os servidores passaram a executar em hardware dedicado da AWS
C) A equipe deixou de precisar monitorar a infraestrutura física
D) A empresa passou a usar o modelo de responsabilidade compartilhada

**Resposta: C**
**Explicação:** A AWS cuida do hardware, da rede física e do data center. Por isso, a equipe deixa de monitorar a infraestrutura física (C). Em instâncias EC2, a atualização do sistema operacional continua sob responsabilidade do cliente (A). A alternativa (D) nomeia o modelo sem identificar a tarefa que deixou de ser necessária. A migração não exige hardware dedicado (B).

---

### Questão 03
Uma aplicação web fica lenta nos horários de pico, mas o uso de CPU dos servidores permanece em 15%. Qual é a causa mais provável?

A) A região escolhida está longe dos usuários finais
B) O volume de armazenamento das instâncias é insuficiente
C) As instâncias estão subdimensionadas para a carga atual
D) A rede de entrega de conteúdo não está bem configurada

**Resposta: D**
**Explicação:** Com o uso de CPU em apenas 15%, a lentidão nos horários de pico sugere um gargalo na entrega de conteúdo (D). A baixa utilização da CPU torna menos provável a hipótese de falta de processamento (C). A distância até a região (A) afetaria também os demais horários. O enunciado não indica falta de espaço em disco (B).

---

### Questão 04
Qual das afirmações sobre o modelo de responsabilidade compartilhada da AWS está CORRETA?

A) A AWS é responsável por todos os dados armazenados na conta
B) O cliente delega a segurança dos dados à provedora do serviço
C) A AWS administra a nuvem e o cliente administra o que usa
D) Ambas as partes assumem a mesma responsabilidade em tudo

**Resposta: C**
**Explicação:** A AWS cuida da segurança da infraestrutura da nuvem, incluindo hardware, rede e hipervisor. O cliente protege os dados e configura os recursos que utiliza. A divisão de responsabilidades varia conforme o serviço, por isso (D) está incorreta. As alternativas (A) e (B) atribuem à AWS tarefas que cabem ao cliente.

---

### Questão 05
Uma empresa de varejo precisa processar imagens de catálogo por 20 horas. O trabalho pode ser interrompido e retomado, e a empresa aceita esperar até 6 horas pelo início do processamento. Qual opção é a mais econômica?

A) Instâncias On-Demand com escalabilidade automática
B) Instâncias Spot com checkpoint da fila a cada 5 minutos
C) Instâncias reservadas por 3 anos com pagamento antecipado
D) Usar hosts dedicados com instâncias reservadas

**Resposta: B**
**Explicação:** As instâncias Spot permitem aproveitar a capacidade ociosa do EC2 com desconto. Os pontos de verificação a cada cinco minutos permitem retomar o processamento após uma interrupção. Hosts dedicados (D) e compromissos de três anos (C) são desnecessários para essa tarefa temporária. As instâncias sob demanda (A) não aproveitam a tolerância a interrupções.

---

### Questão 06
Uma equipe precisa executar 40 tarefas de processamento de imagens. Cada tarefa dura cerca de 15 minutos, e a demanda varia muito ao longo do dia. Qual serviço dispensa o provisionamento de servidores e cobra pelo tempo de execução?

A) Amazon EC2 com Auto Scaling
B) Amazon S3 com versionamento
C) AWS Lambda com concorrência configurada
D) Amazon ECS com service autoscaling

**Resposta: C**
**Explicação:** Lambda executa tarefas orientadas a eventos sem gerenciar servidores, cobrando por GB-segundo de execução, o que se ajusta bem a trabalho com picos. (A) ainda exige gerenciar instâncias, mesmo com auto scaling. (B) é armazenamento. (D) também exige manter um cluster e o custo segue ligado à capacidade provisionada.

---

### Questão 07
Qual pilar do AWS Well-Architected Framework trata da capacidade de recuperar o serviço após falhas e de sustentar a operação conforme a demanda?

A) Eficiência de Desempenho
B) Excelência Operacional
C) Confiabilidade
D) Otimização de Custos

**Resposta: C**
**Explicação:** Confiabilidade cobre a recuperação de falhas e a capacidade de atender à demanda de forma consistente. (B) Excelência Operacional trata de rodar, observar e melhorar processos. (A) trata de uso eficiente de recursos computacionais. (D) trata de gasto.

---

### Questão 08
Uma empresa quer a menor latência possível para usuários na Ásia e na Europa, servindo arquivos estáticos. Qual opção atende melhor a esse requisito?

A) Criar uma instância EC2 grande na região us-east-1
B) Ativar o CloudFront e apontar o domínio para a distribuição
C) Copiar os arquivos manualmente entre buckets em duas regiões
D) Habilitar o Amazon EBS com volumes gp3 nas instâncias

**Resposta: B**
**Explicação:** O CloudFront usa a rede de borda da AWS para entregar o conteúdo a partir de pontos próximos ao usuário, reduzindo a latência sem exigir sincronização manual. (A) centraliza o tráfego em um único ponto. (C) resolve disponibilidade, não latência, e exige manutenção manual. (D) melhora desempenho de disco, não de entrega pela internet.

---

### Questão 09
A AWS mede disponibilidade de um serviço gerenciado por meio de:

A) Do percentual de tempo em que o serviço responde conforme o SLA
B) Do número médio de requisições atendidas por segundo
C) Do tempo médio de resposta de uma requisição em milissegundos
D) Do percentual de recursos de CPU Ms alocados sem uso

**Resposta: A**
**Explicação:** Disponibilidade é a proporção de tempo em que o serviço está operacional dentro do que o SLA define. (C) descreve latência, uma métrica diferente. (B) descreve throughput. (D) não tem relação com disponibilidade do serviço.

---

### Questão 10
Qual das afirmações sobre a infraestrutura como código é FALSA?

A) Permite revisar mudanças de infraestrutura antes de aplicá-las
B) Reproduz o mesmo ambiente a partir de um template versionado
C) Substitui a necessidade de qualquer monitoramento após a implantação
D) Reduz erros manuais de configuração em implantações repetidas

**Resposta: C**
**Explicação:** IaC automatiza a criação, não a operação. O ambiente continua precisando de observabilidade, alarmes e ajustes. (A), (B) e (D) descrevem benefícios reais de IaC.

---

### Questão 11
Uma startup precisa validar uma ideia de negócio com o menor investimento possível, sem compromisso de prazo. Qual modelo de compromisso de custo se aplica?

A) Instâncias reservadas com pagamento parcial antecipado
B) Savings Plans de três anos para workloads estáveis
C) Instâncias Spot para componentes que toleram interrupção
D) Contrato de compromisso de gasto com a AWS

**Resposta: C**
**Explicação:** Sem compromisso de prazo, Spot usa capacidade ociosa sem compromisso contratual e sem investimento inicial relevante. (A) e (B) exigem compromisso de 1 a 3 anos. (D) exige compromisso de gasto, que é exatamente o que a startup quer evitar.

---

### Questão 12
Um arquiteto quer que um serviço interno continue disponível mesmo se uma instância específica falhar. Qualrequirement AWS atende a esse objetivo?

A) Uma instância EC2 com volume EBS anexado
B) Um RDS Single-AZ com backup diário habilitado
C) Um RDS Multi-AZ com failover automático
D) Uma instância EC2 com escalabilidade automática em uma AZ

**Resposta: C**
**Explicação:** Multi-AZ mantém uma réplica sincronizada em outra zona e promove automaticamente em caso de falha, atendendo a disponibilidade continua. (B) O backup diário não garante disponibilidade, apenas recuperação posterior. (D) A auto scaling atua por demanda, não por indisponibilidade de instância, e em uma única zona.

---

## DOMÍNIO 2: Security and Compliance (30%)

### Questão 13
Uma empresa quer que seus desenvolvedores criem recursos na AWS sem poder alterar políticas de IAM nem acessar outros ambientes. Qual opção atende a essa separação?

A) Criar uma conta AWS por desenvolvedor sem restrições adicionais
B) Criar papéis IAM com permissões específicas e concedê-los via grupo
C) Compartilhar o usuário raiz com todos os desenvolvedores da equipe
D) Conceder acesso total e restringir com políticas de firewall

**Resposta: B**
**Explicação:** Papéis com permissões específicas, atribuídos por grupo, limitam o escopo de ação de cada pessoa e podem impedir alteração das próprias políticas. (C) é o pior cenário possível. (A) e (D) não limitam privilege de verdade - firewall não restringe ações de API.

---

### Questão 14
Uma aplicação em EC2 precisa escrever no S3. Qual o modo mais seguro de conceder acesso?

A) Incluir as chaves de acesso da conta na imagem da máquina
B) Criar um papel IAM para a instância e anexá-lo a ela
C) Liberar o bucket publicamente e restringir por IP
D) Compartilhar as credenciais do usuário raiz com a aplicação

**Resposta: B**
**Explicação:** O papel de instância dá credenciais temporárias com rotação automática via CloudTrail, sem segredo estático na imagem. (A) e (D) vazam credenciais permanentes e são o que se deve evitar. (C) depende de IP, que muda e não é controle de acesso real.

---

### Questão 15
Uma empresa precisa que usuários internos usem MFA no console e na AWS CLI. Qual recurso atende a isso?

A) Criptografia de volumes EBS com chave do KMS
B) Políticas de endpoint do VPC Endpoint
C) Identidades federadas com MFA condicional
D) Grupos de segurança com regras de saída restritas

**Resposta: C**
**Explicação:** MFA condicional em identidades federadas exige o segundo fator no momento do login, tanto no console quanto na CLI. (A) protege dados em repouso, não o acesso. (B) controla tráfego de rede. (D) também e controle de rede.

---

### Questão 16
Qual das afirmações sobre o AWS Organizations está CORRETA?

A) Ele substitui o AWS Control Tower na criação de contas
B) Ele permite a governança centralizada de várias contas da organização
C) Ele distribui o tráfego entre várias contas da organização
D) Ele consolida todos os custos em um único boleto da AWS

**Resposta: B**
**Explicação:** O Organizations centraliza o gerenciamento de várias contas, permitindo aplicar políticas de controle de serviço, tags e políticas de IAM em lote. (C) é o papel de um balanceador. (D) existe consolidação de fatura, mas não é a função do serviço. (A) são complementares, não substitutos.

---

### Questão 17
Uma empresa quer imobilizar as versões 5, 6 e 7 do seu S3 por 7 anos contra exclusão acidental ou maliciosa. Qual recurso é o mais adequado?

A) Marcar os objetos com o S3 Object Lock em modo de compliance
B) Configurar o versionamento do bucket e limpar versões antigas
C) Habilitar o Server Side Encryption com chave do KMS
D) Criar uma cópia dos buckets em outra conta da organização

**Resposta: A**
**Explicação:** O Object Lock em modo de compliance impede a exclusão até mesmo pelo proprietário da conta dentro do prazo retido. (B) não impede exclusão de versão atual e depende de processo manual. (C) protege confidencialidade, não integridade temporal. (D) cria cópia, mas a original continua excluível.

---

### Questão 18
Qual serviço monitora e classifica continuamente dados sensíveis em buckets S3 para detectar exposição acidental?

A) AWS GuardDuty
B) Amazon Inspector
C) Amazon Macie
D) AWS Security Hub

**Resposta: C**
**Explicação:** O Macie usa aprendizado automatizado para descobrir dados sensíveis e classificar o uso de dados sensíveis, com alertas de exposição. (A) O GuardDuty detecta atividade maliciosa na conta. (B) O Inspector avalia vulnerabilidades em workloads. (D) O Security Hub agrega alertas de vários serviços.

---

### Questão 19
Um alerta de segurança indica credenciais de acesso usadas de uma região que a empresa não utiliza. Qual serviço detectou esse padrão?

A) AWS Config
B) AWS Trusted Advisor
C) AWS CloudTrail
D) Amazon GuardDuty

**Resposta: D**
**Explicação:** O GuardDuty correlaciona sinais de ameaça, como uso de credenciais em regiões não confiáveis, e gera achados de Possible Credential Exfiltration. (C) O CloudTrail é a fonte da informação, mas não classifica como ameaça. (A) e (B) auditam configuração e otimização.

---

### Questão 20
Uma empresa precisa de auditoria de quais políticas de bucket estão violando um padrão interno. Qual serviço atende a isso?

A) AWS Config com regras de conformidade avaliadas
B) Amazon CloudWatch com alarms de BytesDownloaded
C) AWS Shield Advanced com regras de mitigação
D) Amazon S3 Inventory com classes de armazenamento

**Resposta: A**
**Explicação:** O Config avalia continuamente a configuração dos recursos contra regras definidas e sinaliza desvios, podendo corrigir automaticamente. (B) alerta sobre volume, não sobre política. (C) trata de DDoS. (D) é relatório de inventário, não de conformidade.

---

### Questão 21
Um desenvolvedor precisa consultar somente os buckets com o prefixo "relatorios/". Qual solução segue o princípio do menor privilégio?

A) Conceder s3:GetObject em todos os recursos da conta
B) Conceder acesso restrito aos recursos que correspondem ao prefixo
C) Conceder s3:* em todos os buckets da organização
D) Compartilhar o usuário administrador com o desenvolvedor

**Resposta: B**
**Explicação:** Restringir o recurso ao prefixo entrega exatamente o que a tarefa exige, negando o resto por padrão. (A) e (C) dão acesso amplo demais. (D) concede privilege total e não é menor privilégio.

---

### Questão 22
Qual dos casos abaixo é responsabilidade do CLIENTE no modelo de responsabilidade compartilhada?

A) Disponibilidade física dos racks do data center
B) Patches do sistema operacional da instância EC2
C) Criptografia do tráfego entre a AWS é a internet
D) Isolamento físico entre data centers

**Resposta: B**
**Explicação:** Em EC2 o cliente administra o sistema operacional, incluindo patches, firewall do host e conta do sistema. (A) e (D) são da AWS. (C) é ambígua: TLS entre cliente e AWS é responsabilidade de quem implementa a chamada.

---

### Questão 23
Uma empresa quer impedir que um bucket fique público por engano. Qual combinação é a mais efetiva?

A) Bloquear todo o acesso público no nível da conta e no bucket
B) Desativar o versionamento e confiar na revisão manual
C) Usar uma chave KMS compartilhada entre todos os buckets
D) Configurar o CloudFront sem origem direta do S3

**Resposta: A**
**Explicação:** As configurações de acesso público no nível da conta e do bucket são o controle que impede a exposição; as demais opções não tratam do problema. (D) ainda permite acesso direto ao S3.

---

### Questão 24
Qual das afirmações sobre criptografia na AWS está FALSA?

A) O AWS KMS permite criptografar dados em trânsito e em repouso
B) O TLS protege dados em trânsito entre o cliente e o serviço
C) A criptografia em repouso é aplicada somente a volumes EBS
D) O S3, o EBS e o RDS oferecem criptografia em repouso

**Resposta: C**
**Explicação:** A criptografia em repouso existe em S3, EBS, RDS, DynamoDB e na maioria dos serviços com dado persistido; ela não é exclusiva do EBS. (A) e (B) descrevem usos corretos.

---

### Questão 25
Uma empresa precisa de evidências de que a AWS atende à ISO 27001 para um auditor externo. Qual serviço fornece isso?

A) AWS Audit Manager
B) AWS Artifact
C) AWS Trusted Advisor
D) AWS Config Advanced

**Resposta: B**
**Explicação:** O Artifact disponibiliza relatórios de conformidade e certificações como ISO, SOC e PCI, assinados pela AWS e aceitáveis em auditoria. (A) O Audit Manager gera evidências de um processo interno, não substitui os relatórios da AWS. (C) e (D) são de configuração e recomendação.

---

### Questão 26
Um time precisa acessar recursos entre duas contas AWS mantendo as políticas de cada conta separadas. Qual opção atende a isso?

A) Compartilhar o mesmo usuário IAM nas duas contas
B) Usar papéis entre contas assumidos por cada conta
C) Criar um único grupo de segurança compartilhado
D) Usar a mesma chave de API com escopo global

**Resposta: B**
**Explicação:** Papéis entre contas permitem a cada conta manter suas próprias políticas enquanto a outra conta assume um papel limitado. (A) e (D) misturam identidades, o que impede revogar acesso de forma independente. (C) não se aplica a identidade entre contas.

---

### Questão 27
Qual das opções é uma prática de segurança inadequada na AWS?

A) Conceder acesso via grupo IAM em vez de usuário individual
B) Auditar acessos periodicamente com o AWS CloudTrail
C) Manter a conta root sem uso e com MFA habilitado
D) Compartilhar uma chave de acesso entre aplicações distintas

**Resposta: D**
**Explicação:** Compartilhar chave de acesso impede revogação independente, complica a atribuição de responsabilidade e dificulta a rotação. (A), (B) e (C) são recomendações válidas.

---

## DOMÍNIO 3: Cloud Technology and Services (34%)

### Questão 28
Uma aplicação precisa de armazenamento de objetos acessado por aplicações em várias regiões, com acesso restrito por identidade. Qual serviço atende a isso?

A) Amazon EBS
B) Amazon S3
C) Amazon EFS
D) Amazon EBS Multi-Attach

**Resposta: B**
**Explicação:** O S3 é o armazenamento de objetos com controle de acesso por identidade, replicação entre regiões e alta durabilidade. (A) e (C) são armazenamento de bloco e de arquivos ligados à instância. (D) é um recurso de volume de bloco, não de objetos.

---

### Questão 29
Qual é a principal diferença entre Amazon S3 e Amazon EBS?

A) O S3 cobra por armazenamento, o EBS cobra por IOPS
B) O S3 escala horizontalmente, o EBS se anexa a uma instância
C) O EBS é global, o S3 é restrito a uma região
D) O S3 exige conta Enterprise, o EBS aceita conta Free

**Resposta: B**
**Explicação:** O S3 não se anexa a máquinas e escala de forma independente; o EBS é um volume de bloco ligado a uma instância dentro de uma Availability Zone. (A) simplifica demais e o EBS também cobra por GB. (C) está invertido: ambos são regionais. (D) é falso.

---

### Questão 30
Uma empresa precisa de um banco relacional com patches e backups gerenciados, mantendo controle sobre o schema. Qual serviço atende a isso?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Redshift
D) Amazon ElastiCache

**Resposta: A**
**Explicação:** O RDS entrega motor relacional gerenciado com patches, backups e alta disponibilidade, mantendo o cliente responsável pelo schema e pelos dados. (B) é NoSQL. (C) é data warehouse analítico. (D) é cache em memória.

---

### Questão 31
Quando um banco relacional não atende aos requisitos de escala da empresa, qual opção substitui o DynamoDB por menor complexidade operacional?

A) Amazon ElastiCache com Redis
B) Amazon RDS com Aurora Serverless
C) Amazon Athena sobre arquivos no S3
D) Amazon Kinesis com modo provisionado

**Resposta: B**
**Explicação:** Aurora Serverless escala automaticamente o banco relacional conforme a carga, sem a complexidade de gerenciar particionamento. (A) é cache, não banco primário. (C) é consulta analítica sobre arquivos, sem transações. (D) é streaming de eventos.

---

### Questão 32
Qual é a diferença funcional entre AWS WAF e AWS Shield?

A) Ambos protegem contra DDoS e você paga pelo mesmo recurso
B) WAF filtra requisições e Shield absorve ataques volumétricos
C) Shield filtra por IP e WAF filtra por camada de aplicação
D) WAF gerencia chaves e Shield gerencia o balanceamento

**Resposta: B**
**Explicação:** WAF é uma camada de filtragem de requisições baseada em regras, enquanto Shield absorve volumétricos e inclui proteção gerenciada contra DDoS. (C) inverte as camadas. (D) não corresponde a nenhum dos dois serviços.

---

### Questão 33
Uma aplicação precisa de execução de funções disparadas por eventos, sem servidor para gerenciar. Qual modelo de precificação se aplica?

A) Cobrar por GB-segundo de tempo de execução
B) Cobrar uma mensalidade fixa por função implantada
C) Cobrar por instância reservada, independentemente do uso
D) Cobrar por tráfego de entrada na região

**Resposta: A**
**Explicação:** O Lambda cobra apenas pelo tempo de execução e memória alocada, em blocos de GB-segundo, sem custo quando ocioso. (B) e (C) correspondem a outros modelos. (D) descreve cobrança de rede.

---

### Questão 34
Um time precisa executar contêineres sem gerenciar o orquestrador. Qual serviço de orquestração gerenciada atende a isso?

A) Amazon ECS com Fargate
B) EC2 Self-Service com AMI customizada
C) Amazon EKS sem gerenciar o cluster
D) AWS Batch em fila de prioridade

**Resposta: A**
**Explicação:** O ECS com Fargate é a opção gerenciada em que você administra apenas os contêineres, sem provisionar servidores. (B) não é orquestrador. (C) descreve um serviço que exige gerenciar o cluster. (D) é processamento em lote, não orquestração contínua.

---

### Questão 35
Qual serviço resolve distribuição geográfica com roteamento DNS e baixa latência para o usuário final?

A) Amazon Route 53
B) AWS Global Accelerator com listener UDP
C) Elastic Load Balancing em modo Application
D) Amazon CloudFront com origem em EC2

**Resposta: A**
**Explicação:** O Route 53 combina resolução DNS com roteamento baseado em latência, localização e saúde dos destinos. (B) é aceleração estática, sem DNS próprio. (C) é balanceamento, não resolução de nomes. (D) é CDN de conteúdo, com papel diferente.

---

### Questão 36
Um workload precisa de acesso a dados compartilhados entre dezenas de instâncias EC2, com baixa latência e protocolo POSIX. Qual serviço atende a isso?

A) Amazon EBS
B) Amazon EFS
C) Amazon S3 com sítio único
D) Amazon EBS com io2

**Resposta: B**
**Explicação:** O EFS é um sistema de arquivos de rede que pode ser montado por várias instâncias simultaneamente e oferece semântica de arquivos. (A) e (D) são volumes de bloco que se anexam a uma instância por vez. (C) é armazenamento de objetos, sem semântica de arquivo.

---

### Questão 37
Qual das afirmações sobre AWS Lambda está CORRETA?

A) Ela exige uma instância sempre ativa para executar as funções
B) Ela cobra pela memória reservada mesmo sem execução
C) Ela suporta funções de até 15 minutos de duração máxima
D) Ela permite apenas linguagens compiladas, sem interpretadas

**Resposta: C**
**Explicação:** O tempo máximo de execução por requisição no Lambda é de 15 minutos. (A) é falso: e serverless. (B) é falso: sem execução, sem cobrança. (D) é falso: Python e Node.js são interpretados e suportados.

---

### Questão 38
Uma empresa quer auditar quem fez cada alteração de configuração, incluindo as feitas pelo console. Qual serviço registra isso?

A) AWS CloudTrail
B) Amazon CloudWatch Logs
C) AWS Config
D) AWS X-Ray

**Resposta: A**
**Explicação:** O CloudTrail registra chamadas de API, incluindo as feitas pelo console, com identidade, hora, origem e recurso afetado. (B) é o armazenamento de logs, não o registro de ações. (C) guarda o estado da configuração, não o histórico de quem alterou. (D) rastreia requisições em distributed tracing.

---

### Questão 39
Qual é a diferença entre AWS CloudWatch Logs e AWS CloudWatch Metrics?

A) Logs guardam eventos e metrics são valores numéricos no tempo
B) Logs só aceitam JSON e metrics só aceitam CSV
C) Metrics exigem agente e Logs não exigem nenhuma integração
D) Logs substituem metrics em painel de monitoramento

**Resposta: A**
**Explicação:** Logs são registros temporais de eventos; metrics são medidas numéricas agregadas por janela de tempo. (B) e (C) são falsas: ambos suportam vários formatos e coleta flexível. (D) são complementares.

---

### Questão 40
Uma aplicação em RDS apresenta conexões excedentes no máximo. Qual alteração tem o efeito mais direto no limite de conexões?

A) Aumentar a classe da instância do RDS
B) Elevar o parâmetro max_connections e provisionar mais capacidade
C) Ativar o Auto Scaling no RDS sem ajuste de parâmetro
D) Habilitar o RDS Proxy com pool de conexão

**Resposta: D**
**Explicação:** O RDS Proxy faz pool de conexão, permitindo que muitas conexões de aplicação compartilhem um número menor de conexões reais no banco. (B) também ajuda, mas exige mudar parâmetros e acompanhar o limite de memória. (A) e (C) não alteram diretamente o limite de conexões.

---

### Questão 41
Qual caso de uso se ajusta melhor ao Amazon SQS, e não ao Amazon SNS?

A) Enviar a mesma mensagem para assinantes de vários tópicos
B) Desacoplar componentes que processam tarefas com velocidade diferente
C) Notificar usuários por e-mail em tempo quase real
D) Fazer fan-out de eventos para vários consumidores

**Resposta: B**
**Explicação:** O SQS é um serviço de filas: armazena a mensagem até que um consumidor a processe, aliviando picos e desacoplando ritmos. (A), (C) e (D) são casos de assinatura e fan-out, que correspondem ao SNS. (A) e (D) são essencialmente o mesmo padrão de publicação.

---

### Questão 42
Qual das afirmações sobre AWS Trusted Advisor e AWS Config está FALSA?

A) Trusted Advisor recomenda otimizações de custo e desempenho
B) Config pode avaliar regras de conformidade continuamente
C) Trusted Advisor exibe recomendações que exigem ação humana
D) Config detecta uso malicioso de credenciais na conta

**Resposta: D**
**Explicação:** A detecção de uso malicioso de credenciais é feita pelo GuardDuty, não pelo Config, que avalia configuração em vez de ameaças. (A), (B) e (C) descrevem os dois serviços corretamente.

---

### Questão 43
Qual é o propósito do AWS Elastic Disaster Recovery?

A) Fazer backup de um banco relacional em uma região
B) Gerenciar a distribuição global de DNS para o site
C) Orquestrar migração de servidores para a nuvem
D) Otimizar consultas em um data warehouse

**Resposta: A**
**Explicação:** O Elastic Disaster Recovery é um conjunto de recursos de recuperação para bancos de dados relacionais, com replicação, point-in-time recovery e criação de clones. (B) é Route 53. (C) é CloudEndure Migration. (D) é Redshift.

---

### Questão 44
Um desenvolvedor quer que o pipeline de CI/CD suba a infraestrutura de forma reprodutível. Qual serviço atende a isso?

A) AWS CloudFormation
B) AWS Elastic Beanstalk
C) AWS CodeStar Connections
D) Amazon EventBridge

**Resposta: A**
**Explicação:** O CloudFormation provisiona infraestrutura a partir de templates versionados, tornando a execução reprodutível e revisável. (B) faz deploy de aplicação sem gerenciar a infraestrutura subjacente. (C) integra repositórios git. (D) roteia eventos entre serviços.

---

### Questão 45
Qual é a diferença entre AWS Global Accelerator e Amazon CloudFront?

A) Global Accelerator é para JOGOS, CloudFront é para sites
B) Global Accelerator aceita endereços IP estáticos como origem
C) CloudFront acelera a entrega de conteúdo e o Global Accelerator é para aplicações
D) Ambos usam exclusivamente o protocolo HTTP na borda

**Resposta: C**
**Explicação:** O Global Accelerator é voltado à aceleração de aplicações, com IPs estáticos, e funciona com TCP, UDP e HTTP. O CloudFront é uma rede de distribuição de conteúdo com foco em HTTP. (D) é falso: o Global Accelerator também trata TCP e UDP.

---

### Questão 46
Qual das afirmações sobre AWS Secrets Manager está CORRETA?

A) Ele é um substituto do AWS KMS para criptografar volumes
B) Ele armazena e rotaciona segredos de aplicação de forma automática
C) Ele substitui o CloudWatch Logs em logging de auditoria
D) Ele obrigatoriamente armazena senhas em texto claro

**Resposta: B**
**Explicação:** Secrets Manager centraliza credenciais de aplicação, suporta rotação automática e integração com RDS. (A) e (C) são falsas: não substitui KMS nem CloudWatch. (D) é falsa: os segredos são criptografados em repouso.

---

### Questão 47
Qual é o propósito das AWS Network ACLs em relação aos security groups?

A) São aplicados na mesma camada, apenas mais rápidas
B) São subnet-level, stateful e permitem negação explícita
C) São network-wide, stateful e permitem negação explícita
D) Substituem os security groups em todas as instâncias

**Resposta: B**
**Explicação:** Network ACLs são aplicadas a subnet, são stateless e suportam negação explícita e ordenação de regras. Security groups são stateful, a nível de instância ou ENI. (A), (C) e (D) descrevem o modelo errado.

---

### Questão 48
Uma empresa quer mover petabytes de dados do data center para a AWS com o menor tempo possível. Qual opção atende a isso?

A) AWS DataSync sobre a internet
B) AWS Snowball com dispositivos físicos
C) AWS Direct Connect com 10 Gbps
D) AWS Storage Gateway com gateway de fita

**Resposta: B**
**Explicação:** O Snowball envia dispositivos físicos até a região, aproveitando a velocidade do transporte, dominando qualquer transferência de rede. (C) é mais rápido que (A), mas muito mais lento que transporte físico. (D) usa fita, o que exige acesso físico no local.

---

### Questão 49
Qual serviço AWS permite que o usuário decodifique uma mensagem encriptada com a chave pública de uma empresa?

A) AWS KMS
B) AWS Secrets Manager
C) AWS Certificate Manager
D) AWS CloudHSM

**Resposta: A**
**Explicação:** O KMS suporta pares de chaves assimétricas, permitindo encriptar com a chave pública da empresa e decodificar com a privada. (B) é para segredos. (C) gerencia certificados X.509. (D) é um hardware security module dedicado.

---

### Questão 50
Qual dos serviços abaixo tem operação SERVERLESS por definição?

A) Amazon Redshift
B) Amazon Aurora
C) AWS Lambda
D) Amazon S3

**Resposta: C**
**Explicação:** Lambda é serverless: o cliente não gerencia servidor, capacidade nem sistema operacional. (A) e (B) exigem um cluster de banco provisionado. (D) é um serviço gerenciado, mas de armazenamento, não de execução.

---

## DOMÍNIO 4: Billing, Pricing, and Support (12%)

### Questão 51
Qual é a diferença entre AWS Budgets e AWS Cost Explorer?

A) O AWS Budgets emite alertas e o Cost Explorer permite visualizar e analisar os custos
B) Budgets analisa e Cost Explorer executa
C) Ambos geram o mesmo relatório
D) Budgets é gratuito e Cost Explorer é pago

**Resposta: A**
**Explicação:** Budgets define orçamento e dispara alertas; Cost Explorer visualiza, agrupa e projeta custos. (B) inverte as funções. (C) são recursos complementares. (D) é falso: ambos fazem parte da camada de custo sem custo adicional.

---

### Questão 52
Qual ferramenta deve ser usada para estimar o custo de uma migração antes de construir a arquitetura?

A) AWS Cost and Usage Report
B) AWS Trusted Advisor
C) AWS Pricing Calculator
D) AWS Compute Optimizer

**Resposta: C**
**Explicação:** O Pricing Calculator estima custo por workload antes do provisionamento. (A) é um relatório de uso real, útil para análise pós-implantação. (D) recomenda tamanhos de instância após observar o uso.

---

### Questão 53
Uma empresa com previsão de demanda estável e continua ao longo de três anos quer reduzir o custo de EC2. Qual opção oferece o maior desconto sustentado?

A) Instâncias On-Demand com compromisso none
B) Savings Plans de três anos para compute
C) Instâncias Spot com capacidade reservada
D) Instâncias reservadas de um ano para o S3

**Resposta: B**
**Explicação:** Savings Plans de três anos trocam compromisso de uso por desconto maior e se ajustam a uma família de serviços. (A) não tem desconto. (C) Spot não é garantido e não combina com previsão estável. (D) instância reservada de S3 não existe: RDS é o alvo típico.

---

### Questão 54
Qual é a definição correta do AWS Free Tier?

A) Acesso a todos os serviços sem limite por 12 meses
B) Serviços com limites de uso, incluindo sempre gratuito e por 12 meses
C) Créditos mensais renováveis enquanto a conta existir
D) Desconto automático aplicado a todo serviço de consumo

**Resposta: B**
**Explicação:** O Free Tier combina três categorias: sempre gratuito, 12 meses e créditos de teste, todas com limites de uso definidos. (A) e (C) descrevem acesso irrestrito, o que não existe. (D) confunde com desconto comercial.

---

### Questão 55
Uma empresa de ecommerce sofre com custos imprevisíveis após o Black Friday. Qual opção AWS reduz esse risco?

A) Reduzir todas as instâncias On-Demand para Spot
B) Configurar AWS Budgets com alertas de custo
C) Migrar o banco de dados para o DynamoDB on-demand
D) Ativar o AWS Cost Explorer Forecasts

**Resposta: B**
**Explicação:** Budgets com alertas detectam desvios de gasto em tempo real e permitem agir antes que a conta dispare. (D) é analítico, avisa depois. (A) e (C) são mudanças de arquitetura, não de controle de custo.

---

### Questão 56
Um cliente usa recursos fora do horário comercial e percebeu que a conta subiu. Qual é a ação recomendada para a curto prazo?

A) Migrar recursos ociosos para instâncias reservadas
B) Reduzir todas as instâncias Spot para Spot
C) Encerrar recursos não utilizados e agendar desligamento
D) Contatar o suporte para obter desconto

**Resposta: C**
**Explicação:** Encerrar recursos ociosos e agendar o desligamento de ambientes fora do horário elimina o gasto parado imediatamente. (A) e (B) são recomendações para workloads de produção, não para ociosidade. (D) não é uma ação de redução imediata.

---

### Questão 57
Qual dos serviços de suporte da AWS é gratuito, mas NAO oferece atendimento por telefone?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Básico

**Resposta: D**
**Explicação:** O suporte Básico é gratuito, com documentação e fóruns, sem atendimento por telefone. (A) Developer é pago e ainda sem telefone. (B) e (C) oferecem atendimento 24/7 por telefone.

---

### Questão 58
Um cliente precisa de tempo de resposta garantido de menos de 15 minutos para incidentes críticos de produção. Qual plano atende a esse requisito?

A) Suporte Básico
B) Suporte Developer
C) Suporte Business
D) Nenhum plano garante tempo de resposta

**Resposta: C**
**Explicação:** O Business oferece acesso 24/7 por telefone, chat e e-mail, com tempo de resposta de até 1 hora, sendo o plano que cobre o requisito. (A) e (B) são restritos. (D) é falso: os planos pagos trazem SLA de resposta.

---

### Questão 59
Qual é a finalidade do AWS Organizations em um contexto de custos?

A) Consolidar o uso de Savings Plans entre contas
B) Aplicar orçamentos e políticas de custo de forma centralizada
C) Otimizar o tamanho das instâncias automaticamente
D) Enviar notificações de custo por e-mail

**Resposta: B**
**Explicação:** O Organizations permite definir orçamentos e políticas de governança de custo aplicados a todas as contas-membro. (A) e (D) são recursos de outros serviços. (C) é o Compute Optimizer.

---

### Questão 60
Qual é a diferença entre AWS Organizations e AWS Control Tower?

A) Organizations é mais antigo e ambas fazem o mesmo
B) Organizations agrupa contas e Control Tower as governa com guardrails
C) Control Tower agrupa e Organizations aplica IAM
D) Organizations substitui o Control Tower em toda situação

**Resposta: B**
**Explicação:** Organizations organiza e consolida as contas; Control Tower aplica regras de governança e padrões de conta em cima dessas contas. (A) e (D) são falsas. (C) inverte os papéis.

---

### Questão 61
Um cliente quer reduzir custos. Qual é a recomendação mais adequada?

A) Ativar o Amazon CloudFront para reduzir a banda
B) Reduzir a taxa de replicação de dados do S3
C) Fechar recursos ociosos e usar instâncias Spot quando tolerante
D) Migrar para o serviço mais barato em todos os cenários

**Resposta: C**
**Explicação:** A economia vem de eliminar desperdício: encerrar o que não é usado e usar capacidade de menor preço quando o trabalho tolera interrupção. (A) e (D) são genéricas e não garantem economia. (B) pode comprometer a resiliência sem economia relevante.

---

### Questão 62
Qual o AWS Compute Optimizer e sua principal função?

A) Recomendar o tamanho ótimo de instância com base no uso real
B) Corrigir automaticamente a configuração fora de conformidade
C) Alertar quando o orçamento do mês é excedido
D) Distribuir o tráfego entre instâncias em múltiplas regiões

**Resposta: A**
**Explicação:** O Compute Optimizer analisa métricas de uso e recomenda família e tamanho de instância com melhor custo-benefício. (B) é o AWS Config. (C) é o Budgets. (D) é o balanceamento global.

---

### Questão 63
Qual das afirmações sobre AWS Marketplace é FALSA?

A) Permite comprar software de terceiros e executar na sua conta
B) Oferece produtos open-source e comerciais de terceiros
C) Oferece cobranças consolidada na fatura da AWS
D) Substitui a AWS Organizations na governança de contas

**Resposta: D**
**Explicação:** Marketplace e catálogo comercial; não substitui a governança de contas, que é função do Organizations e do Control Tower. (A), (B) e (C) são corretas.

---

### Questão 64
Qual é a ação recomendada quando a empresa percebe que uma conta AWS está comprometida?

A) Apagar a conta e criar outra imediatamente
B) Desabilitar as chaves de acesso afetadas e preservar as evidências
C) Renovar todas as instâncias EC2 com o menor custo
D) Reativar a conta root para gerenciar os recursos

**Resposta: B**
**Explicação:** Desabilitar as credenciais afetadas corta o acesso do atacante e preservar as evidências do CloudTrail e do GuardDuty permite a investigação. (A) pode destruir as evidências. (C) não contém o incidente. (D) O uso de root sem necessidade agrava a exposição.

---

### Questão 65
Qual das afirmações sobre AWS Organizations, AWS Control Tower e AWS Landing Zone é CORRETA?

A) São três nomes do mesmo serviço da AWS
B) Organizations organiza e consolida, Control Tower governa, Landing Zone é um padrão
C) Landing Zone substitui Organizations em contas múltiplas
D) Control Tower substitui Landing Zone em contas únicas

**Resposta: B**
**Explicação:** Organizations organiza e consolida as contas; Control Tower aplica regras de governança; Landing Zone designa o padrão de contas, identidade, rede e governança definido para a organização. (A), (C) e (D) tratam os três como equivalentes.

---

**Pontuação para aprovação: 70% (46 acertos de 65 questões)**

---

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
