# AWS Certified Solutions Architect - Simulado 03 (SAA-C03)
## Total: 65 Questoes | Tempo Recomendado: 130 minutos

---

## DOMINIO 1: Design Secure Architectures (30%)

### Questao 01
Uma empresa tem 3.000 instancias EC2 e 40 contas AWS, e o time de seguranca quer deteccao continua de comportamento malicioso, como mineracao de criptomoeda e comunicacao com servidores de comando e controle, sem instalar agente nas maquinas e sem coletar logs de aplicacao. Qual servico atende?

A) O Amazon Inspector, que varre as instancias em busca de vulnerabilidades conhecidas
B) O AWS Config, que avalia a configuracao dos recursos contra regras definidas pela empresa
C) O Amazon GuardDuty, que analisa CloudTrail, VPC Flow Logs e logs de DNS de forma continua
D) O AWS Security Hub, que agrega os achados dos demais servicos de seguranca da conta

**Resposta: C**
**Explicacao:** A correta e (C). O GuardDuty detecta ameaca sem agente, analisando eventos de gerenciamento do CloudTrail, registros de fluxo da VPC e consultas de DNS. (A) o Inspector procura vulnerabilidades, nao padroes de C2 ou mineracao. (B) o Config avalia configuracao, nao comportamento malicioso. (D) o Security Hub agrega achados de outros servicos, mas nao faz a deteccao sozinho.

---

### Questao 02
O time de seguranca recebe todos os dias um finding do GuardDuty de reconhecimento de porta para um scanner de vulnerabilidade interno que roda legitimamente as 2h da manha a partir de um IP conhecido. O requisito e parar o ruido sem reduzir a cobertura de deteccao e sem desligar o servico. O que fazer?

A) Criar um filtro no GuardDuty que casa com o padrao do scanner e definir a acao de arquivar o achado
B) Desabilitar o detector do GuardDuty nas contas afetadas e reabilitar quando o scan terminar
C) Trocar o GuardDuty pelo Amazon Inspector, que nao gera achados de reconhecimento de porta
D) Enviar os achados para o Security Hub e marcar todos como suprimidos manualmente

**Resposta: A**
**Explicacao:** A correta e (A). Um filtro do GuardDuty casa o padrao do scanner conhecido e arquiva o achado automaticamente, mantendo a deteccao ligada para o resto do ambiente. (B) desligar o detector abre um ponto cego. (C) trocar pelo Inspector elimina a deteccao de ameaca de rede. (D) suprimir tudo no Security Hub nao evita o ruido na origem e ainda esconde achados reais.

---

### Questao 03
Uma seguradora armazena 80 TB de documentos em buckets S3 e precisa descobrir quais objetos contem CPF, cartao de credito e dados de saude, alem de receber um alerta quando um novo objeto sensivel for gravado. O time ja usa o GuardDuty nas contas. Qual servico atende?

A) O GuardDuty, que inspeciona o conteudo dos objetos e classifica os dados sensiveis neles
B) O Amazon Macie, que descobre e classifica dados sensiveis nos buckets com aprendizado de maquina
C) O AWS Config, que grava a linha do tempo das mudancas de configuracao ocorridas em cada objeto S3
D) O Amazon Inspector, que avalia os buckets S3 contra a lista de vulnerabilidades conhecidas

**Resposta: B**
**Explicacao:** A correta e (B). O Macie usa aprendizado de maquina e identificadores gerenciados para encontrar e classificar PII em objetos S3 e alertar novos achados. (A) o GuardDuty detecta atividade suspeita, mas nao classifica dados pessoais no conteudo. (C) o Config registra mudancas de configuracao do bucket. (D) o Inspector avalia vulnerabilidade de workload, nao conteudo de PII.

---

### Questao 04
Um banco usa um formato proprio de numero de conta, com 14 digitos e um prefixo fixo, em 60 contas da organizacao. A exigencia e identificar esses numeros em 400 buckets e centralizar os achados de todas as contas em uma conta de seguranca. Qual configuracao atende?

A) Ativar o GuardDuty em todas as contas e criar uma lista de IPs confiaveis com o prefixo do banco
B) Criar uma regra do AWS Config que verifica o nome do objeto e envia o resultado por e-mail
C) Usar o Inspector para varrer os buckets e publicar os relatorios em um topico SNS central
D) Habilitar o Macie com identificador personalizado e uma conta administradora delegada

**Resposta: D**
**Explicacao:** A correta e (D). O Macie aceita identificadores personalizados para formatos proprios e, com uma conta administradora delegada, centraliza os achados das 60 contas. (A) o GuardDuty nao le o conteudo para achar o numero de conta. (B) o Config verifica a configuracao do recurso, nao o dado interno. (C) o Inspector nao classifica dados sensiveis em bucket.

---

### Questao 05
Uma empresa faz o build de 250 imagens por semana, publica no Amazon ECR e roda as cargas em 400 instancias EC2 e 90 funcoes Lambda. O time precisa de varredura continua de vulnerabilidades nas imagens, nas instancias e nas funcoes, com priorizacao pelo contexto de rede e exposicao. Qual servico atende?

A) O Amazon Inspector, com varredura de imagens no ECR, de instancias EC2 e de funcoes Lambda
B) O Amazon GuardDuty, com a protecao de runtime habilitada em todas as contas da organizacao
C) O AWS Config, com regras gerenciadas de CVE aplicadas aos repositorios e as instancias
D) O AWS Trusted Advisor, que lista as vulnerabilidades conhecidas por categoria de servico

**Resposta: A**
**Explicacao:** A correta e (A). O Inspector v2 cobre imagens no ECR, instancias EC2 via SSM e funcoes Lambda, com pontuacao por exposicao e rede. (B) o GuardDuty detecta comportamento, nao CVE de pacote. (C) o Config nao tem base de vulnerabilidades. (D) o Trusted Advisor da recomendacoes gerais de custo e limites e nao varre CVE.

---

### Questao 06
A organizacao tem 70 contas e tres equipes recebem achados separados do GuardDuty, do Inspector e do Macie. A diretoria quer um painel unico com todos os achados, um escore de conformidade do CIS e a habilitacao automatica em contas novas. O que implanta?

A) Um dashboard do CloudWatch que consolida as metricas publicadas por cada servico de seguranca
B) Um agregador do AWS Config que reune a configuracao dos recursos e calcula o escore de risco
C) O Security Hub com conta administradora delegada, padroes habilitados e auto-enable nas contas novas
D) O Amazon Detective com um grafo que mostra a postura de seguranca de todas as contas juntas

**Resposta: C**
**Explicacao:** A correta e (C). O Security Hub recebe achados do GuardDuty, Inspector e Macie em formato comum, aplica padroes como o CIS e habilita contas novas automaticamente pela conta administradora. (A) o CloudWatch mostra metricas, nao findings. (B) o Config mede configuracao, nao postura de seguranca agregada. (D) o Detective investiga um incidente, nao e painel de postura.

---

### Questao 07
Apos um finding de credencial de instancia exposta, o time precisa reconstruir o caminho do invasor: quais roles ele assumiu, quais buckets acessou e de quais IPs veio, cruzando CloudTrail, Flow Logs e DNS em uma linha do tempo visual. Qual servico usar?

A) O Amazon GuardDuty, que gera os findings e permite filtrar por severidade e por tipo
B) O Amazon Detective, que monta um grafo de comportamento e linha do tempo das entidades
C) O AWS Security Hub, que agrega os findings de varias fontes em um formato comum
D) O AWS CloudTrail, que guarda o evento individual sem correlacionar as entidades envolvidas

**Resposta: B**
**Explicacao:** A correta e (B). O Detective correlaciona CloudTrail, VPC Flow Logs e DNS e exibe grafo e linha do tempo das entidades envolvidas, o que reconstroi o caminho do atacante. (A) o GuardDuty so emite o achado, sem a correlacao visual. (C) o Security Hub agrega e prioriza, mas nao investiga o grafo. (D) o CloudTrail guarda eventos isolados, sem montar o grafo.

---

### Questao 08
Um time quer que todo achado de alta severidade do Security Hub sobre um bucket S3 sem criptografia dispare, sem intervencao humana, uma funcao que aplica a criptografia padrao e registra a acao. Qual desenho atende?

A) Uma regra do AWS Config que detecta o bucket e chama o SNS para um operador corrigir
B) Um alarme do CloudWatch na metrica do GuardDuty que executa um runbook do Systems Manager
C) Uma subscricao de e-mail no topico do Security Hub que o time atende no horario comercial
D) Uma regra do EventBridge filtrada pelo achado do Security Hub que invoca o remediador

**Resposta: D**
**Explicacao:** A correta e (D). Uma regra do EventBridge com filtro no formato ASFF do Security Hub dispara a funcao Lambda que corrige o bucket e registra a acao. (A) o encaminhamento por SNS depende de um operador agir. (B) rodar runbook a partir da metrica do GuardDuty nao parte do achado do Security Hub. (C) e-mail tambem depende de acao humana e nao e automatico.

---

### Questao 09
Depois de 2.000 objetos sumirem de um bucket, a investigacao olhou o CloudTrail e so encontrou eventos de gerenciamento, como CreateBucket e PutBucketPolicy, sem registro de quem chamou DeleteObject. O trail existia e cobria todas as regioes. Qual a causa?

A) As chamadas de objeto do S3 sao data events, que precisam ser habilitados explicitamente no trail
B) O CloudTrail nao registra acoes do S3 e exige o Amazon Macie para ver operacoes de objeto
C) O bucket tem o Object Lock habilitado, o que impede o CloudTrail de gravar as exclusoes
D) Os eventos de objeto ficam so no AWS Config, que grava a configuracao de cada objeto no bucket

**Resposta: A**
**Explicacao:** A correta e (A). O CloudTrail grava por padrao os eventos de gerenciamento; as operacoes de objeto do S3 sao data events e precisam ser habilitadas no trail para aparecer. (B) o Macie classifica dados e nao registra chamadas de API. (C) o Object Lock impede a exclusao, nao a gravacao do log. (D) o Config registra configuracao do recurso, nao a chamada DeleteObject.

---

### Questao 10
Uma empresa com 55 contas membros e tres regioes ativas precisa que todos os eventos de API cheguem a um unico bucket imutavel da conta de log, inclusive eventos de novas contas criadas depois. Qual recurso entrega isso com o menor esforco de administracao?

A) Um trail por conta, em cada regiao, com envio manual para um bucket compartilhado na conta raiz
B) Um trail de organizacao no Organizations, entregando para um bucket central em todas as regioes
C) O CloudTrail Insights habilitado em cada conta, gravando os eventos anomalos em um bucket
D) O AWS Config habilitado em todas as contas, com agregacao automatica dos eventos de API

**Resposta: B**
**Explicacao:** A correta e (B). O trail de organizacao cobre automaticamente todas as contas membro, inclusive as criadas depois, e entrega os eventos multi-regiao em um bucket central. (A) trail por conta com envio manual gera trabalho e pontos de falha. (C) o CloudTrail Insights destaca anomalias, mas nao substitui o trail completo. (D) o Config nao registra chamadas de API como o trail faz.

---

### Questao 11
O regulador exige prova de que os logs de auditoria nao foram alterados, e a propria equipe de nuvem tem acesso administrativo as contas. O requisito e que nem um administrador consiga apagar ou editar os arquivos de log durante 7 anos. Qual combinacao atende?

A) Concentrar os logs no bucket da conta de producao e habilitar versionamento com MFA Delete no bucket
B) Assinar os arquivos com uma chave do KMS e confiar no CloudTrail para impedir a exclusao
C) Gravar os logs em uma conta separada com politica que nega DeleteObject e usar validacao de arquivo
D) Exportar os logs para o Security Hub e configurar retencao de 7 anos no armazenamento do servico

**Resposta: C**
**Explicacao:** A correta e (C). A validacao de arquivo gera digest para provar integridade, e gravar em conta separada com politica que nega DeleteObject impede a exclusao ate por admin da conta de origem. (A) o admin da producao ainda consegue apagar. (B) o KMS assina, mas nao impede a exclusao. (D) o Security Hub guarda achados, nao os logs de auditoria.

---

### Questao 12
A politica exige que 300 volumes EBS estejam criptografados. O time quer ser avisado quando um volume novo nascer sem criptografia e que a correcao seja aplicada automaticamente, com a acao registrada para auditoria. Qual servico resolve?

A) O AWS Config com uma regra de criptografia e a remediacao automatica via SSM Automation
B) O Amazon Inspector, que reporta o volume sem criptografia na proxima varredura agendada
C) O CloudTrail, que registra a criacao do volume e notifica o time por um topico SNS
D) O GuardDuty, que gera um finding de criptografia ausente e permite remedia-lo no painel

**Resposta: A**
**Explicacao:** A correta e (A). Uma regra do AWS Config detecta o volume sem criptografia e dispara a remediacao automatica por SSM Automation, registrando a execucao. (B) o Inspector reporta CVE e nao criptografia. (C) o CloudTrail registra a criacao, mas nao avalia nem corrige. (D) o GuardDuty nao gera achado de criptografia ausente.

---

### Questao 13
Antes de fechar um contrato com um cliente do setor financeiro, o time de seguranca precisa obter o relatorio SOC 2 da AWS, o certificado PCI DSS e aceitar os termos de confidencialidade diretamente no console. Qual recurso fornece essa documentacao?

A) O AWS Trusted Advisor, que lista os controles de conformidade atendidos por servico
B) O AWS Config, que emite o certificado de conformidade da conta apos a avaliacao
C) O Security Hub, que gera o relatorio de auditoria a partir dos achados de conformidade
D) O AWS Artifact, que disponibiliza relatorios de auditoria e acordos de conformidade

**Resposta: D**
**Explicacao:** A correta e (D). O AWS Artifact e o portal que entrega relatorios de auditoria da AWS, como SOC e PCI, e permite aceitar os acordos de conformidade no console. (A) o Trusted Advisor da recomendacoes de arquitetura e custo. (B) o Config avalia recursos da conta, nao emite certificado da AWS. (C) o Security Hub agrega achados de seguranca, sem a documentacao de auditoria.

---

### Questao 14
A organizacao exige que nenhuma conta membro desative o CloudTrail, o GuardDuty ou o Config, e que nenhuma carga seja criada fora das regioes eu-west-1 e eu-central-1, por residencia de dados. Onde aplicar esse bloqueio de forma que nem o administrador da conta consiga burlar?

A) Em uma IAM policy anexada ao usuario administrador de cada conta membro
B) Em uma SCP na raiz da organizacao que nega as acoes e as regioes fora da lista
C) Em um permission set do IAM Identity Center com a restricao de sessao curta
D) Em uma regra do AWS Config que corrige os recursos criados na regiao errada

**Resposta: B**
**Explicacao:** A correta e (B). A SCP e o unico controle que o administrador de uma conta membro nao consegue remover, e por isso garante o bloqueio mesmo contra quem tem admin local. (A) a IAM policy do proprio admin seria removivel por ele. (C) o permission set controla a sessao federada, nao as acoes de administracao locais. (D) o Config detecta e remedia, mas nao impede a criacao na regiao errada antes da acao.

---

### Questao 15
Uma empresa vai colocar 30 novas contas em producao em 3 meses e quer um ambiente com log central, acesso federado e baseline de seguranca aplicados de forma repetivel, sem montar o pipeline do zero em cada conta. Qual servico usar?

A) O AWS Organizations com uma SCP unica que padroniza todas as contas novas
B) O AWS CloudFormation StackSets com templates mantidos por conta nos repositorios
C) O AWS Control Tower, com Account Factory e os guardrails preventivos e detectivos
D) O AWS Service Catalog com um portfolio de produtos aprovados por departamento

**Resposta: C**
**Explicacao:** A correta e (C). O Control Tower monta a landing zone com Organizations, IAM Identity Center e CloudTrail central, e a Account Factory cria contas novas ja com os guardrails aplicados. (A) a SCP sozinha nao cria baseline de log nem acesso federado. (B) StackSets aplica templates, mas nao entrega a governanca de contas. (D) o Service Catalog publica produtos, sem o baseline de seguranca.

---

### Questao 16
A conta A e dona de uma chave do KMS usada para criptografar dados de clientes, e a conta B precisa descriptografar esses dados. A conta A quer que o time da conta B cuide das permissoes dos seus proprios usuarios, sem que a conta A edite a key policy a cada novo funcionario. Como configurar?

A) Na key policy, delegar a conta B como principal e permitir kms:CreateGrant para o role dela
B) Dar kms:Decrypt a conta raiz da conta A e instruir a conta B a usar a mesma chave
C) Copiar o material da chave para a conta B e criar uma chave local com o mesmo alias
D) Desabilitar a key policy e confiar apenas nas IAM policies das duas contas envolvidas

**Resposta: A**
**Explicacao:** A correta e (A). A key policy e a base da autorizacao no KMS; delegar a conta B como principal e permitir CreateGrant deixa a propria conta B administrar os grants de seus usuarios. (B) dar Decrypt a conta A nao beneficia a conta B. (C) o material da chave nunca sai do KMS. (D) sem a key policy permitindo, a IAM policy isolada nao autoriza o uso da chave.

---

### Questao 17
Um bucket S3 usa SSE-KMS com uma chave da conta dona, e a conta de dados le o bucket entre contas. O time percebe que a conta de dados consegue listar o bucket, mas falha ao abrir o objeto com AccessDenied, mesmo com s3:GetObject liberado nas duas policies. Qual e a causa mais provavel?

A) O bucket precisa desabilitar o SSE-KMS e usar SSE-S3 para permitir a leitura entre contas
B) A conta de dados precisa de s3:PutObject para que o S3 consiga ler o objeto criptografado
C) O acesso entre contas do S3 nao aceita SSE-KMS, apenas criptografia gerenciada pela AWS
D) Falta kms:Decrypt a conta de dados na key policy da chave que protege o bucket

**Resposta: D**
**Explicacao:** A correta e (D). Com SSE-KMS entre contas, o caller precisa tambem de kms:Decrypt na chave que protege o bucket, alem do s3:GetObject nas duas policies. (A) desligar a criptografia enfraquece a seguranca sem resolver a autorizacao. (B) PutObject nao tem relacao com a leitura. (C) o S3 aceita SSE-KMS em acesso entre contas normalmente.

---

### Questao 18
Uma lei exige que os dados pessoais de cidadaos europeus fiquem em repouso na regiao eu-central-1 e que as chaves usadas para criptografa-los tambem residam nessa regiao. A aplicacao roda em varias regioes e usa o KMS. O que garante a exigencia?

A) Usar uma chave multi-region do KMS com a primaria em eu-central-1 e replicas nas demais
B) Criar a chave do KMS em eu-central-1 e configurar a criptografia apenas nessa regiao
C) Habilitar o KMS gerenciado pela AWS, que replica a chave automaticamente entre as regioes
D) Criptografar no cliente com uma chave local e guardar a chave em um bucket na mesma conta

**Resposta: B**
**Explicacao:** A correta e (B). As chaves do KMS sao regionais, entao criar a chave em eu-central-1 e criptografar so nessa regiao cumpre a exigencia de que dado e chave residam no mesmo pais. (A) a chave multi-region replicaria o material para fora da regiao, violando a lei. (C) nao ha replicacao automatica de chave gerenciada entre regioes. (D) guardar a chave em bucket nao garante a residencia exigida.

---

### Questao 19
Uma avaliacao de seguranca mostrou que um role de aplicacao tem a permissao iam:PassRole e iam:AttachRolePolicy sobre um role com permissao de administrador, permitindo que a aplicacao eleve o proprio privilegio. Qual correcao remove a escalacao mantendo a aplicacao funcionando?

A) Reduzir a duracao maxima da sessao do role para 15 minutos em todas as contas da organizacao
B) Ativar o GuardDuty na conta e esperar o finding de mudanca de permissao privilegiada
C) Restringir o PassRole ao ARN do role que a aplicacao realmente usa e remover o AttachRolePolicy
D) Anexar uma permissions boundary ampla que permita todas as acoes para o role da aplicacao

**Resposta: C**
**Explicacao:** A correta e (C). O excesso vem de PassRole amplo somado a AttachRolePolicy; restringir o PassRole ao ARN usado e remover a capacidade de anexar policy corta a escalacao. (A) a duracao da sessao nao impede a elevacao. (B) deteccao posterior nao evita o abuso. (D) uma boundary ampla nao restringe nada e ainda libera mais acoes.

---

## DOMINIO 2: Design Resilient Architectures (26%)

### Questao 20
Uma empresa com 120 recursos entre RDS, DynamoDB, EFS e EBS quer uma politica unica de backup definida por tag, com retencao de 35 dias para alguns recursos e envio para armazenamento frio apos 90 dias, alem de um cofre separado por ambiente. Qual servico usar?

A) O AWS Backup, com planos por tag, ciclo de vida no cofre e cofres separados por ambiente
B) O backup nativo de cada servico, com scripts proprios que copiam os dados para o S3 Glacier
C) O Amazon S3 com replicacao entre regioes e regras de ciclo de vida por classe de armazenamento
D) O AWS Storage Gateway com um gateway em cada ambiente e snapshots agendados por gateway

**Resposta: A**
**Explicacao:** A correta e (A). O AWS Backup centraliza a politica por tag em servicos diferentes, aplica a retencao e o ciclo de vida ate o armazenamento frio dentro do cofre. (B) scripts proprios por servico multiplicam o esforco e nao tem catalogo unico. (C) o S3 cobre objetos e nao os volumes e bancos listados. (D) o Storage Gateway integra ambiente local e nuvem, sem orquestrar a politica.

---

### Questao 21
O time de DR precisa que as copias de backup sobrevivam a exclusao acidental ou maliciosa mesmo na conta de producao, e que uma copia exista em outra conta e outra regiao. Qual combinacao atende?

A) Backups locais na mesma conta e uma copia manual para o S3 com versionamento habilitado
B) Um snapshot diario com retencao de 7 dias e uma politica de bucket que nega a exclusao
C) O AWS Backup com copia entre contas e regioes e o Vault Lock em modo de conformidade
D) O AWS Backup com um cofre na conta de producao e o MFA Delete no bucket de destino

**Resposta: C**
**Explicacao:** A correta e (C). O Vault Lock em modo de conformidade impede a exclusao das copias nem pelo administrador da conta, e a copia cruzada entre contas e regioes sobrevive a perda de uma delas. (A) versionamento no S3 nao cobre os demais recursos nem a conta. (B) a politica de bucket nao cobre os cofres de backup. (D) o cofre na mesma conta de producao cai junto com ela.

---

### Questao 22
Um RDS PostgreSQL sofreu uma corrupcao de dados hoje as 14h20. O backup automatico tem janela de retencao de 14 dias e a ultima transacao boa foi registrada as 14h05. A equipe quer restaurar o ponto mais recente sem incluir a corrupcao. Qual ponto de restauracao escolher?

A) O snapshot automatico mais recente gerado durante a janela de backup da madrugada
B) Um ponto imediatamente anterior as 14h20, dentro dos 14 dias cobertos pelo PITR
C) O inicio da janela de backup automatica de hoje, as 3h da madrugada
D) O snapshot manual mais antigo disponivel, por ser o mais consistente dos pontos

**Resposta: B**
**Explicacao:** A correta e (B). O PITR do RDS permite restaurar para qualquer segundo dentro dos 14 dias de retencao, entao o ponto logo antes das 14h20 recupera tudo sem a corrupcao. (A) e (D) restauram o estado do snapshot, que nao corresponde a um horario arbitrario. (C) o inicio da janela de hoje descartaria as transacoes boas entre a madrugada e as 14h05.

---

### Questao 23
Um volume EBS gp3 de 2 TB em producao inicia um snapshot. O time de operacoes quer saber se pode continuar gravando e lendo no volume enquanto o snapshot esta em andamento e qual o impacto esperado. Qual afirmacao descreve o comportamento?

A) O volume fica somente leitura ate o snapshot terminar e volta a aceitar escrita depois
B) O volume e desanexado automaticamente e so pode ser reanexado apos o termino do snapshot
C) A gravacao continua, mas o snapshot retrata o estado final do volume no momento em que termina
D) O volume segue disponivel, o snapshot e incremental e captura o estado no inicio da operacao

**Resposta: D**
**Explicacao:** A correta e (D). O volume permanece disponivel durante o snapshot, que e incremental e registra o estado no inicio da operacao, enviando depois apenas os blocos alterados. (A) o EBS nao bloqueia a escrita durante o snapshot. (B) o volume nao e desanexado pela operacao. (C) o snapshot nao representa o estado final: ele fixa o inicio para manter a consistencia.

---

### Questao 24
Um banco RDS MySQL de 1,5 TB precisa ser restaurado para uma instancia nova. A empresa pergunta quanto tempo levara e se a instancia original sera sobrescrita. Qual resposta e correta?

A) A restauracao cria uma instancia nova e o tempo depende do tamanho dos dados, sem sobrescrever a original
B) A restauracao sobrescreve a instancia original no lugar e leva poucos minutos por ser incremental
C) A restauracao substitui a instancia original e o tempo e o mesmo do ultimo snapshot automatico
D) A restauracao cria uma instancia nova em poucos segundos, pois o snapshot e montado por referencia

**Resposta: A**
**Explicacao:** A correta e (A). A restauracao do RDS cria sempre uma instancia nova a partir do snapshot, e o tempo cresce com o volume de dados, podendo levar horas em 1,5 TB. (B) e (C) descrevem sobrescrita no lugar, que o RDS nao faz. (D) o snapshot nao e montado por referencia em segundos; ele e materializado no novo armazenamento.

---

### Questao 25
Uma tabela DynamoDB sofreu um PutItem incorreto que sobrescreveu 8.000 itens as 10h. O time precisa voltar a tabela ao estado de 9h55 de hoje, mantendo a tabela original intacta para comparacao. Qual recurso atende?

A) Restaurar um backup on-demand da tabela, que captura o estado mais recente conhecido dela
B) Habilitar o DynamoDB Streams e reprocessar os eventos para desfazer as gravacoes incorretas
C) Usar o point-in-time recovery, que restaura para uma tabela nova em ate 35 dias atras
D) Desabilitar o auto scaling da tabela e recriar os itens com um script de correcao em lote

**Resposta: C**
**Explicacao:** A correta e (C). O PITR do DynamoDB restaura a tabela para uma tabela nova em qualquer ponto dos ultimos 35 dias, preservando a original para comparacao. (A) o backup on-demand so devolve o estado do momento do backup. (B) streams registram mudancas, mas nao revertem a tabela sozinhos. (D) recriar itens por script nao garante recuperar o estado exato.

---

### Questao 26
Uma tabela DynamoDB Global Tables tem replicas em us-east-1 e eu-west-1, e as duas regioes aceitam escrita. Dois usuarios gravam o mesmo item em regioes diferentes no mesmo segundo. Qual o comportamento de consistencia e resolucao de conflito?

A) A replicacao preserva a ordem exata das escritas e aplica a primeira gravacao recebida
B) O item de escrita e bloqueado ate as duas regioes concordarem, garantindo consistencia forte
C) A regiao primaria decide o vencedor e as demais replicas apenas encaminham as escritas
D) A resolucao usa last writer wins e a convergencia e eventual, sem ordem global garantida

**Resposta: D**
**Explicacao:** A correta e (D). Global Tables e multi-master e replicacao assincrona: nao ha ordem global, e o conflito e resolvido por last writer wins com convergencia eventual. (A) nao existe ordenacao global das escritas entre regioes. (B) nao ha consistencia forte entre replicas. (C) nao ha uma regiao primaria que decide o vencedor, pois todas aceitam escrita.

---

### Questao 27
Uma tabela DynamoDB provisionada tem trafego imprevisivel e sofre throttling quando uma AZ fica indisponivel e as particoes migram. O negocio nao tolera erro de leitura e o custo deve ser proporcional ao uso. Qual modo de capacidade adotar?

A) Manter o modo provisionado e aumentar a RCU e a WCU em 100% de folga permanente
B) Mudar para o modo on-demand, que ajusta a capacidade automaticamente ao trafego real
C) Manter o modo provisionado e reduzir a tabela para uma unica particao de escrita
D) Habilitar o modo provisionado com auto scaling reagindo a metrica a cada 5 minutos

**Resposta: B**
**Explicacao:** A correta e (B). O modo on-demand ajusta a capacidade por requisicao e reage na hora a picos e a perda de uma AZ, sem provisionar folga permanente. (A) dobrar a capacidade provisionada cobra ocioso e ainda pode faltar. (C) uma particao unica limita o throughput. (D) o auto scaling do modo provisionado reage com atraso, o que causa throttling em eventos subitos.

---

### Questao 28
Uma aplicacao usa cache-aside com Redis na frente do banco de precos. Quando um preco muda no banco, o dashboard continua mostrando o valor antigo por horas, mesmo com o dado novo gravado. Qual e a causa e a correcao?

A) O Redis esta no modo cluster e por isso ignora as gravacoes feitas no banco relacional
B) O dashboard usa a replica de leitura do Redis, que recebe a atualizacao com atraso fixo
C) A aplicacao nao invalida nem atualiza a chave do cache na gravacao, entao so corrige apos o TTL
D) O TTL da chave esta configurado como 0, o que faz o Redis reter o valor inicial para toda leitura

**Resposta: C**
**Explicacao:** A correta e (C). No cache-aside a aplicacao e responsavel por invalidar ou atualizar a chave populada; sem isso, a leitura devolve o valor antigo ate o TTL expirar. (A) o modo cluster nao impede a atualizacao do banco. (B) replica de cache tem atraso de milissegundos, nao de horas. (D) TTL de 0 normalmente significa sem expiracao, o que agrava o dado velho, nao o explica.

---

### Questao 29
O catalogo de produtos de um e-commerce tem 200 mudancas por hora e milhoes de leituras. O time quer reduzir a carga no banco sem servir preco desatualizado por mais de 1 minuto. Qual estrategia atende?

A) Cache com TTL de 60 segundos e invalidacao explicita da chave na gravacao do produto
B) Cache sem TTL, aquecido uma vez por dia, com o banco como fonte da verdade nas leituras
C) Replicar o banco em tres regioes e direcionar as leituras para a replica mais proxima do usuario
D) Aumentar a memoria do banco relacional e remover o cache para evitar inconsistencia

**Resposta: A**
**Explicacao:** A correta e (A). TTL curto limita a janela de dado velho e a invalidacao explicita na gravacao torna a mudanca visivel na hora, reduzindo a carga do banco. (B) cache diario serve informacao desatualizada a maior parte do dia. (C) replica de banco nao e cache e nao evita leituras repetidas. (D) tirar o cache joga toda a carga no banco e nao atende ao requisito de frescor.

---

### Questao 30
Dentro de uma regiao, uma AZ fica indisponivel. A arquitetura usa RDS Multi-AZ, um ALB com destino em duas AZs e um endpoint S3. O time quer saber o que a AWS promove automaticamente e o que exige acao. Qual descricao e correta?

A) O S3 perde a disponibilidade dos objetos armazenados na AZ afetada ate ela voltar a operar
B) O RDS Multi-AZ promove a standby em outra AZ e o S3 segue disponivel por ser replicado entre AZs
C) O ALB para de atender na regiao inteira porque depende de todas as AZs configuradas no balanceador
D) O RDS Multi-AZ perde os dados da AZ falhada e exige restore a partir do ultimo snapshot automatico

**Resposta: B**
**Explicacao:** A correta e (B). O S3 distribui cada objeto por varias AZs por padrao e o RDS Multi-AZ promove a standby automaticamente, entao a perda de uma AZ nao interrompe esses servicos. (A) a durabilidade do S3 nao depende de uma unica AZ. (C) o ALB continua atendendo pelas AZs saudaveis. (D) a standby recebe as transacoes de forma sincrona, sem perda de dados.

---

### Questao 31
Uma aplicacao le um relatorio de uma read replica do RDS MySQL logo apos gravar um pedido no primario. O pedido novo nao aparece no relatorio por alguns segundos. O negocio quer que a leitura do pedido recem-criado seja imediata. Qual ajuste resolve sem trocar o motor?

A) Promover a read replica a primaria para que ela pare de receber a replicacao assincrona
B) Aumentar a retencao do backup automatico para 35 dias e restaurar os dados nas leituras
C) Habilitar o Multi-AZ na replica de leitura para reduzir o atraso da replicacao ate o primario
D) Ler do primario os dados que acabaram de ser gravados e do replica para as consultas antigas

**Resposta: D**
**Explicacao:** A correta e (D). A read replica replica de forma assincrona, o que gera atraso; ler do primario o dado recem-gravado garante read-after-write sem abrir mao das consultas antigas no replica. (A) promover a replica nao resolve o lag de forma sustentavel. (B) retencao de backup nao influi na replicacao. (C) Multi-AZ na replica nao reduz o atraso da replicacao para a leitura.

---

### Questao 32
Um pipeline envia arquivos de 8 GB para o S3 por upload multipart. Alguns uploads falham no meio e nunca sao concluidos. O time nota um crescimento inesperado no custo de armazenamento mesmo com poucos objetos no bucket. Qual a causa e a correcao?

A) Os objetos concluidos ficam em classes caras por padrao e precisam de regra de ciclo de vida
B) O versionamento guarda cada parte como versao e infla o bucket; desabilitar o versionamento resolve
C) As partes dos uploads incompletos continuam armazenadas e cobradas; configurar a regra de abortar multipart
D) O S3 cobra por requisicao de multipart e o volume de chamadas e o que encarece o bucket

**Resposta: C**
**Explicacao:** A correta e (C). Os uploads multipart incompletos mantem as partes armazenadas e cobradas ate serem abortados, por isso o custo sobe sem os objetos aparecerem. (A) a classe de armazenamento nao explica o crescimento por uploads falhos. (B) partes de uploads incompletos nao sao versoes. (D) a cobranca de requisicao existe, mas o volume de partes e a causa principal do custo parado.

---

### Questao 33
Uma empresa faz backup de 90 bancos todas as noites ha dois anos e audita o sucesso do job diariamente, mas nunca restaurou nenhum deles. Um teste real de restore demorou 9 horas, contra o RTO declarado de 2 horas. Qual e a licao e a acao correta?

A) Backup sem teste de restore nao valida o RTO; incluir ensaios periodicos de restauracao no processo
B) O RTO declarado estava errado; basta atualizar o documento para 9 horas e manter o processo atual
C) O problema e a janela de backup; mover os jobs para o horario de menor uso resolve o RTO
D) A auditoria do job e suficiente, pois o sucesso diario comprova que a restauracao vai funcionar

**Resposta: A**
**Explicacao:** A correta e (A). Um job bem-sucedido comprova que o backup gravou, nao que a restauracao atende ao RTO; so o ensaio real mede o tempo e valida o plano. (B) ajustar o documento esconde o risco sem melhorar a recuperacao. (C) mudar a janela nao altera o tempo de restore. (D) a auditoria diaria do job nao substitui o teste de restauracao.

---

### Questao 34
Uma empresa guarda snapshots diarios de todos os volumes EBS por 7 anos sem exclusao, e o custo de armazenamento ja e o segundo maior da conta. A area de negocio so exige recuperar os ultimos 30 dias; versoes antigas precisam existir por 7 anos por exigencia legal, mas raramente sao lidas. O que fazer?

A) Excluir todos os snapshots com mais de 30 dias, pois a exigencia legal nao se aplica a EBS
B) Mover as copias antigas para o storage frio com o ciclo de vida do AWS Backup e manter 30 dias quentes
C) Converter todos os snapshots para AMI e apagar os snapshots originais para reduzir o custo
D) Desabilitar o backup diario e manter apenas um snapshot mensal, sem mudar a retencao

**Resposta: B**
**Explicacao:** A correta e (B). Manter 30 dias em armazenamento quente para as recuperacoes comuns e mover o restante para o storage frio do AWS Backup preserva a exigencia legal e corta o custo. (A) excluir viola a exigencia de 7 anos. (C) a AMI referencia os snapshots, sem economia. (D) reduzir a frequencia aumenta o RPO e nao ataca o custo das copias antigas.

---

### Questao 35
Um bucket S3 de midia em sa-east-1 precisa manter uma copia em us-east-1 com RPO abaixo de 15 minutos e RTO abaixo de 5 minutos, comprovados por SLA, para atender a um contrato. Qual recurso atende aos dois numeros?

A) O Same-Region Replication com regras de ciclo de vida para outra classe de armazenamento
B) O AWS Backup com copia entre regioes e restauracao sob demanda disparada pelo plantao
C) O versionamento com MFA Delete e uma politica de bucket que replica os acessos entre contas
D) A Cross-Region Replication com Replication Time Control, que garante os prazos por SLA

**Resposta: D**
**Explicacao:** A correta e (D). A Cross-Region Replication com Replication Time Control entrega 99,99% dos objetos replicados em ate 15 minutos, com SLA e metricas que comprovam os numeros. (A) a replicacao na mesma regiao nao leva a copia para us-east-1. (B) o AWS Backup nao cumpre o RTO de 5 minutos com copia sob demanda. (C) versionamento e politica de bucket nao replicam objetos entre regioes.

---

### Questao 36
Um processo automatizado apagou 5.000 objetos de um bucket sem versionamento habilitado, e o time so percebeu 6 horas depois. A empresa quer poder recuperar objetos apagados acidentalmente nos proximos 30 dias sem mudar a forma como a aplicacao acessa o bucket. Qual recurso atende?

A) Ativar o versionamento retroativo, que recupera automaticamente as versoes ja apagadas do bucket
B) Habilitar o Object Lock em modo de governanca e recriar os objetos apagados pelo log do CloudTrail
C) Configurar a replicacao entre regioes e reimportar os objetos a partir do bucket de destino
D) Ativar o S3 Recycle Bin com uma regra de retencao de 30 dias para os objetos apagados do bucket

**Resposta: D**
**Explicacao:** A correta e (D). O S3 Recycle Bin guarda objetos apagados por uma regra de retencao e permite recupera-los, sem que a aplicacao mude a forma de acesso ao bucket. (A) o versionamento nao e retroativo e nao recupera o que foi apagado antes de ser habilitado. (B) o Object Lock protege versoes, mas exige versionamento previo. (C) a replicacao depende de versionamento e nao devolve exclusoes antigas.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**

## DOMINIO 3: Design High-Performing Architectures (24%)

### Questao 37
Uma tabela DynamoDB usa tenantId como chave de particao. Um parceiro responde por 92% das escritas, com 40.000 WCU em media e picos de 120.000 WCU a cada 15 minutos, enquanto os outros 1.400 tenants somam 6.000 WCU. A tabela esta provisionada em 60.000 WCU e a aplicacao recebe AdaptiveCapacityExceededException todas as noites. Qual modelo resolve sem alterar as consultas de leitura ja gravadas?

A) Elevar a capacidade de escrita provisionada para 200.000 WCU, o que aumenta o numero de particoes da tabela
B) Criar um indice global com chave de particao igual ao nome do contato comercial do parceiro
C) Recriar a tabela com chave de particao por pedido, invertendo o modelo e migrando as leituras
D) Trocar a chave de particao para tenantId com um sufixo de 0 a 15 calculado pela aplicacao

**Resposta: D**
**Explicacao:** (D) acerta: o teto de uma chave de particao fica perto de 3x a media por particao, e a media nao muda ao subir a capacidade total, entao so o sufixo de 0 a 15 espalha as escritas do parceiro. (A) cria mais particoes, mas mantem a mesma media por particao. (B) o indice global recebe as escritas da tabela e cada item ainda cairia numa unica particao dele. (C) inverter a chave exigiria migrar 60 milhoes de itens e reescrever as leituras.

---

### Questao 38
A tabela de pedidos tem 40 milhoes de itens e duas chaves: clienteId na particao e dataPedido na ordenacao. A operacao agora precisa listar todos os pedidos com status ENVIADO, de qualquer cliente, em ordem cronologica, e a empresa proibe operacao de varredura na tabela. Qual indice resolve a demanda sem tocar nos 40 milhoes de itens?

A) Criar um indice local com chave de ordenacao igual ao numero do pedido, mantendo a chave de particao clienteId
B) Criar um indice global com chave de particao igual ao status e chave de ordenacao igual a dataPedido
C) Criar um indice global com a mesma chave de particao clienteId e ordenacao pelo status do pedido
D) Recriar a tabela trocando a chave de particao para status e mantendo a dataPedido como ordenacao

**Resposta: B**
**Explicacao:** (B) acerta: o indice global traz chave de particao propria, entao o status passa a distribuir os itens e a data permite ordenar sem varrer a tabela. (A) o indice local nasce da mesma chave de particao e so resolve a consulta dentro de um cliente. (C) com a mesma chave de particao, a consulta cross-cliente continua tendo que percorrer todas as particoes. (D) recriar a tabela quebra a consulta por cliente, que e a mais usada do painel.

---

### Questao 39
Um aplicativo de mensagens le a mesma tabela em tres canais: app movel, web e um gateway de IoT. Setenta por cento do mes o trafego fica abaixo de 500 leituras por segundo e, nas campanhas de liquidacao, sobe para 20.000, um pico de 40x que ninguem consegue prever. A empresa nao tem como projetar o patamar. Qual modelo de capacidade entrega o pico sem pagar pelo pior caso o dia inteiro?

A) Converter a tabela para on-demand e deixar o DynamoDB entregar a capacidade que a demanda exigir
B) Provisionar 20.000 RCU como patamar minimo e deixar o auto scaling reagir as campanhas
C) Reduzir a taxa de requisicao com cache de resposta no API Gateway e manter a capacidade atual
D) Distribuir as leituras em 3 indices globais, um por canal, para dividir a carga entre as particoes

**Resposta: A**
**Explicacao:** (A) acerta: o trafego nao tem linha de base, com 70% do mes abaixo de 500 leituras por segundo e picos de 40x, e no on-demand a empresa paga so pelo que consome. (B) o patamar minimo e cobrado todos os dias e o auto scaling reage devagar a um pico de 40x. (C) o cache do API Gateway so cobre o trafego que passa por ele, e a origem sao tres canais distintos. (D) cada indice global duplica a escrita e nao divide as leituras da tabela base.

---

### Questao 40
Um painel de mercado dispara 480.000 leituras por segundo em rajada, sempre sobre as mesmas 300 chaves de ativo, e o requisito e responder em menos de 1 milissegundo. A tabela esta provisionada em 240.000 RCU e elevar isso para 1,2 milhao passaria de USD 110 mil por mes. Os pods do painel rodam em subnets privadas. Qual alteracao entrega o requisito?

A) Elevar a capacidade de leitura provisionada da tabela para 1,2 milhao de RCU, cobrindo o pico do painel
B) Criar um indice global com a chave de acesso e migrar as leituras repetidas do painel para ele
C) Implantar um cluster DAX de 3 nos nas subnets da aplicacao e apontar o SDK para o endpoint
D) Migrar as leituras do painel para leitura eventualmente consistente em todas as consultas

**Resposta: C**
**Explicacao:** (C) acerta: o DAX mantem em memoria as 300 chaves mais lidas e responde em microssegundos, aliviando os 480.000 RCU de leitura da tabela sem capacidade provisionada. (A) pagar 1,2 milhao de RCU o mes inteiro para 300 chaves e desperdicio. (B) o indice global guarda outra chave, nao o mesmo item lido 480 mil vezes por segundo. (D) a leitura eventualmente consistente corta o preco pela metade, mas nao entrega o sub-milissegundo pedido.

---

### Questao 41
Uma tabela de carrinho guarda 60 milhoes de itens e a aplicacao apaga 9 milhoes por dia com um job proprio em lotes de 25, o que consome 15% da capacidade de escrita reservada e gera throttling as 20h. A empresa quer que a expiracao aconteca dentro do proprio banco, sem mexer no codigo, e aceita que o item desapareca em ate 48 horas. Qual configuracao entrega?

A) Habilitar o DynamoDB Streams na tabela e consumir as exclusoes em uma funcao Lambda
B) Ativar o TTL na tabela apontando para o atributo de expiracao em epoch, sem alterar a aplicacao
C) Migrar os itens expirados para o S3 com um job agendado e esvaziar a tabela no fim do dia
D) Aumentar a capacidade de escrita provisionada para que o job de delete acompanhe o volume criado

**Resposta: B**
**Explicacao:** (B) acerta: o TTL apaga em background os itens cujo atributo de expiracao em epoch ja venceu, sem passar pela API e sem alterar a aplicacao. (A) o stream entrega alteracoes, nao exclusoes, e a Lambda so refaz o trabalho que o TTL resolve sozinho. (C) mover para o S3 cria uma segunda copia do dado e ainda depende de job agendado. (D) mais capacidade acelera o delete, mas nao tira a rotina nem o custo dela do codigo.

---

### Questao 42
Uma frota de 45.000 veiculos conectados publica telemetria de 2 KB por evento e chega a 24.000 eventos por segundo no pico das 17h. O processing de cada veiculo precisa manter a ordem dos eventos, e hoje sao 12 consumidores em paralelo. Qual configuracao do stream e do consumo atende aos dois requisitos?

A) Criar 48 shards, usar o deviceId como chave de particao e distribuir os 12 consumidores por shard
B) Criar 24 shards, usar o deviceId como chave de particao e manter 12 consumidores em paralelo
C) Criar 8 shards, usar o timestamp do evento como chave de particao e processar com 12 consumidores
D) Gravar tudo em um unico shard, garantindo ordem global, e aumentar o paralelismo do consumidor

**Resposta: A**
**Explicacao:** (A) acerta: 24.000 registros por segundo de 2 KB somam 48 MB por segundo, e cada shard entrega 1 MB por segundo, entao 48 shards e o piso, e o deviceId mantem a ordem por veiculo. (B) 24 shards passam no limite de registros, mas estouram o de bytes e geram throttling. (C) o timestamp espalha a carga e quebra a ordem por veiculo. (D) um shard entrega 1.000 registros por segundo, muito abaixo do pico.

---

### Questao 43
Um stream de telemetria com 4 shards opera estavel em 3.600 registros por segundo e recebeu uma nova frota que elevou o volume para 9.000 registros por segundo, todos os dias. Os produtores nao podem mudar de codigo e o consumidor nao pode reprocessar evento ja tratado. Qual operacao resolve?

A) Elevar a retencao do stream de 24 horas para 7 dias, o que aumenta a capacidade de processamento
B) Gravar o trafego em um Firehose e deixar o Kinesis apenas para os eventos que exigem ordem
C) Trocar o stream por uma fila FIFO, que distribui a carga por grupo e nao exige shard
D) Chamar UpdateShardCount para dobrar os shards e deixar os consumidores drenar os antigos

**Resposta: D**
**Explicacao:** (D) acerta: UpdateShardCount dobra os shards e o KCL so avanca para os filhos depois de drenar os antigos, entao 9.000 registros por segundo entram sem perder nem reprocessar evento. (A) estender a retencao guarda mais historico, mas nao cria capacidade de leitura. (B) o Firehose entrega em lote e nao serve de origem para consumidor que exige ordem. (C) a fila FIFO mudaria o contrato dos produtores, que o enunciado proibe tocar.

---

### Questao 44
Os 40 servicos de uma plataforma gravam 12 milhoes de registros por dia de log de aplicacao, com pico de 4.000 registros por segundo, e hoje cada servico monta o proprio lote e grava no S3 com multipart. A auditoria exige entrega em ate 5 minutos e um arquivo consultavel por 365 dias, em formato de coluna. Qual servico centraliza isso?

A) Enviar os eventos para o Kinesis Data Streams e grava-los no S3 com uma funcao Lambda a cada hora
B) Usar o Kinesis Data Firehose com destino S3, conversao para Parquet e prefixo horario nas chaves
C) Escrever direto no S3 pela aplicacao, com multipart upload e criptografia SSE-KMS a cada lote
D) Gravar os eventos no OpenSearch Service e reindexar para o S3 ao fim de cada dia

**Resposta: B**
**Explicacao:** (B) acerta: o Firehose agrupa os eventos, converte para Parquet e grava com prefixo horario, atendendo a entrega em 5 minutos e o arquivo de 365 dias. (A) o Stream exigiria converter e particionar dentro do codigo, e a Lambda nao acompanha a janela de 5 minutos. (C) a aplicacao passaria a controlar retry, multipart e criptografia de cada lote. (D) o OpenSearch e para busca, e a reindexacao diaria nao garante o prazo de entrega.

---

### Questao 45
Uma empresa tem 3.000 datasets no S3 em Parquet e CSV, usados por 50 times: marketing consulta com Athena, BI usa Redshift Spectrum e ML roda EMR. Hoje cada time registra o mesmo dataset por conta propria, os schemas divergem e a auditoria acusa 12 colunas faltando por mes. Qual camada centraliza os metadados e descobre as particoes novas?

A) Habilitar o Lake Formation e delegar o acesso aos dados por linha e por coluna usando tags
B) Registrar um dataset por squad no catalogo do Athena, com nomes de particao padronizados pelo time de dados
C) Centralizar os 3.000 datasets no Glue Data Catalog, com crawler incremental e filtros de pasta
D) Migrar o historico para tabelas nativas do Redshift e manter o Spectrum apenas para o ano corrente

**Resposta: C**
**Explicacao:** (C) acerta: o Glue Data Catalog e o catalogo unico lido por Athena, Redshift Spectrum, EMR e Lake Formation, e o crawler cria as tabelas e as particoes novas sozinho. (A) o Lake Formation cuida de permissao, nao de metadado. (B) registrar por squad mantem as tres copias do mesmo dataset e a divergencia de schema. (D) migrar para o Redshift troca a duplicidade por rotinas de carga diaria.

---

### Questao 46
A area de marketing tem 60 analistas que fazem consultas ad hoc sobre 4 TB de arquivos Parquet no S3, sem padrao de uso: um dia sao 3 pessoas, no outro 40. Ninguem do time sabe dimensionar cluster, e a diretoria quer que o custo acompanhe o uso. Qual servico atende?

A) Consultar os 4 TB no S3 com Athena, particionando por data e em coluna para reduzir os bytes varridos
B) Provisionar um cluster Redshift Serverless e materializar toda noite as tabelas de maior consulta
C) Subir um cluster EMR efemero com Spark so para formatar o Parquet e consultar com Athena depois
D) Criar um Glue job diario que replica os arquivos do S3 para uma area de trabalho do Redshift

**Resposta: A**
**Explicacao:** (A) acerta: o Athena e serverless, cobra por TB varrido e nao exige dimensionar cluster para 60 analistas de uso irregular. (B) o Redshift Serverless cobra por hora e ainda exige materializacao noturna, que o time nao tem condicao de manter. (C) subir um cluster EMR so para formatar os dados reintroduz o cluster que o requisito queria eliminar. (D) a replica diaria cria custo fixo e latencia de um dia nos dados.

---

### Questao 47
Uma ferramenta de BI tem 220 usuarios simultaneos e 18 paineis que rodam de hora em hora sobre 340 TB, com execucoes de 4 a 40 segundos. O contrato de negocio exige resposta abaixo de 5 segundos, e o financeiro quer custo horario previsivel, sem surpresa de fatura por varredura. Qual opcao atende?

A) Manter tudo no Athena, pagando por TB varrido, porque o custo acompanha o uso dos 220 usuarios
B) Usar o Redshift Spectrum, que le o Parquet direto do S3 sem mover os dados para o cluster
C) Distribuir os 18 paineis em Athena com materializacoes em tabelas, e as analises ad hoc no S3
D) Provisionar o Redshift com RA3 e Managed Storage, executando paineis e analises ad hoc nele

**Resposta: D**
**Explicacao:** (D) acerta: 18 paineis repetidos de hora em hora, 220 usuarios simultaneos e latencia abaixo de 5 segundos pedem warehouse, e o RA3 separa armazenamento gerenciado de compute com custo horario previsivel. (A) no Athena cada execucao paga de novo pelos bytes varridos. (B) o Spectrum le o S3 a cada consulta, sem materializar, e nao segura os 5 segundos. (C) dividir entre Athena e S3 mantem o preco por varredura nos paineis.

---

### Questao 48
A area de dados de um varejo tem 400 jobs Spark em Scala que rodam em um cluster Hadoop local com YARN, usam 3 JARs proprios e consomem 90 nos com 2 TB de RAM entre 1h e 6h por noite. A migracao nao pode reescrever os jobs. Qual servico executa esse workload com o menor esforco de adaptacao?

A) Migrar os 400 jobs para consultas SQL do Athena, executando a logica existente como UDF em Python
B) Executar os jobs no EMR, com YARN, JARs proprios, nos em Spot e encerramento automatico do cluster
C) Portar os jobs para o Glue, que roda Spark sem cluster e dispensa a gestao de nos e de versao do Spark
D) Rodar os jobs como funcoes Lambda empacotadas, uma por job, com o timeout maximo de 15 minutos

**Resposta: B**
**Explicacao:** (B) acerta: o EMR entrega cluster efemero com YARN, JARs proprios, Spot por grupo e encerramento automatico, que e o que os 400 jobs Spark ja esperam. (A) o Athena e SQL sob demanda e nao executa Spark nem os UDFs existentes. (C) o Glue roda Spark sem cluster, mas nao da o mesmo controle de recursos e bibliotecas e obrigaria a reescrever os jobs. (D) o Lambda para nos 15 minutos e nao comporta os joins de 2 TB do fechamento.

---

### Questao 49
Uma fintech quer migrar 40 microservicos de EC2 para ECS, mantendo 3 AZs e expondo apenas a API externa por HTTPS. Nao pode haver IP fixo nem porta aberta por instancia, e cada servico precisa descobrir o outro por nome. Qual combinacao de ECS atende?

A) Task com o modo de rede bridge, ECS Service com 6 tarefas e target group do tipo instance no ALB
B) Task com o modo de rede host, ECS Service com 6 tarefas e target group do tipo ip no ALB
C) ECS Service no Fargate com o modo awsvpc, target group do tipo ip e Service Connect para descoberta
D) Cluster com nos EC2 gerenciados fora do Auto Scaling, task com awsvpc e target group do tipo alb

**Resposta: C**
**Explicacao:** (C) acerta: o Fargate com awsvpc da uma ENI por tarefa, o ALB registra o container pelo alvo do tipo ip e o Service Connect resolve o nome interno sem IP fixo. (A) no modo bridge o trafego passa pela instancia, e o alvo do tipo instance nao acompanha o container que sobe e desce. (B) o modo host compartilha a porta da instancia e limita a um container por porta. (D) alvo do tipo alb e para destinos aninhados, nao para ECS.

---

### Questao 50
O nucleo de pagamento processa hoje 700 mensagens por segundo em uma fila FIFO e precisa atender um novo parceiro com pico de 12.000 mensagens por segundo, sem exigencia de ordem entre mensagens e com processamento em ate 60 segundos. A cota de transacoes da conta esta no padrao. Qual mudanca entrega o pico?

A) Migrar para uma fila standard e tratar as duplicatas com chave de idempotencia no consumidor
B) Manter a FIFO e criar 5 filas em paralelo, replicando a mesma mensagem nas cinco
C) Manter a FIFO e enviar as mensagens em lotes de 10 por chamada, sem alterar a cota atual
D) Gravar as mensagens em um bucket S3 e processar o lote a cada 15 minutos com EMR

**Resposta: A**
**Explicacao:** (A) acerta: a FIFO entrega 300 transacoes por segundo por fila na cota padrao, e a standard nao impoe ordem nem esse limite, entao 12.000 mensagens por segundo so pedem consumidor idempotente. (B) replicar em 5 filas embaralha a ordem original e multiplica a despesa. (C) lotes de 10 so passam de 300 por segundo com aumento de cota aprovado, cujo teto e 3.000. (D) processar a cada 15 minutos quebra o requisito de 60 segundos.

---

### Questao 51
Um cluster EKS roda 200 pods em subnets privadas, e a politica da empresa proibe credencial de longa duracao em manifesto ou variavel de ambiente. Cada workload le um bucket S3 proprio e nenhum pode acessar o bucket do outro. Qual desenho entrega a identidade correta a cada pod?

A) Um unico IAM role com PowerUserAccess no S3, anotado em todos os pods do cluster
B) Access keys de um usuario do console injetadas como Secret do Kubernetes em cada namespace
C) A role do node group, com permissao restrita aos prefixos de bucket, acessada por todos os pods
D) Uma role por workload, entregue por IRSA com o provider OIDC e um ServiceAccount anotado

**Resposta: D**
**Explicacao:** (D) acerta: o IRSA entrega credencial temporaria por workload via OIDC, atendendo a menos privilegio e a proibicao de chave de longa duracao no cluster. (A) uma role unica com PowerUser no S3 e o oposto de menos privilegio. (B) access key em Secret viola a politica da empresa e ainda vaza em caso de log. (C) a role do node vale para todo pod que roda no no e nao separa workload.

---

### Questao 52
Uma API publica de cotacao, em API Gateway REST com Lambda por tras, responde 1.800 requisicoes por segundo e tem p99 de 6 segundos; 40% das chamadas recebem 502 porque a funcao estoura a concorrencia. Setenta por cento dos clientes pedem o mesmo ticker, que muda no maximo a cada 60 segundos. Qual mudanca corta a carga no backend?

A) Elevar o limite de throttling do stage de 2.000 para 8.000 requisicoes por segundo
B) Habilitar o cache de resposta do stage, com TTL de 60 segundos, nas rotas de cotacao
C) Elevar o timeout de integracao para o maximo permitido e desativar os retries da tabela
D) Aumentar o payload maximo da API de 10 MB para 6 MB e ativar a compressao da resposta

**Resposta: B**
**Explicacao:** (B) acerta: 70% das chamadas pedindo o mesmo ticker, que muda no maximo a cada 60 segundos, fazem do cache do stage a via de cortar chamadas ao backend e derrubar o p99 de 6 segundos. (A) subir o throttling nao resolve 502 por concorrencia da funcao, so empurra mais trabalho para ela. (C) o timeout de integracao nao altera a latencia nem o limite de concorrencia. (D) payload maior nao ajuda um GET pequeno, e a compressao nao poupa a invocacao.

---

## DOMINIO 4: Design Cost-Optimized Architectures (20%)

### Questao 53
Uma empresa com 4.000 instancias EC2, 900 volumes EBS e 3 meses de metricas quer saber, antes de assinar qualquer compromisso, quais recursos estao superdimensionados, quais migrariam para processadores Arm sem mexer no codigo e quais volumes estao sem uso. Qual leitura do Compute Optimizer esta correta?

A) Dimensionamento de instancia e familia, migracao para processadores Graviton, geracao mais recente de CPU e recurso ocioso, a partir das metricas do CloudWatch
B) Evolucao do gasto por conta e por centro de custo, a partir do Cost Explorer e do Cost and Usage Report
C) Distribuicao geografica das cargas, a partir do historico de latencia de cada regiao e de cada usuario
D) Plano de compromisso por regiao, a partir do historico de 12 meses de Reserved Instances da conta

**Resposta: A**
**Explicacao:** (A) acerta: o Compute Optimizer usa as metricas do CloudWatch e devolve quatro tipos de recomendacao - dimensionamento, migracao para Graviton, geracao mais nova de CPU e recurso ocioso - com a economia estimada. (B) evolucao de gasto por conta e centro de custo e resposta do Cost Explorer e do CUR. (C) distribuicao geografica depende de latencia e nao entra na ferramenta. (D) plano de compromisso e saida do time de financas, nao do otimizador.

---

### Questao 54
O financeiro pediu duas respostas sobre a conta que subiu 40% em agosto: onde o dinheiro foi gasto e quais recursos estao pagando sem uso hoje. A organizacao tem 38 contas e nenhum time quer contratar ferramenta extra. Qual combinacao responde as duas perguntas?

A) Usar apenas o Trusted Advisor, que mostra a evolucao diaria do gasto e a quebra por servico
B) Usar apenas o Cost Explorer, que lista os volumes EBS sem anexo e os IPs elasticos ociosos
C) Usar o Cost Explorer para decompor o gasto e o Trusted Advisor para os recursos ociosos e subutilizados
D) Usar o AWS Budgets, que identifica recursos subutilizados e avisa quando o custo medio do mes sobe

**Resposta: C**
**Explicacao:** (C) acerta: o Cost Explorer mostra onde o dinheiro foi gasto, com tendencia e filtro por tag, e o Trusted Advisor aponta recurso ocioso ou subutilizado com a economia estimada. (A) o Trusted Advisor nao mostra tendencia diaria nem quebra por servico. (B) o Cost Explorer mostra o que foi cobrado, nao varre o inventario de recurso. (D) Budget e orcamento com alerta por limite, nao estimativa de economia.

---

### Questao 55
A conciliacao mensal atende 900 recursos em 11 centros de custo e hoje leva 3 dias em planilha, porque o painel mostra apenas o total do mes. O time de financas precisa ver o gasto diario separado por tag de centro de custo. Qual configuracao entrega isso com o menor esforco?

A) Manter a granularidade mensal e refazer o rateio no fechamento, porque o dado diario nao altera o total
B) Exportar o relatorio de uso em CSV toda semana e somar as semanas na planilha antes de ratear
C) Assinar a granularidade horaria, que entrega o mesmo detalhe diario com latencia menor
D) Ativar a granularidade diaria nas preferencias e segmentar por filtro de tag, ciente da cobranca por pagina de uso

**Resposta: D**
**Explicacao:** (D) acerta: so a granularidade diaria detalha o dia no Cost Explorer, e o filtro por tag entrega o rateio por centro de custo, com a cobranca por pagina de uso como contrapartida. (A) refazer no fechamento entrega o mesmo dado mensal e o mesmo trabalho. (B) somar CSV semana a semana arredonda e atrasa a conciliacao. (C) granularidade horaria so existe no Cost and Usage Report, nao no Cost Explorer.

---

### Questao 56
A organizacao tem 60 contas e um orcamento mensal de USD 180.000. Em quatro delas, os testes de integracao disparam maquinas a qualquer hora e consumiram USD 61.000 no mes passado. O financeiro quer ser avisado em 80% do orcamento e ver o ambiente de teste desligado sozinho quando o limite for ultrapassado. Qual servico faz os dois?

A) Configurar um alarme do CloudWatch sobre a metrica de cobranca, com acao de parada das instancias
B) Criar um Budget com alerta em 80% e acao de parada das contas de teste, autorizada por um IAM role e publicada no SNS
C) Configurar o Cost Explorer com alerta por conta e desligar as instancias manualmente ao receber o aviso
D) Habilitar a deteccao de anomalia de custo por conta, que dispara o desligamento quando o gasto medio sobe

**Resposta: B**
**Explicacao:** (B) acerta: Budget compara o gasto com o teto por conta ou por tag, avisa em 80% e executa a parada com um IAM role autorizado, publicando o alerta no SNS. (A) o alarme de CloudWatch nao conhece o teto consolidado das 60 contas e a metrica de cobranca atrasa ate um dia. (C) aviso por e-mail nao desliga nada e depende de pessoa. (D) anomalia detecta desvio de gasto, nao para recurso por conta.

---

### Questao 57
A empresa ativou a tag de centro de custo no faturamento e, mesmo assim, 22% do gasto de marco apareceu como nao alocado, porque os desenvolvedores criam recursos sem a tag. A Financeira quer impedir o proximo mes perdido. Qual configuracao trata a causa?

A) Definir a tag como obrigatoria na tag policy da Organizations e negar a criacao sem ela por SCP
B) Exigir a tag em toda requisicao com uma condicao de chave de tag na policy do IAM Identity Center
C) Configurar o AWS Config para corrigir automaticamente todo recurso criado sem a tag de centro de custo
D) Rodar um job semanal que lista os recursos sem tag e abre chamado para o time responsavel

**Resposta: A**
**Explicacao:** (A) acerta: a tag policy declara a chave obrigatoria na Organizations e o SCP nega a criacao de recurso sem ela, barrando o desperdicio na origem. (B) a condicao de tag em policy so vale nas operacoes que a suportam e nao barra a criacao em geral. (C) o Config detecta a nao conformidade, mas a correcao ainda depende de automacao do cliente. (D) o job semanal e reativo: o custo do mes ja aconteceu.

---

### Questao 58
A tag de alocacao Centro de custo foi ativada no dia 1 de fevereiro, e o fechamento de janeiro precisa da mesma distribuicao por centro de custo. O time descobre que a data de vigencia da tag pode ser ajustada para tras. Qual leitura do faturamento esta correta?

A) Consultar o Cost Explorer com o filtro de tag, que recompoe o historico anterior a ativacao
B) Consultar o Cost and Usage Report de janeiro com Athena, que guarda a tag aplicada na data de origem
C) Tratar janeiro como custo nao alocado e comecar o rateio no dia seguinte a ativacao da tag
D) Reativar a tag com a vigencia retroativa, para que o billing reconstrua o mes fechado

**Resposta: C**
**Explicacao:** (C) acerta: a informacao de tag de alocacao so existe no dado de faturamento a partir da ativacao, e nao ha como reconstruir janeiro; o caminho e aceitar o mes anterior como nao alocado. (A) o filtro do Cost Explorer devolve vazio para o periodo anterior. (B) o CUR tambem so guarda a tag depois da ativacao. (D) nao existe vigencia retroativa para tag de alocacao no faturamento.

---

### Questao 59
O CloudWatch mostra 18% de CPU media em 40 instancias m5.2xlarge nos ultimos 30 dias, e o time quer cortar para m5.large. No ultimo fechamento mensal a CPU chegou a 94% por 25 minutos e a pool de conexao do banco esgotou. Qual criterio decide o tamanho?

A) Reduzir para m5.large com base na media de 18% e deixar o auto scaling crescer durante o fechamento
B) Basear a decisao no percentil 99 e nas metricas de memoria e de rede, preservando folga para o pico de mes a mes
C) Migrar as 40 instancias para Spot, com checkpoint a cada 10 minutos e retomada na manha seguinte
D) Assinar um Compute Savings Plan de 1 ano nas 40 instancias atuais e revisar o tamanho no vencimento

**Resposta: B**
**Explicacao:** (B) acerta: o pico de 25 minutos no fechamento estourou a pool de conexao apesar da CPU media baixa, entao a decisao tem de olhar percentil 99, memoria e rede, e nao a media. (A) a instancia reduzida trava antes e o auto scaling reage depois do estrago. (C) o fechamento tem prazo e nao tolera checkpoint nem retomada. (D) o plano de 1 ano trava as 40 instancias no tamanho grande e paga o pico o ano inteiro.

---

### Questao 60
A empresa tem um Compute Savings Plan de USD 60.000 por mes e o relatorio mostra 92% de cobertura e 71% de utilizacao, com o compromisso renovando no fim do trimestre. O que esses dois numeros indicam?

A) Cobertura mede quanto do compromisso foi consumido e utilizacao mede quanto do uso elegivel esta coberto
B) Os dois indicadores medem a mesma grandeza, e a diferenca vem da granularidade escolhida no relatorio
C) Com 92% de cobertura nao ha desperdicio, porque o plano esta pagando quase toda a demanda elegivel
D) Cobertura e quanto do uso elegivel o plano paga e utilizacao e quanto do plano e usado; 71% indica compromisso acima da demanda

**Resposta: D**
**Explicacao:** (D) acerta: cobertura e quanto do uso elegivel o plano paga - 92% - e utilizacao e quanto do compromisso foi usado - 71% -, logo sobram USD 17.400 por mes de compromisso ocioso, sinal de plano maior que a demanda. (A) inverte os dois indicadores. (B) sao grandezas distintas e a diferenca nao vem de granularidade. (C) alta cobertura convive com desperdicio: falta uso, nao pagamento.

---

### Questao 61
Numa terca-feira a fatura de um dia passou de USD 12.000 para USD 41.000, concentrada no EC2 de uma regiao, sem mudanca registrada pelo time. O financeiro quer o alerta em horas, com o servico e a regiao identificados, e quer que ele chegue junto com o aviso de proximidade do orcamento. Qual servico entrega?

A) Habilitar um alarme do CloudWatch sobre a metrica de cobranca, que dispara assim que o gasto do dia muda
B) Ativar a deteccao de anomalia de custo com monitor por servico e regiao, notificada por SNS, ligada a um Budget
C) Assinar um plano de suporte Business, que avisa sobre desperdicios e desvios de gasto da conta
D) Rodar o Cost Explorer com granularidade horaria e consultar o grafico toda semana para antecipar a deteccao

**Resposta: B**
**Explicacao:** (B) acerta: a deteccao de anomalia aprende o padrao do gasto e avisa em horas o pico por servico e regiao, publicando no SNS e acionando o alerta do Budget, sem depender de alguem olhar grafico. (A) a metrica de cobranca do CloudWatch chega com ate um dia de atraso e nao isola o servico. (C) plano de suporte cobre casos tecnicos, nao gasto. (D) o Cost Explorer so tem granularidade diaria e nao notifica.

---

### Questao 62
A area financeira precisa listar os 20 recursos mais caros por tag, com o id do recurso, hora a hora, nos ultimos 14 meses, e o Cost Explorer nao mostra esse detalhe. O relatorio mensal ocupa cerca de 900 GB. Qual desenho entrega essa visao sem banco dedicado?

A) Habilitar a granularidade diaria no Cost Explorer e filtrar os 20 recursos mais caros por tag no grafico
B) Baixar a fatura mensal em PDF para o S3 e usar o QuickSight para extrair o detalhamento por recurso
C) Publicar o Cost and Usage Report no S3 com as colunas de tag e de resource id e consultar com Athena por data
D) Abrir um chamado no AWS Support pedindo o detalhamento de custo por recurso dos ultimos 14 meses

**Resposta: C**
**Explicacao:** (C) acerta: o CUR entrega a linha de uso com resource id e coluna de tag, e o Athena com particionamento por data vira relatorio operacional de 14 meses sobre 900 GB mensais. (A) o grafico do Cost Explorer mostra uso e servico, nao a linha com o recurso. (B) a fatura em PDF nao traz detalhamento por recurso. (D) o suporte AWS reporta a infraestrutura AWS, nao o uso de recurso do cliente.

---

### Questao 63
Uma empresa de software tem 6.000 clientes e roda a plataforma inteira em uma conta, com ALB, NAT, cluster EKS e RDS compartilhados. O preco do contrato depende do custo por cliente ativo, e 40% do gasto esta em recurso compartilhado. Qual metodo entrega essa metrica de negocio?

A) Marcar os recursos dedicados com CustomerId e aplicar uma chave de custo nos recursos compartilhados, medindo o resultado por cliente
B) Dividir o custo dos recursos compartilhados igualmente entre os 6.000 clientes, ja que todos usam a mesma plataforma
C) Migrar cada cliente para uma conta AWS propria, o que isola o custo sem depender de nenhuma regra de rateio
D) Apurar o custo por cliente na fatura consolidada da conta, que ja traz a dimensao de cliente no detalhamento

**Resposta: A**
**Explicacao:** (A) acerta: com CustomerId nos recursos dedicados e uma chave de custo para a plataforma compartilhada, o time chega ao custo por cliente ativo e consegue precificar os 6.000 contratos. (B) divisao igual distorce, porque 40 clientes concentram 70% das chamadas de API. (C) 6.000 contas nao sao viaveis e o control plane ainda exigiria rateio. (D) a fatura consolidada nao tem dimensao de cliente, so de conta e servico.

---

### Questao 64
Um ambiente de homologacao mantem 15 RDS MySQL db.r6g.xlarge com 200 GB cada, parados nas madrugadas e aos fins de semana, e 6 balanceadores, 4 ALB e 2 NLB, que ficaram sem trafego apos a retirada de um sistema. A infraestrutura esperava custo proximo de zero e a fatura mostra USD 1.900 por mes. Qual leitura do custo esta correta?

A) Parar as instancias RDS encerra a cobranca do servico, e o custo restante vem so dos snapshots manuais
B) Os balanceadores ociosos continuam gerando cobranca de uso por requisicao, que e a maior parte da fatura
C) O custo e inevitavel enquanto as 15 instancias existirem na conta, mesmo paradas, por cobranca de instancia declarada
D) O RDS parado ainda cobra armazenamento provisionado, backups e I/O provisionada, e cada balanceador mantem a tarifa por hora

**Resposta: D**
**Explicacao:** (D) acerta: parar a instancia RDS zera o consumo de instancia, mas armazenamento provisionado, backups e I/O provisionada continuam na fatura, e cada balanceador ocioso mantem a tarifa por hora. (A) a parada nao encerra a cobranca do servico inteiro. (B) sem trafego nao ha uso de load balancer a cobrar, e o peso da fatura esta no armazenamento. (C) instancia RDS parada nao e cobrada por hora de instancia.

---

### Questao 65
A diretoria cortou 18% do orcamento de nuvem do proximo trimestre. Os 24 sistemas de producao tem contrato de RTO e nao podem ser desligados, e 100% do gasto atual esta coberto por compromissos de 3 anos ja assinados e nao renegociaveis. Qual caminho entrega a reducao?

A) Tratar o compromisso ja assinado como piso do gasto e cortar primeiro o que nao tem SLA: recurso ocioso, batch em Spot e ambientes de desenvolvimento
B) Reduzir 18% cortando 6 horas de disponibilidade de 6 dos 24 sistemas de producao durante o expediente
C) Assinar Savings Plans adicionais de 1 ano para as instancias restantes, o que baixa o custo medio por hora
D) Migrar as 24 instancias de producao para Spot, com checkpoint a cada 5 minutos e retomada automatica

**Resposta: A**
**Explicacao:** (A) acerta: compromisso de 3 anos e o piso do gasto, entao o corte tem de vir das camadas sem SLA, como recurso ocioso, batch tolerante a interrupcao em Spot com checkpoint e ambiente descartavel. (B) derrubar horario de atendimento fere os contratos de RTO com o cliente. (C) Savings Plan novo aumenta o compromisso e trava a reducao. (D) Spot nao serve a sistema com RTO de minutos e carga transacional.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**
