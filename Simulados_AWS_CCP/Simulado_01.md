# AWS Certified Cloud Practitioner - Simulado 01 (CLF-C02)
## Total: 65 Questoes | Tempo Recomendado: 90 minutos

---

## DOMINIO 1: Cloud Concepts (24%)

### Questao 01
Uma area de TI posiciona um sistema de arquivos que so e acessado das 8h as 18h, em dias uteis. Fora desse horario o acesso e incomodo, e o orcamento nao permite comprar hardware. Qual opcao melhor explica a decisao?

A) Migrar para a nuvem reduz o custo inicial de hardware
B) Ajustar a capacidade do ambiente conforme a demanda real
C) Substituir os servidores por um servico gerenciado qualquer
D) Migrar elimina a necessidade de manutencao do ambiente

**Resposta: B**
**Explicacao:** O cenario descreve elasticidade: a capacidade acompanha a demanda, cresce quando necessario e reduz quando nao. (A) trata de custo inicial, mas nao e o fatorque decide aqui - o cenario nao fala em investimento em hardware. (C) e generico demais e nao descreve o problema. (D) e falso: mesmo na nuvem, o cliente continua responsavel por patches e configuracao.

---

### Questao 02
Uma empresa migrou 40 servidores para a AWS e reduziu o tempo de manutencao agendada. Qual mudanca no modelo de operacao explica esse ganho?

A) A AWS passa a responder por patches do sistema operacional
B) Os servidores passaram a executar em hardware dedicado da AWS
C) A equipe deixou de precisar monitorar a infraestrutura fisica
D) A empresa passou a usar o modelo de responsabilidade compartilhada

**Resposta: C**
**Explicacao:** No modelo de responsabilidade compartilhada a AWS cuida do hardware, da rede fisica e do datacenter, e o cliente cuida do que roda dentro. (A) e falso: patches do SO sao responsabilidade do cliente em EC2. (B) nao tem relacao com manutencao. (D) descreve a causa, mas nao a mudanca concreta que libera a equipe.

---

### Questao 03
Um cliente relata que a aplicacao web fica lenta em horario de pico, mas o uso de CPU dos servidores permanece em 15%. Qual e a causa mais provavel?

A) A regiao escolhida esta longe dos usuarios finais
B) O volume de armazenamento das instancias e insuficiente
C) As instancias estao subdimensionadas para a carga atual
D) A rede de entrega de conteudo nao esta bem configurada

**Resposta: D**
**Explicacao:** CPU ociosa com lentidao em horario de pico costuma indicar gargalo de entrega de conteudo ou de conexao, nao de capacidade de computacao. (C) e contradita pelos 15% de CPU. (A) poderia aumentar a latencia, mas nao produziria lentidao apenas nos picos. (B) afetaria gravacao, nao tempo de resposta web.

---

### Questao 04
Qual das afirmacoes sobre o modelo de responsabilidade compartilhada da AWS esta CORRETA?

A) A AWS e responsavel por todos os dados armazenados na conta
B) O cliente delega a seguranca dos dados a provedora do servico
C) A AWS administra a nuvem e o cliente administra o que usa
D) Ambas as partes assumem a mesma responsabilidade em tudo

**Resposta: C**
**Explicacao:** A AWS e responsavel pela seguranca DA nuvem (hardware, rede, hipervisor) e o cliente pela seguranca DOS dados e pela configuracao do que implanta. (A) e (B) inverteem o modelo. (D) ignora que a divisao varia conforme o servico contratado - em RDS gerenciado, por exemplo, a AWS applies patches do SO.

---

### Questao 05
Uma empresa de varejo precisa processar imagens de catalogo por 20 horas, sem deadline, e aceita esperar ate 6 horas. Qual combinacao e a mais economica?

A) Instancias On-Demand com escalabilidade automatica
B) Instancias Spot com checkpoint da fila a cada 5 minutos
C) Instancias reservadas por 3 anos com pagamento antecipado
D) Instancias dedicated hosts com instancia reservada

**Resposta: B**
**Explicacao:** Spot_instances custam ate 90% menos e o trabalho e tolerante a interrupcao, entao o checkpoint periodico torna a interrupcao um custo aceitavel. (A) e o mais caro por hora e nao usa o perfil do caso. (C) pressupoe compromisso de 1 ou 3 anos, o que nao combina com trabalho temporario. (D) e a opcao mais cara das quatro.

---

### Questao 06
Uma equipe precisa executar 40 tarefas de processamento de imagem, cada uma durando cerca de 15 minutos, com picos e vales acentuados ao longo do dia. Qual servico evita provisionar servidores e cobra apenas o tempo de execucao?

A) Amazon EC2 com Auto Scaling
B) Amazon S3 com versionamento
C) AWS Lambda com concorrencia configurada
D) Amazon ECS com service autoscaling

**Resposta: C**
**Explicacao:** Lambda executa tarefas orientadas a evento sem gerenciar servidores, cobrando por gb-segundo de execucao, o que se ajusta bem a trabalho com picos. (A) ainda exige gerenciar instancias, mesmo com auto scaling. (B) e armazenamento. (D) tambem exige manter um cluster e o custo segue ligado a capacidade provisionada.

---

### Questao 07
Qual pilar do AWS Well-Architected Framework trata da capacidade de recuperar o servico apos falhas e de sustentar a operacao em face da demanda?

A) Eficiencia de Desempenho
B) Excelencia Operacional
C) Confiabilidade
D) Otimizacao de Custos

**Resposta: C**
**Explicacao:** Confiabilidade cobre a recuperacao de falhas e a capacidade de atender a demanda de forma consistente. (B) Excelencia Operacional trata de rodar, observar e melhorar processos. (A) trata de uso eficiente de recursos computacionais. (D) trata de gasto.

---

### Questao 08
Uma empresa quer a menor latencia possivel para usuarios na Asia e na Europa, servindo arquivos estaticos. Qual opcao atende melhor a esse requisito?

A) Criar uma instancia EC2 grande na regiao us-east-1
B) Ativar o CloudFront e apontar o dominio para a distribuicao
C) Copiar os arquivos manualmente entre buckets em duas regioes
D) Habilitar o EBSGp3 com tipo de volume gp3 nas instancias

**Resposta: B**
**Explicacao:** O CloudFront usa a rede de borda da AWS para entregar o conteudo a partir de pontos proximos ao usuario, reduzindo latencia sem exigir sincronizacao manual. (A) centraliza o trafego em um unico ponto. (C) resolve disponibilidade, nao latencia, e exige manutencao manual. (D) melhora desempenho de disco, nao de entrega pela internet.

---

### Questao 09
A AWS mede disponibilidade de um servico gerenciado por meio de:

A) Do percentual de tempo em que o servico responde conforme o SLA
B) Do numero medio de requisicoes atendidas por segundo
C) Do tempo medio de resposta de uma requisicao em milissegundos
D) Do percentual de recursos de CPU Ms alocados sem uso

**Resposta: A**
**Explicacao:** Disponibilidade e a proporcao de tempo em que o servico esta operacional dentro do que o SLA define. (C) descreve latencia, uma metrica diferente. (B) descreve throughput. (D) nao tem relacao com disponibilidade do servico.

---

### Questao 10
Qual das afirmacoes sobre a infraestrutura como codigo e FALSA?

A) Permite revisar mudancas de infraestrutura antes de aplica-las
B) Reproduz o mesmo ambiente a partir de um template versionado
C) Substitui a necessidade de qualquer monitoramento apos a implantacao
D) Reduz erros manuales de configuracao em implantacoes repetidas

**Resposta: C**
**Explicacao:** IaC automatiza a criacao, nao a operacao. O ambiente continua precisando de observabilidade, alarmes e ajustes. (A), (B) e (D) descrevem beneficios reais de IaC.

---

### Questao 11
Uma startup precisa validar uma ideia de negocio com o menor investimento possivel, sem compromisso de prazo. Qual modelo de compromisso de custo se aplica?

A) Instancias reservadas com pagamento parcial antecipado
B) Savings Plans de tres anos para workloads estaveis
C) Instancias Spot para componentes que toleram interrupcao
D) Contrato de compromisso de gasto com a AWS

**Resposta: C**
**Explicacao:** Sem compromisso de prazo, Spot usa capacidade ociosa sem compromisso contratual e sem investimento inicial relevante. (A) e (B) exigem compromisso de 1 a 3 anos. (D) exige compromisso de gasto, que e exatamente o que a startup quer evitar.

---

### Questao 12
Um architecte quer que um servico interno continue disponivel mesmo se uma instancia especifica falhar. Qualrequirement AWS atende a esse objetivo?

A) Uma instancia EC2 com volume EBS anexado
B) Um RDS Single-AZ com backup diario habilitado
C) Um RDS Multi-AZ com failover automatico
D) Uma instancia EC2 com escalabilidade automatica em uma AZ

**Resposta: C**
**Explicacao:** Multi-AZ mantem uma replica sincronizada em outra zona e promove automaticamente em caso de falha, atendendo a disponibilidade continua. (B) o backup diario nao garante disponibilidade, apenas recuperacao posterior. (D) a auto scaling atua por demanda, nao por indisponibilidade de instancia, e em uma unica zona.

---

## DOMINIO 2: Security and Compliance (30%)

### Questao 13
Uma empresa quer que seus desenvolvedores criem recursos na AWS sem poder alterar politicas de IAM nem acessar outros ambientes. Qual opcao atende a essa separacao?

A) Criar uma conta AWS por desenvolvedor sem restricoes adicionais
B) Criar papeis IAM com permissões especificas e conceda-los via grupo
C) Compartilhar o usuario raiz com todos os desenvolvedores da equipe
D) Conceder acesso total e restringir com policas de firewall

**Resposta: B**
**Explicacao:** Papeis com permissoes especificas, atribuidos por grupo, limitam o escopo de acao de cada pessoa e podem impedir alteracao das proprias politicas. (C) e o pior cenario possivel. (A) e (D) nao limitam privilege de verdade - firewall nao restringe acoes de API.

---

### Questao 14
Uma aplicacao em EC2 precisa escrever no S3. Qual o modo mais seguro de conceder acesso?

A) Incluir as chaves de acesso da conta na imagem da maquina
B) Criar um papel IAM para a instancia e anexa-lo a ela
C) Liberar o bucket publicamente e restringir por IP
D) Compartilhar as credenciais do usuarioroot com a aplicacao

**Resposta: B**
**Explicacao:** O papel de instancia da credenciais temporarias com rotacao automatica via CloudTrail, sem segredo estatico na imagem. (A) e (D) vazam credenciais permanentes e sao o que se deve evitar. (C) depende de IP, que muda e nao e controle de acesso real.

---

### Questao 15
Uma empresa precisa que usuarios internos usem MFA no console e na AWS CLI. Qual recurso atende a isso?

A) Criptografia de volumes EBS com chave do KMS
B) Politicas de endpoint do VPC Endpoint
C) Identidades federadas com MFA condicional
D) Grupos de seguranca com regras de saida restritas

**Resposta: C**
**Explicacao:** MFA condicional em identidades federadas exige o segundo fator no momento do login, tanto no console quanto na CLI. (A) protege dados em repouso, nao o acesso. (B) controla trafego de rede. (D) tambem e controle de rede.

---

### Questao 16
Qual das afirmacoes sobre o AWS Organizations esta CORRETA?

A) Ele substitui o AWS Control Tower na criacao de contas
B) Ele permite governs centralized de varias contas da organizacao
C) Ele distribui o trafego entre varias contas da organizacao
D) Ele consolida todos os custos em um unico boleto da AWS

**Resposta: B**
**Explicacao:** O Organizations centraliza o gerenciamento de varias contas, permitindo aplicar politicas de controle de servico, tags e politicas de IAM em lote. (C) e o papel de um balanceador. (D) existe consolidacao de fatura, mas nao e a funcao do servico. (A) sao complementares, nao substitutos.

---

### Questao 17
Uma empresa quer imobilizar as versoes 5, 6 e 7 do seu S3 por 7 anos contra exclusao acidental ou maliciosa. Qual recurso e o mais adequado?

A) Marcar os objetos com o S3 Object Lock em modo de compliance
B) Configurar o versionamento do bucket e limpar versoes antigas
C) Habilitar o Server Side Encryption com chave do KMS
D) Criar uma copia dos buckets em outra conta da organizacao

**Resposta: A**
**Explicacao:** O Object Lock em modo de compliance impede a exclusao ate mesmo pelo proprietario da conta dentro do prazo retido. (B) nao impede exclusao de versao atual e depende de processo manual. (C) protege confidencialidade, nao integridade temporal. (D) cria copia, mas a original continua excluivel.

---

### Questao 18
Qual servico monitora e classifica continuamente dados sensiveis em buckets S3 para detectar exposicao acidental?

A) AWS GuardDuty
B) Amazon Inspector
C) Amazon Macie
D) AWS Security Hub

**Resposta: C**
**Explicacao:** O Macie usa aprendizado automatizado para descobrir dados sensiveis e classificar o uso de dados sensiveis, com alertas de exposicao. (A) o GuardDuty detecta atividade maliciosa na conta. (B) o Inspector avalia vulnerabilidades em workloads. (D) o Security Hub agrega alertas de varios servicos.

---

### Questao 19
Um alerta de seguranca indica credenciais de acesso usadas de uma regiao que a empresa nao utiliza. Qual servico detectou esse padrao?

A) AWS Config
B) AWS Trusted Advisor
C) AWS CloudTrail
D) Amazon GuardDuty

**Resposta: D**
**Explicacao:** O GuardDuty correlaciona sinais de ameaca, como uso de credenciais em regioes nao confiaveis, e gera achados de Possible Credential Exfiltration. (C) o CloudTrail e a fonte da informacao, mas nao classifica como ameaca. (A) e (B) auditam configuracao e otimizacao.

---

### Questao 20
Uma empresa precisa de auditoria de quais politicas de bucket estao violando um padrao interno. Qual servico atende a isso?

A) AWS Config com regras de conformidade avaliadas
B) Amazon CloudWatch com alarms de BytesDownloaded
C) AWS Shield Advanced com regras de mitigacao
D) Amazon S3 Inventory com classes de armazenamento

**Resposta: A**
**Explicacao:** O Config avalia continuamente a configuracao dos recursos contra regras definidas e sinaliza desvios, podendo corrigir automaticamente. (B) alerta sobre volume, nao sobre politica. (C) trata de DDoS. (D) e relatorio de inventario, nao de conformidade.

---

### Questao 21
Um desenvolvedor precisa consultar somente os buckets com o prefixo "relatorios/". Qual solucao segue o principio do menor privilegio?

A) Conceder s3:GetObject em todos os recursos da conta
B) Conceder acesso restrito aos recursos que correspondem ao prefixo
C) Conceder s3:* em todos os buckets da organizacao
D) Compartilhar o usuario administrador com o desenvolvedor

**Resposta: B**
**Explicacao:** Restringir o recurso ao prefixo entrega exatamente o que a tarefa exige, negando o resto por padrao. (A) e (C) dao acesso amplo demais. (D) concede privilege total e nao e menor privilegio.

---

### Questao 22
Qual dos casos abaixo e responsabilidade do CLIENTE no modelo de responsabilidade compartilhada?

A) Disponibilidade fisica dos racks do datacenter
B) Patches do sistema operacional da instancia EC2
C) Criptografia do trafego entre a AWS e a internet
D) Isolamento fisico entre datacenters

**Resposta: B**
**Explicacao:** Em EC2 o cliente administra o sistema operacional, incluindo patches, firewall do host e conta do sistema. (A) e (D) sao da AWS. (C) e ambigua: TLS entre cliente e AWS e responsabilidade de quem implementa a chamada.

---

### Questao 23
Uma empresa quer impedir que um bucket fique publico por engano. Qual combinacao e a mais efetiva?

A) Bloquear todo o acesso publico no nivel da conta e no bucket
B) Desativar o versionamento e confiar na revisao manual
C) Usar uma chave KMS compartilhada entre todos os buckets
D) Configurar o CloudFront sem origem direta do S3

**Resposta: A**
**Explicacao:** As configuracoes de acesso publico no nivel da conta e do bucket sao o controle que impede a exposicao; as demais opcoes nao tratam do problema. (D) ainda permite acesso direto ao S3.

---

### Questao 24
Qual das afirmacoes sobre criptografia na AWS esta FALSA?

A) O AWS KMS permite criptografar dados em transito e em repouso
B) O TLS protege dados em transito entre o cliente e o servico
C) A criptografia em repouso e aplicada somente a volumes EBS
D) O S3, o EBS e o RDS oferecem criptografia em repouso

**Resposta: C**
**Explicacao:** A criptografia em repouso existe em S3, EBS, RDS, DynamoDB e na maioria dos servicos com dado persistido; ela nao e exclusiva do EBS. (A) e (B) descrevem usos corretos.

---

### Questao 25
Uma empresa precisa de evidencias de que a AWS atende a ISO 27001 para um auditor externo. Qual servico fornece isso?

A) AWS Audit Manager
B) AWS Artifact
C) AWS Trusted Advisor
D) AWS Config Advanced

**Resposta: B**
**Explicacao:** O Artifact disponibiliza relatorios de conformidade e certificacoes como ISO, SOC e PCI, assinados pela AWS e aceitaveis em auditoria. (A) o Audit Manager gera evidencias de um processo interno, nao substitui os relatorios da AWS. (C) e (D) sao de configuracao e recomendacao.

---

### Questao 26
Um|time precisa acessar recursos entre duas contas AWS mantendo as politicas de cada conta separadas. Qual opcao atende a isso?

A) Compartilhar o mesmo usuario IAM nas duas contas
B) Usar papeis entre contas assumidos por cada conta
C) Criar um unico grupo de seguranca compartilhado
D) Usar a mesma chave de API com escopo global

**Resposta: B**
**Explicacao:** Papeis entre contas permitem a cada conta manter suas proprias politicas enquanto a outra conta assume um papel limitado. (A) e (D) misturam identidades, o que impede revogar acesso de forma independente. (C) nao se aplica a identidade entre contas.

---

### Questao 27
Qual das opcoes e uma pratica de seguranca inadequada na AWS?

A) Conceder acesso via grupo IAM em vez de usuario individual
B) Auditar acessos periodicamente com o AWS CloudTrail
C) Manter a conta root sem uso e com MFA habilitado
D) Compartilhar uma chave de acesso entre aplicacoes distintas

**Resposta: D**
**Explicacao:** Compartilhar chave de acesso impede revogacao independente, complica a atribuicao de responsabilidade e dificulta a rotacao. (A), (B) e (C) sao recomendacoes validas.

---

## DOMINIO 3: Cloud Technology and Services (34%)

### Questao 28
Uma aplicacao precisa de armazenamento de objetos acessado por aplicacoes em varias regioes, com acesso restrito por identidade. Qual servico atende a isso?

A) Amazon EBS
B) Amazon S3
C) Amazon EFS
D) Amazon EBS Multi-Attach

**Resposta: B**
**Explicacao:** O S3 e o armazenamento de objetos com controle de acesso por identidade, replicacao entre regioes e alta durabilidade. (A) e (C) sao armazenamento de bloco e de arquivos ligados a instancia. (D) e um recurso de volume de bloco, nao de objetos.

---

### Questao 29
Qual e a principal diferenca entre Amazon S3 e Amazon EBS?

A) O S3 cobra por armazenamento, o EBS cobra por IOPS
B) O S3 escala horizontalmente, o EBS se anexa a uma instancia
C) O EBS e global, o S3 e restrito a uma regiao
D) O S3 exige conta Enterprise, o EBS aceita conta Free

**Resposta: B**
**Explicacao:** O S3 nao se anexa a maquinas e escala de forma independente; o EBS e um volume de bloco ligado a uma instancia dentro de uma Availability Zone. (A) simplifica demais e o EBS tambem cobra por GB. (C) esta invertido: ambos sao regionais. (D) e falso.

---

### Questao 30
Uma empresa precisa de um banco relacional com patches e backups gerenciados, mantendo controle sobre o schema. Qual servico atende a isso?

A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Redshift
D) Amazon ElastiCache

**Resposta: A**
**Explicacao:** O RDS entrega motor relacional gerenciado com patches, backups e alta disponibilidade, mantendo o cliente responsavel pelo schema e pelos dados. (B) e NoSQL. (C) e data warehouse analitico. (D) e cache em memoria.

---

### Questao 31
Quando um banco relacional nao atende aos requisitos de escala da empresa, qual opcao substitui o DynamoDB por menor complexidade operacional?

A) Amazon ElastiCache com Redis
B) Amazon RDS com Aurora Serverless
C) Amazon Athena sobre arquivos no S3
D) Amazon Kinesis com modo provisionado

**Resposta: B**
**Explicacao:** Aurora Serverless escala automaticamente o banco relacional conforme a carga, sem a complexidade de gerenciar particionamento. (A) e cache, nao banco primario. (C) e consulta analitica sobre arquivos, sem transacoes. (D) e streaming de eventos.

---

### Questao 32
Qual e a diferenca funcional entre AWS WAF e AWS Shield?

A) Ambos protegem contra DDoS e voce paga pelo mesmo recurso
B) WAF filtra requisicoes e Shield absorve ataques volumetricos
C) Shield filtra por IP e WAF filtra por camada de aplicacao
D) WAF gerencia chaves e Shield gerencia o balanceamento

**Resposta: B**
**Explicacao:** WAF e uma camada de filtragem de requisicoes baseada em regras, enquanto Shield absorve volumetricos e inclui protecao gerenciada contra DDoS. (C) inverte as camadas. (D) nao corresponde a nenhum dos dois servicos.

---

### Questao 33
Uma aplicacao precisa de execucao de funcoes disparadas por eventos, sem servidor para gerenciar. Qual modelo de precificacao se aplica?

A) Cobrar por gb-segundo de tempo de execucao
B) Cobrar uma mensalidade fixa por funcao implantada
C) Cobrar por instancia reservada, independentemente do uso
D) Cobrar por trafego de entrada na regiao

**Resposta: A**
**Explicacao:** O Lambda cobra apenas pelo tempo de execucao e memoria alocada, em blocos de gb-segundo, sem custo quando ocioso. (B) e (C) correspondem a outros modelos. (D) descreve cobranca de rede.

---

### Questao 34
Um time precisa executar containers sem gerenciar o orquestrador. Qual servico de orquestracao gerenciada atende a isso?

A) Amazon ECS com Fargate
B) EC2 Self-Service com AMI customizada
C) Amazon EKS sem gerenciar o cluster
D) AWS Batch em fila de prioridade

**Resposta: A**
**Explicacao:** O ECS com Fargate e a opcao gerenciada que voce gerencia so os containers, sem provisionar servidores. (B) nao e orquestrador. (C) descreve um servico que exige gerenciar o cluster. (D) e processamento em lote, nao orquestracao contínua.

---

### Questao 35
Qual servico resolve distribuicao geografica com roteamento DNS e baixa latencia para o usuario final?

A) Amazon Route 53
B) AWS Global Accelerator com listener UDP
C) Elastic Load Balancing em modo Application
D) Amazon CloudFront com origem em EC2

**Resposta: A**
**Explicacao:** O Route 53 combina resolucao DNS com roteamento baseado em latencia, localizacao e saude dos destinos. (B) e aceleracao estatica, sem DNS proprio. (C) e balanceamento, nao resolucao de nomes. (D) e CDN de conteudo, com papel diferente.

---

### Questao 36
Um workload precisa de acesso a dados compartilhados entre dezenas de instancias EC2, com baixa latencia e protocolo POSIX. Qual servico atende a isso?

A) Amazon EBS
B) Amazon EFS
C) Amazon S3 com sitio único
D) Amazon EBS com io2

**Resposta: B**
**Explicacao:** O EFS e um sistema de arquivos de rede que pode ser montado por varias instancias simultaneamente e oferece semantica de arquivos. (A) e (D) sao volumes de bloco que se anexam a uma instancia por vez. (C) e armazenamento de objetos, sem semantica de arquivo.

---

### Questao 37
Qual das afirmacoes sobre AWS Lambda esta CORRETA?

A) Ela exige uma instancia sempre ativa para executar as funcoes
B) Ela cobra pela memoria reservada mesmo sem execucao
C) Ela suporta funcoes de ate 15 minutos de duracao maxima
D) Ela permite apenas linguagens compiladas, sem interpretadas

**Resposta: C**
**Explicacao:** O tempo maximo de execucao por requisicao no Lambda e de 15 minutos. (A) e falso: e serverless. (B) e falso: sem execucao, sem cobranca. (D) e falso: Python e Node.js sao interpretados e suportados.

---

### Questao 38
Uma empresa quer auditar quem fez cada alteracao de configuracao, incluindo as feitas pelo console. Qual servico registra isso?

A) AWS CloudTrail
B) Amazon CloudWatch Logs
C) AWS Config
D) AWS X-Ray

**Resposta: A**
**Explicacao:** O CloudTrail registra chamadas de API, incluindo as feitas pelo console, com identidade, hora, origem e recurso afetado. (B) e o armazenamento de logs, nao o registro de acoes. (C) guarda o estado da configuracao, nao o historico de quem alterou. (D) rastrea requisicoes em distributed tracing.

---

### Questao 39
Qual e a diferenca entre AWS CloudWatch Logs e AWS CloudWatch Metrics?

A) Logs guardam eventos e metrics sao valores numericos no tempo
B) Logs so aceitam JSON e metrics so aceitam CSV
C) Metrics exigem agente e Logs nao exigem nenhuma integração
D) Logs substituem metrics em painel de monitoramento

**Resposta: A**
**Explicacao:** Logs sao registros temporais de eventos; metrics sao medidas numericas agregadas por janela de tempo. (B) e (C) sao falsas: ambos suportam varios formatos e coleta flexivel. (D) sao complementares.

---

### Questao 40
Uma aplicacao em RDS apresenta conexoes excedentes no maximo. Qual alteracao tem o efeito mais direto no limite de conexoes?

A) Aumentar a classe da instancia do RDS
B) Elevar o parametro max_connections e provisionar mais capacidade
C) Ativar o Auto Scaling no RDS sem ajuste de parametro
D) Habilitar o RDS Proxy com pool de conexao

**Resposta: D**
**Explicacao:** O RDS Proxy faz pool de conexao, permitindo que muitas conexoes de aplicacao compartilhem um numero menor de conexoes reais no banco. (B) tambem ajuda, mas exige mudar parametros e acompanhar o limite de memoria. (A) e (C) nao alteram diretamente o limite de conexoes.

---

### Questao 41
Qual caso de uso se ajusta melhor ao Amazon SQS, e nao ao Amazon SNS?

A) Enviar a mesma mensagem para assinantes de varios topicos
B) Desacoplar componentes que processam tarefas com velocidade diferente
C) Notificar usuarios por e-mail em tempo quase real
D) Fazer fan-out de eventos para varios consumidores

**Resposta: B**
**Explicacao:** SQS e fila: armazena a mensagem ate que um consumidor a processe, aliviando picos e desacoplando ritmos. (A), (C) e (D) sao casos de assinatura e fan-out, que correspondem ao SNS. (A) e (D) sao essencialmente o mesmo padrao de publicacao.

---

### Questao 42
Qual das afirmacoes sobre AWS Trusted Advisor e AWS Config esta FALSA?

A) Trusted Advisor recomenda otimizacoes de custo e desempenho
B) Config pode avaliar regras de conformidade continuamente
C) Trusted Advisor exibe recomendacoes que exigem acao humana
D) Config detecta uso malicioso de credenciais na conta

**Resposta: D**
**Explicacao:** A deteccao de uso malicioso de credenciais e feita pelo GuardDuty, nao pelo Config, que avalia configuracao em vez de ameacas. (A), (B) e (C) descrevem os dois servicos corretamente.

---

### Questao 43
Qual e o proposito do AWS Elastic Disaster Recovery?

A) Fazer backup de um banco relacional em uma regiao
B) Gerenciar a distribuicao global de DNS para o site
C) Orquestrar migracao de servidores para a nuvem
D) Otimizar consultas em um data warehouse

**Resposta: A**
**Explicacao:** O Elastic Disaster Recovery e um conjunto de recursos de recuperacao para bancos de dados relacionais, com replicacao, point-in-time recovery e criacao de clones. (B) e Route 53. (C) e CloudEndure Migration. (D) e Redshift.

---

### Questao 44
Um desenvolvedor quer que o pipeline de CI/CD suba a infraestrutura de forma reprodutivel. Qual servico atende a isso?

A) AWS CloudFormation
B) AWS Elastic Beanstalk
C) AWS CodeStar Connections
D) Amazon EventBridge

**Resposta: A**
**Explicacao:** O CloudFormation provisiona infraestrutura a partir de templates versionados, tornando a execucao reprodutivel e revisavel. (B) faz deploy de aplicacao sem gerenciar a infraestrutura subjacente. (C) integra repositorios git. (D) roteia eventos entre servicos.

---

### Questao 45
Qual e a diferenca entre AWS Global Accelerator e Amazon CloudFront?

A) Global Accelerator e para JOGOS, CloudFront e para sites
B) Global Accelerator aceita enderecos IP estaticos como origem
C) CloudFront acelera a entrega de conteudo e o Global Accelerator e para aplicacoes
D) Ambos usam exclusivamente o protocolo HTTP na borda

**Resposta: C**
**Explicacao:** O Global Accelerator e voltado a aceleracao de aplicacoes, com IPs estaticos, e funciona com TCP, UDP e HTTP. O CloudFront e CDN de conteudo com foco em HTTP. (D) e falso: o Global Accelerator tambem trata TCP e UDP.

---

### Questao 46
Qual das afirmacoes sobre AWS Secrets Manager esta CORRETA?

A) Ele e um substituto do AWS KMS para criptografar volumes
B) Ele armazena e rotaciona segredos de aplicacao de forma automatica
C) Ele substitui o CloudWatch Logs em logging de auditoria
D) Ele obrigatoriamente armazena senhas em texto claro

**Resposta: B**
**Explicacao:** Secrets Manager centraliza credenciais de aplicacao, suporta rotacao automatica e integracao com RDS. (A) e (C) sao falsas: nao substitui KMS nem CloudWatch. (D) e falsa: os segredos sao criptografados em repouso.

---

### Questao 47
Qual e o proposito das AWS Network ACLs em relacao aos security groups?

A) Sao applied na mesma camada, apenas mais rapidas
B) Sao subnet-level, stateful e permitem negacao explicita
C) Sao network-wide, stateful e permitem negacao explicita
D) Substituem os security groups em todas as instancias

**Resposta: B**
**Explicacao:** Network ACLs sao aplicadas a subnet, sao stateless e suportam negao explicita e ordenacao de regras. Security groups sao stateful, a nivel de instancia ou ENI. (A), (C) e (D) descrevem o modelo errado.

---

### Questao 48
Uma empresa quer mover petabytes de dados do datacenter para a AWS com o menor tempo possivel. Qual opcao atende a isso?

A) AWS DataSync sobre a internet
B) AWS Snowball com dispositivos fisicos
C) AWS Direct Connect com 10 Gbps
D) AWS Storage Gateway com gateway de fita

**Resposta: B**
**Explicacao:** O Snowball envia dispositivos fisicos ate a regiao, aproveitando a velocidade do transporte, dominantando qualquer transferencia de rede. (C) e mais rapido que (A), mas muito mais lento que transporte fisico. (D) usa fita, o que exige acesso fisico no local.

---

### Questao 49
Qual servico AWS permite que o usuario decodifique uma mensagem encriptada com a chave publica de uma empresa?

A) AWS KMS
B) AWS Secrets Manager
C) AWS Certificate Manager
D) AWS CloudHSM

**Resposta: A**
**Explicacao:** O KMS suporta pares de chaves assimetricas, permitindo encriptar com a chave publica da empresa e decodificar com a privada. (B) e para segredos. (C) gerencia certificados X.509. (D) e um hardware security module dedicado.

---

### Questao 50
Qual dos servicos abaixo tem operacao SERVERLESS por definicao?

A) Amazon Redshift
B) Amazon Aurora
C) AWS Lambda
D) Amazon S3

**Resposta: C**
**Explicacao:** Lambda e serverless: o cliente nao gerencia servidor, capacidade nem sistema operacional. (A) e (B) exigem um cluster de banco provisionado. (D) e um servico gerenciado, mas de armazenamento, nao de execucao.

---

## DOMINIO 4: Billing, Pricing, and Support (12%)

### Questao 51
Qual e a diferenca entre AWS Budgets e AWS Cost Explorer?

A) Budgets alerta e Cost Explorer visualize e analisa
B) Budgets analisa e Cost Explorer executa
C) Ambos apuralmente o mesmo relatorio
D) Budgets e gratuito e Cost Explorer e pago

**Resposta: A**
**Explicacao:** Budgets define orcamento e dispara alertas; Cost Explorer visualiza, agrupa e projeta custos. (B) inverte as funcoes. (C) sao recursos complementares. (D) e falso: ambos fazem parte da camada de custo sem custo adicional.

---

### Questao 52
Qual ferramenta deve ser usada para estimar o custo de uma migracao antes de construir a arquitetura?

A) AWS Cost and Usage Report
B) AWS Trusted Advisor
C) AWS Pricing Calculator
D) AWS Compute Optimizer

**Resposta: C**
**Explicacao:** O Pricing Calculator estima custo por workload antes do provisionamento. (A) e um relatorio de uso real, util para analise pos-implantacao. (D) recomenda tamanhos de instancia apos observar o uso.

---

### Questao 53
Uma empresa com previsao de demanda estavel e continua ao longo de tres anos quer reduzir o custo de EC2. Qual opcao oferece o maior desconto sustentado?

A) Instancias On-Demand com compromisso none
B) Savings Plans de tres anos para compute
C) Instancias Spot com capacidade reservada
D) Instancias reservadas de um ano para o S3

**Resposta: B**
**Explicacao:** Savings Plans de tres anos trocam compromisso de uso por desconto maior e se ajustam a uma familia de servicos. (A) nao tem desconto. (C) Spot nao e garantido e nao combina com previsao estavel. (D) instancia reservada de S3 nao existe: RDS e o alvo tipico.

---

### Questao 54
Qual e a definicao correta do AWS Free Tier?

A) Acesso a todos os servicos sem limite por 12 meses
B) Servicos com limites de uso, incluindo sempre gratuito e por 12 meses
C) Creditos mensais renovaveis enquanto a conta existir
D) Desconto automatico aplicado a todo servico de consumo

**Resposta: B**
**Explicacao:** O Free Tier combina tres categorias: sempre gratuito, 12 meses e creditos de teste, todas com limites de uso definidos. (A) e (C) descrevem acesso irrestrito, o que nao existe. (D) confunde com desconto comercial.

---

### Questao 55
Uma empresa de ecommerce sofre com custos imprevisiveis apos o Black Friday. Qual opcao AWS reduz esse risco?

A) Reduzir todas as instancias On-Demand para Spot
B) Configurar AWS Budgets com alertas de custo
C) Migrar o banco de dados para o DynamoDB on-demand
D) Ativar o AWS Cost Explorer Forecasts

**Resposta: B**
**Explicacao:** Budgets com alertas detectam desvios de gasto em tempo real e permitem agir antes que a conta dispare. (D) e analitico, avisa depois. (A) e (C) sao mudancas de arquitetura, nao de controle de custo.

---

### Questao 56
Um cliente usa recursos fora do horario comercial e percebeu que a conta subiu. Qual e a acao recomendada para a curto prazo?

A) Migrar recursos ociosos para instâncias reservadas
B) Reduzir todas as instancias Spot para Spot
C) Encerrar recursos nao utilizados e agendar desligamento
D) Contatar o suporte para obter desconto

**Resposta: C**
**Explicacao:** Encerrar recursos ociosos e agendar o desligamento de ambientes fora do horario elimina o gasto parado imediatamente. (A) e (B) sao recomendacoes para workloads de producao, nao para ociosidade. (D) nao e uma acao de reducao imediata.

---

### Questao 57
Qual dos servicos de suporte da AWS e gratuito, mas NAO oferece atendimento por telefone?

A) Suporte Developer
B) Suporte Business
C) Suporte Enterprise
D) Suporte Basico

**Resposta: D**
**Explicacao:** O suporte Basico e gratuito, com documentacao e foruns, sem atendimento por telefone. (A) Developer e pago e ainda sem telefone. (B) e (C) oferecem atendimento 24/7 por telefone.

---

### Questao 58
Um cliente precisa de tempo de resposta garantido de menos de 15 minutos para incidentes criticos de producao. Qual plano atende a esse requisito?

A) Suporte Basico
B) Suporte Developer
C) Suporte Business
D) Nenhum plano garante tempo de resposta

**Resposta: C**
**Explicacao:** O Business oferece acesso 24/7 por telefone, chat e e-mail, com tempo de resposta de ate 1 hora, sendo o plano que cobre o requisito. (A) e (B) sao restritos. (D) e falso: os planos pagos trazem SLA de resposta.

---

### Questao 59
Qual e a finalidade do AWS Organizations em um contexto de custos?

A) Consolidar o uso de Savings Plans entre contas
B) Aplicar orcamentos e politicas de custo de forma centralizada
C) Otimizar o tamanho das instancias automaticamente
D) Enviar notificacoes de custo por e-mail

**Resposta: B**
**Explicacao:** O Organizations permite definir orcamentos e politicas de governanca de custo aplicados a todas as contasmember. (A) e (D) sao recursos de outros servicos. (C) e o Compute Optimizer.

---

### Questao 60
Qual e a diferenca entre AWS Organizations e AWS Control Tower?

A) Organizations e mais antigo e ambas fazem o mesmo
B) Organizations agrupa contas e Control Tower as governa com guardrails
C) Control Tower agrupa e Organizations aplica IAM
D) Organizations esubstitui o Control Tower em toda situacao

**Resposta: B**
**Explicacao:** Organizations organiza e consolida as contas; Control Tower aplica regras de governanca e padroes de conta em cima dessas contas. (A) e (D) sao falsas. (C) inverte os papeis.

---

### Questao 61
Um cliente quer reduzir custos. Qual e a recomendacao mais adequada?

A) Ativar o Amazon CloudFront para reduzir a banda
B) Reduzir a taxa de replicacao de dados do S3
C) Fechar recursos ociosos e usar instancias Spot quando tolerante
D) Migrar para o servico mais barato em todos os cenarios

**Resposta: C**
**Explicacao:** Oeconomia vem de eliminar desperdicio: encerrar o que nao e usado e usar capacidade de menor preco quando o trabalho tolera interrupcao. (A) e (D) sao genericas e nao garantem economia. (B) pode comprometer a resiliencia sem economia relevante.

---

### Questao 62
Qual o AWS Compute Optimizer e sua principal funcao?

A) Recomendar o tamanho otimo de instancia com base no uso real
B) Corrigir automaticamente a configuracao fora de conformidade
C) Alertar quando o orcamento do mes e excedido
D) Distribuir o trafego entre instancias em multiplas regioes

**Resposta: A**
**Explicacao:** O Compute Optimizer analisa metricas de uso e recomenda familia e tamanho de instancia com melhor custo-beneficio. (B) e o AWS Config. (C) e o Budgets. (D) e o balanceamento global.

---

### Questao 63

Qual das afirmacoes sobre AWS Marketplace e FALSA?

A) Permite comprar software de terceiros e executar na sua conta
B) Oferece produtos open-source e comerciais de terceiros
C) Oferece cobrancas consolidada na fatura da AWS
D) Substitui a AWS Organizations na governanca de contas

**Resposta: D**
**Explicacao:** Marketplace e catalogo comercial; nao substitui a governanca de contas, que e funcao do Organizations e do Control Tower. (A), (B) e (C) sao corretas.

---

### Questao 64
Qual e a acao recomendada quando a empresa percebe que uma conta AWS esta comprometida?

A) Apagar a conta e criar outra imediatamente
B) Desabilitar as chaves de acesso afetadas e preservar as evidencias
C) Renovar todas as instancias EC2 com o menor custo
D) Reativar a conta root para gerenciar os recursos

**Resposta: B**
**Explicacao:** Desabilitar as credenciais afetadas corta o acesso do atacante e preservar as evidencias do CloudTrail e do GuardDuty permite a investigacao. (A) pode destruir as evidencias. (C) nao contem o incidente. (D) o uso de root sem necessidade agrava a exposicao.

---

### Questao 65
Qual das afirmacoes sobre AWS Organizations, AWS Control Tower e AWS Landing Zone e CORRETA?

A) Sao tres nomes do mesmo servico da AWS
B) Organizations organiza e consolida, Control Tower governa, Landing Zone e um padrao
C) Landing Zone substitui Organizations em contas multiplas
D) Control Tower substitui Landing Zone em contas unicas

**Resposta: B**
**Explicacao:** Organizations organiza e consolida as contas; Control Tower aplica regras de governanca; Landing Zone designa o padrao de contas, identidade, rede e governanca definido para a organizacao. (A), (C) e (D) tratam os tres como equivalentes.

---

**Pontuacao para aprovacao: 70% (46 acertos de 65 questoes)**

---

*Simulado gerado para fins de estudo - AWS Certified Cloud Practitioner (CLF-C02)*
