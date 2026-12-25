# AWS Certified Solutions Architect - Simulado 03 (SAA-C03)
## Total: 65 Questões | Tempo Recomendado: 130 minutos

---

## DOMÍNIO 1: Design Secure Architectures (30%)

### Questão 01
Uma empresa tem 3.000 instâncias EC2 e 40 contas AWS, e o time de segurança quer detecção contínua de comportamento malicioso, como mineração de criptomoeda e comunicação com servidores de comando e controle, sem instalar agente nas máquinas e sem coletar logs de aplicação. Qual serviço atende?

A) O Amazon Inspector, que varre as instâncias em busca de vulnerabilidades conhecidas
B) O AWS Config, que avalia a configuração dos recursos contra regras definidas pela empresa
C) O Amazon GuardDuty, que analisa CloudTrail, VPC Flow Logs e logs de DNS de forma continua
D) O AWS Security Hub, que agrega os achados dos demais serviços de segurança da conta

**Resposta: C**
**Explicação:** A alternativa correta é (C). O GuardDuty detecta ameaça sem agente, analisando eventos de gerenciamento do CloudTrail, registros de fluxo da VPC e consultas de DNS. (A) O Inspector procura vulnerabilidades, não padrões de C2 ou mineração. (B) O Config avalia configuração, não comportamento malicioso. (D) O Security Hub agrega achados de outros serviços, mas não faz a detecção sozinho.

---

### Questão 02
O time de segurança recebe todos os dias um finding do GuardDuty de reconhecimento de porta para um scanner de vulnerabilidade interno que roda legitimamente as 2h da manhã a partir de um IP conhecido. O requisito é parar o ruído sem reduzir a cobertura de detecção e sem desligar o serviço. O que fazer?

A) Criar um filtro no GuardDuty que casa com o padrão do scanner e definir a ação de arquivar o achado
B) Desabilitar o detector do GuardDuty nas contas afetadas e reabilitar quando o scan terminar
C) Trocar o GuardDuty pelo Amazon Inspector, que não gera achados de reconhecimento de porta
D) Enviar os achados para o Security Hub e marcar todos como suprimidos manualmente

**Resposta: A**
**Explicação:** A alternativa correta é (A). Um filtro do GuardDuty casa o padrão do scanner conhecido e arquiva o achado automaticamente, mantendo a detecção ligada para o resto do ambiente. (B) desligar o detector abre um ponto cego. (C) trocar pelo Inspector elimina a detecção de ameaça de rede. (D) suprimir tudo no Security Hub não evita o ruído na origem e ainda esconde achados reais.

---

### Questão 03
Uma seguradora armazena 80 TB de documentos em buckets S3 e precisa descobrir quais objetos contêm CPF, cartão de crédito e dados de saúde, além de receber um alerta quando um novo objeto sensível for gravado. O time já usa o GuardDuty nas contas. Qual serviço atende?

A) O GuardDuty, que inspeciona o conteúdo dos objetos e classifica os dados sensíveis neles
B) O Amazon Macie, que descobre e classifica dados sensíveis nos buckets com aprendizado de máquina
C) O AWS Config, que grava a linha do tempo das mudanças de configuração ocorridas em cada objeto S3
D) O Amazon Inspector, que avalia os buckets S3 contra a lista de vulnerabilidades conhecidas

**Resposta: B**
**Explicação:** A alternativa correta é (B). O Macie usa aprendizado de máquina e identificadores gerenciados para encontrar e classificar PII em objetos S3 e alertar novos achados. (A) O GuardDuty detecta atividade suspeita, mas não classifica dados pessoais no conteúdo. (C) O Config registra mudanças de configuração do bucket. (D) O Inspector avalia vulnerabilidade de workload, não conteúdo de PII.

---

### Questão 04
Um banco usa um formato próprio de número de conta, com 14 dígitos e um prefixo fixo, em 60 contas da organização. A exigência é identificar esses números em 400 buckets e centralizar os achados de todas as contas em uma conta de segurança. Qual configuração atende?

A) Ativar o GuardDuty em todas as contas e criar uma lista de IPs confiáveis com o prefixo do banco
B) Criar uma regra do AWS Config que verifica o nome do objeto e envia o resultado por e-mail
C) Usar o Inspector para varrer os buckets e publicar os relatórios em um tópico SNS central
D) Habilitar o Macie com identificador personalizado e uma conta administradora delegada

**Resposta: D**
**Explicação:** A alternativa correta é (D). O Macie aceita identificadores personalizados para formatos próprios e, com uma conta administradora delegada, centraliza os achados das 60 contas. (A) O GuardDuty não lê o conteúdo para achar o número de conta. (B) O Config verifica a configuração do recurso, não o dado interno. (C) O Inspector não classifica dados sensíveis em bucket.

---

### Questão 05
Uma empresa faz o build de 250 imagens por semana, publica no Amazon ECR e roda as cargas em 400 instâncias EC2 e 90 funções Lambda. O time precisa de varredura continua de vulnerabilidades nas imagens, nas instâncias e nas funções, com priorização pelo contexto de rede e exposição. Qual serviço atende?

A) O Amazon Inspector, com varredura de imagens no ECR, de instâncias EC2 e de funções Lambda
B) O Amazon GuardDuty, com a proteção de runtime habilitada em todas as contas da organização
C) O AWS Config, com regras gerenciadas de CVE aplicadas aos repositórios e as instâncias
D) O AWS Trusted Advisor, que lista as vulnerabilidades conhecidas por categoria de serviço

**Resposta: A**
**Explicação:** A alternativa correta é (A). O Inspector v2 cobre imagens no ECR, instâncias EC2 via SSM e funções Lambda, com pontuação por exposição e rede. (B) O GuardDuty detecta comportamento, não CVE de pacote. (C) O Config não tem base de vulnerabilidades. (D) O Trusted Advisor da recomendações gerais de custo e limites e não varre CVE.

---

### Questão 06
A organização tem 70 contas e três equipes recebem achados separados do GuardDuty, do Inspector e do Macie. A diretoria quer um painel único com todos os achados, um escore de conformidade do CIS e a habilitação automática em contas novas. O que implanta?

A) Um dashboard do CloudWatch que consolida as métricas publicadas por cada serviço de segurança
B) Um agregador do AWS Config que reúne a configuração dos recursos e calcula o escore de risco
C) O Security Hub com conta administradora delegada, padrões habilitados e auto-enable nas contas novas
D) O Amazon Detective com um grafo que mostra a postura de segurança de todas as contas juntas

**Resposta: C**
**Explicação:** A alternativa correta é (C). O Security Hub recebe achados do GuardDuty, Inspector e Macie em formato comum, aplica padrões como o CIS e habilita contas novas automaticamente pela conta administradora. (A) O CloudWatch mostra métricas, não findings. (B) O Config mede configuração, não postura de segurança agregada. (D) O Detective investiga um incidente, não é painel de postura.

---

### Questão 07
Após um finding de credencial de instância exposta, o time precisa reconstruir o caminho do invasor: quais roles ele assumiu, quais buckets acessou e de quais IPs veio, cruzando CloudTrail, Flow Logs e DNS em uma linha do tempo visual. Qual serviço usar?

A) O Amazon GuardDuty, que gera os findings e permite filtrar por severidade e por tipo
B) O Amazon Detective, que monta um grafo de comportamento e linha do tempo das entidades
C) O AWS Security Hub, que agrega os findings de várias fontes em um formato comum
D) O AWS CloudTrail, que guarda o evento individual sem correlacionar as entidades envolvidas

**Resposta: B**
**Explicação:** A alternativa correta é (B). O Detective correlaciona CloudTrail, VPC Flow Logs e DNS e exibe grafo e linha do tempo das entidades envolvidas, o que reconstrói o caminho do atacante. (A) O GuardDuty só emite o achado, sem a correlação visual. (C) O Security Hub agrega e prioriza, mas não investiga o grafo. (D) O CloudTrail guarda eventos isolados, sem montar o grafo.

---

### Questão 08
Um time quer que todo achado de alta severidade do Security Hub sobre um bucket S3 sem criptografia dispare, sem intervenção humana, uma função que aplica a criptografia padrão e registra a ação. Qual arquitetura atende?

A) Uma regra do AWS Config que detecta o bucket e chama o SNS para um operador corrigir
B) Um alarme do CloudWatch na métrica do GuardDuty que executa um runbook do Systems Manager
C) Uma subscrição de e-mail no tópico do Security Hub que o time atende no horário comercial
D) Uma regra do EventBridge filtrada pelo achado do Security Hub que invoca o remediador

**Resposta: D**
**Explicação:** A alternativa correta é (D). Uma regra do EventBridge com filtro no formato ASFF do Security Hub dispara a função Lambda que corrige o bucket e registra a ação. (A) O encaminhamento por SNS depende de um operador agir. (B) rodar runbook a partir da métrica do GuardDuty não parte do achado do Security Hub. (C) e-mail também depende de ação humana e não é automático.

---

### Questão 09
Depois de 2.000 objetos sumirem de um bucket, a investigação olhou o CloudTrail e só encontrou eventos de gerenciamento, como CreateBucket e PutBucketPolicy, sem registro de quem chamou DeleteObject. O trail existia e cobria todas as regiões. Qual a causa?

A) As chamadas de objeto do S3 são data events, que precisam ser habilitados explicitamente no trail
B) O CloudTrail não registra ações do S3 e exige o Amazon Macie para ver operações de objeto
C) O bucket tem o Object Lock habilitado, o que impede o CloudTrail de gravar as exclusões
D) Os eventos de objeto ficam só no AWS Config, que grava a configuração de cada objeto no bucket

**Resposta: A**
**Explicação:** A alternativa correta é (A). O CloudTrail grava por padrão os eventos de gerenciamento; as operações de objeto do S3 são data events e precisam ser habilitadas no trail para aparecer. (B) O Macie classifica dados e não registra chamadas de API. (C) O Object Lock impede a exclusão, não a gravação do log. (D) O Config registra configuração do recurso, não a chamada DeleteObject.

---

### Questão 10
Uma empresa com 55 contas-membros e três regiões ativas precisa que todos os eventos de API cheguem a um único bucket imutável da conta de log, inclusive eventos de novas contas criadas depois. Qual recurso entrega isso com o menor esforço de administração?

A) Um trail por conta, em cada região, com envio manual para um bucket compartilhado na conta raiz
B) Um trail de organização no Organizations, entregando para um bucket central em todas as regiões
C) O CloudTrail Insights habilitado em cada conta, gravando os eventos anômalos em um bucket
D) O AWS Config habilitado em todas as contas, com agregação automática dos eventos de API

**Resposta: B**
**Explicação:** A alternativa correta é (B). O trail de organização cobre automaticamente todas as contas-membro, inclusive as criadas depois, e entrega os eventos multirregional em um bucket central. (A) trail por conta com envio manual gera trabalho e pontos de falha. (C) O CloudTrail Insights destaca anomalias, mas não substitui o trail completo. (D) O Config não registra chamadas de API como o trail faz.

---

### Questão 11
O regulador exige prova de que os logs de auditoria não foram alterados, e a própria equipe de nuvem tem acesso administrativo as contas. O requisito é que nem um administrador consiga apagar ou editar os arquivos de log durante 7 anos. Qual combinação atende?

A) Concentrar os logs no bucket da conta de produção e habilitar versionamento com MFA Delete no bucket
B) Assinar os arquivos com uma chave do KMS e confiar no CloudTrail para impedir a exclusão
C) Gravar os logs em uma conta separada com política que nega DeleteObject e usar validação de arquivo
D) Exportar os logs para o Security Hub e configurar retenção de 7 anos no armazenamento do serviço

**Resposta: C**
**Explicação:** A alternativa correta é (C). A validação de arquivo gera digest para provar integridade, e gravar em conta separada com política que nega DeleteObject impede a exclusão até por admin da conta de origem. (A) O admin da produção ainda consegue apagar. (B) O KMS assina, mas não impede a exclusão. (D) O Security Hub guarda achados, não os logs de auditoria.

---

### Questão 12
A política exige que 300 volumes EBS estejam criptografados. O time quer ser avisado quando um volume novo nascer sem criptografia e que a correção seja aplicada automaticamente, com a ação registrada para auditoria. Qual serviço resolve?

A) O AWS Config com uma regra de criptografia e a remediação automática via SSM Automation
B) O Amazon Inspector, que reporta o volume sem criptografia na próxima varredura agendada
C) O CloudTrail, que registra a criação do volume e notifica o time por um tópico SNS
D) O GuardDuty, que gera um finding de criptografia ausente e permite remediá-lo no painel

**Resposta: A**
**Explicação:** A alternativa correta é (A). Uma regra do AWS Config detecta o volume sem criptografia e dispara a remediação automática por SSM Automation, registrando a execução. (B) O Inspector reporta CVE e não criptografia. (C) O CloudTrail registra a criação, mas não avalia nem corrige. (D) O GuardDuty não gera achado de criptografia ausente.

---

### Questão 13
Antes de fechar um contrato com um cliente do setor financeiro, o time de segurança precisa obter o relatório SOC 2 da AWS, o certificado PCI DSS e aceitar os termos de confidencialidade diretamente no console. Qual recurso fornece essa documentação?

A) O AWS Trusted Advisor, que lista os controles de conformidade atendidos por serviço
B) O AWS Config, que emite o certificado de conformidade da conta após a avaliação
C) O Security Hub, que gera o relatório de auditoria a partir dos achados de conformidade
D) O AWS Artifact, que disponibiliza relatórios de auditoria e acordos de conformidade

**Resposta: D**
**Explicação:** A alternativa correta é (D). O AWS Artifact é o portal que entrega relatórios de auditoria da AWS, como SOC e PCI, e permite aceitar os acordos de conformidade no console. (A) O Trusted Advisor da recomendações de arquitetura e custo. (B) O Config avalia recursos da conta, não emite certificado da AWS. (C) O Security Hub agrega achados de segurança, sem a documentação de auditoria.

---

### Questão 14
A organização exige que nenhuma conta-membro desative o CloudTrail, o GuardDuty ou o Config, e que nenhuma carga seja criada fora das regiões eu-west-1 e eu-central-1, por residência de dados. Onde aplicar esse bloqueio de forma que nem o administrador da conta consiga burlar?

A) Em uma IAM policy anexada ao usuário administrador de cada conta-membro
B) Em uma SCP na raiz da organização que nega as ações e as regiões fora da lista
C) Em um permission set do IAM Identity Center com a restrição de sessão curta
D) Em uma regra do AWS Config que corrige os recursos criados na região errada

**Resposta: B**
**Explicação:** A alternativa correta é (B). A SCP é o único controle que o administrador de uma conta-membro não consegue remover, e por isso garante o bloqueio mesmo contra quem tem admin local. (A) A IAM policy do próprio admin seria removível por ele. (C) O permission set controla a sessão federada, não as ações de administração locais. (D) O Config detecta e remedia, mas não impede a criação na região errada antes da ação.

---

### Questão 15
Uma empresa vai colocar 30 novas contas em produção em 3 meses e quer um ambiente com log central, acesso federado e baseline de segurança aplicados de forma repetível, sem montar o pipeline do zero em cada conta. Qual serviço usar?

A) O AWS Organizations com uma SCP única que padroniza todas as contas novas
B) O AWS CloudFormation StackSets com templates mantidos por conta nos repositórios
C) O AWS Control Tower, com Account Factory e os guardrails preventivos e detectivos
D) O AWS Service Catalog com um portfólio de produtos aprovados por departamento

**Resposta: C**
**Explicação:** A alternativa correta é (C). O Control Tower monta a landing zone com Organizations, IAM Identity Center e CloudTrail central, e a Account Factory cria contas novas já com os guardrails aplicados. (A) A SCP sozinha não cria baseline de log nem acesso federado. (B) StackSets aplica templates, mas não entrega a governança de contas. (D) O Service Catalog publica produtos, sem o baseline de segurança.

---

### Questão 16
A conta A e dona de uma chave do KMS usada para criptografar dados de clientes, e a conta B precisa descriptografar esses dados. A conta A quer que o time da conta B cuide das permissões dos seus próprios usuários, sem que a conta A edite a key policy a cada novo funcionário. Como configurar?

A) Na key policy, delegar a conta B como principal e permitir kms:CreateGrant para a role dela
B) Dar kms:Decrypt a conta raiz da conta A e instruir a conta B a usar a mesma chave
C) Copiar o material da chave para a conta B e criar uma chave local com o mesmo alias
D) Desabilitar a key policy e confiar apenas nas IAM policies das duas contas envolvidas

**Resposta: A**
**Explicação:** A alternativa correta é (A). A key policy é a base da autorização no KMS; delegar a conta B como principal e permitir CreateGrant deixa a própria conta B administrar os grants de seus usuários. (B) dar Decrypt a conta A não beneficia a conta B. (C) O material da chave nunca sai do KMS. (D) sem a key policy permitindo, a IAM policy isolada não autoriza o uso da chave.

---

### Questão 17
Um bucket S3 usa SSE-KMS com uma chave da conta dona, e a conta de dados lê o bucket entre contas. O time percebe que a conta de dados consegue listar o bucket, mas falha ao abrir o objeto com AccessDenied, mesmo com S3:GetObject liberado nas duas policies. Qual é a causa mais provável?

A) O bucket precisa desabilitar o SSE-KMS e usar SSE-S3 para permitir a leitura entre contas
B) A conta de dados precisa de S3:PutObject para que o S3 consiga ler o objeto criptografado
C) O acesso entre contas do S3 não aceita SSE-KMS, apenas criptografia gerenciada pela AWS
D) Falta kms:Decrypt a conta de dados na key policy da chave que protege o bucket

**Resposta: D**
**Explicação:** A alternativa correta é (D). Com SSE-KMS entre contas, o caller precisa também de KMS:Decrypt na chave que protege o bucket, além do S3:GetObject nas duas policies. (A) desligar a criptografia enfraquece a segurança sem resolver a autorização. (B) PutObject não tem relação com a leitura. (C) O S3 aceita SSE-KMS em acesso entre contas normalmente.

---

### Questão 18
Uma lei exige que os dados pessoais de cidadãos europeus fiquem em repouso na região eu-central-1 e que as chaves usadas para criptografá-los também residam nessa região. A aplicação roda em várias regiões e usa o KMS. O que garante a exigência?

A) Usar uma chave multi-region do KMS com a primária em eu-central-1 e réplicas nas demais
B) Criar a chave do KMS em eu-central-1 e configurar a criptografia apenas nessa região
C) Habilitar o KMS gerenciado pela AWS, que replica a chave automaticamente entre as regiões
D) Criptografar no cliente com uma chave local e guardar a chave em um bucket na mesma conta

**Resposta: B**
**Explicação:** A alternativa correta é (B). As chaves do KMS são regionais, então criar a chave em eu-central-1 e criptografar só nessa região cumpre a exigência de que dado e chave residam no mesmo país. (A) A chave multi-region replicaria o material para fora da região, violando a lei. (C) não há replicação automática de chave gerenciada entre regiões. (D) guardar a chave em bucket não garante a residência exigida.

---

### Questão 19
Uma avaliação de segurança mostrou que uma role de aplicação tem a permissão iam:PassRole e iam:AttachRolePolicy sobre uma role com permissão de administrador, permitindo que a aplicação eleve o próprio privilégio. Qual correção remove a escalação mantendo a aplicação funcionando?

A) Reduzir a duração máxima da sessão da role para 15 minutos em todas as contas da organização
B) Ativar o GuardDuty na conta e esperar o finding de mudança de permissão privilegiada
C) Restringir o PassRole ao ARN da role que a aplicação realmente usa e remover o AttachRolePolicy
D) Anexar uma permissions boundary ampla que permita todas as ações para a role da aplicação

**Resposta: C**
**Explicação:** A alternativa correta é (C). O excesso vem de PassRole amplo somado a AttachRolePolicy; restringir o PassRole ao ARN usado e remover a capacidade de anexar policy corta a escalação. (A) A duração da sessão não impede a elevação. (B) detecção posterior não evita o abuso. (D) Uma boundary ampla não restringe nada e ainda libera mais ações.

---

## DOMÍNIO 2: Design Resilient Architectures (26%)

### Questão 20
Uma empresa com 120 recursos entre RDS, DynamoDB, EFS e EBS quer uma política única de backup definida por tag, com retenção de 35 dias para alguns recursos e envio para armazenamento frio após 90 dias, além de um cofre separado por ambiente. Qual serviço usar?

A) O AWS Backup, com planos por tag, ciclo de vida no cofre e cofres separados por ambiente
B) O backup nativo de cada serviço, com scripts próprios que copiam os dados para o S3 Glacier
C) O Amazon S3 com replicação entre regiões e regras de ciclo de vida por classe de armazenamento
D) O AWS Storage Gateway com um gateway em cada ambiente e snapshots agendados por gateway

**Resposta: A**
**Explicação:** A alternativa correta é (A). O AWS Backup centraliza a política por tag em serviços diferentes, aplica a retenção e o ciclo de vida até o armazenamento frio dentro do cofre. (B) scripts próprios por serviço multiplicam o esforço e não tem catálogo único. (C) O S3 cobre objetos e não os volumes e bancos listados. (D) O Storage Gateway integra ambiente local e nuvem, sem orquestrar a política.

---

### Questão 21
O time de DR precisa que as cópias de backup sobrevivam a exclusão acidental ou maliciosa mesmo na conta de produção, e que uma cópia exista em outra conta e outra região. Qual combinação atende?

A) Backups locais na mesma conta e uma cópia manual para o S3 com versionamento habilitado
B) Um snapshot diário com retenção de 7 dias e uma política de bucket que nega a exclusão
C) O AWS Backup com cópia entre contas e regiões e o Vault Lock em modo de conformidade
D) O AWS Backup com um cofre na conta de produção e o MFA Delete no bucket de destino

**Resposta: C**
**Explicação:** A alternativa correta é (C). O Vault Lock em modo de conformidade impede a exclusão das cópias nem pelo administrador da conta, e a cópia cruzada entre contas e regiões sobrevive a perda de uma delas. (A) versionamento no S3 não cobre os demais recursos nem a conta. (B) A política de bucket não cobre os cofres de backup. (D) O cofre na mesma conta de produção cai junto com ela.

---

### Questão 22
Um RDS PostgreSQL sofreu uma corrupção de dados hoje as 14h20. O backup automático tem janela de retenção de 14 dias e a última transação boa foi registrada as 14h05. A equipe quer restaurar o ponto mais recente sem incluir a corrupção. Qual ponto de restauração escolher?

A) O snapshot automático mais recente gerado durante a janela de backup da madrugada
B) Um ponto imediatamente anterior as 14h20, dentro dos 14 dias cobertos pelo PITR
C) O início da janela de backup automática de hoje, as 3h da madrugada
D) O snapshot manual mais antigo disponível, por ser o mais consistente dos pontos

**Resposta: B**
**Explicação:** A alternativa correta é (B). O PITR do RDS permite restaurar para qualquer segundo dentro dos 14 dias de retenção, então o ponto logo antes das 14h20 recupera tudo sem a corrupção. (A) e (D) restauram o estado do snapshot, que não corresponde a um horário arbitrário. (C) O início da janela de hoje descartaria as transações boas entre a madrugada e as 14h05.

---

### Questão 23
Um volume EBS gp3 de 2 TB em produção inicia um snapshot. O time de operações quer saber se pode continuar gravando e lendo no volume enquanto o snapshot está em andamento e qual o impacto esperado. Qual afirmação descreve o comportamento?

A) O volume fica somente leitura até o snapshot terminar e volta a aceitar escrita depois
B) O volume é desanexado automaticamente e só pode ser reanexado após o término do snapshot
C) A gravação continua, mas o snapshot retrata o estado final do volume no momento em que termina
D) O volume segue disponível, o snapshot é incremental e captura o estado no início da operação

**Resposta: D**
**Explicação:** A alternativa correta é (D). O volume permanece disponível durante o snapshot, que é incremental e registra o estado no início da operação, enviando depois apenas os blocos alterados. (A) O EBS não bloqueia a escrita durante o snapshot. (B) O volume não é desanexado pela operação. (C) O snapshot não representa o estado final: ele fixa o início para manter a consistência.

---

### Questão 24
Um banco RDS MySQL de 1,5 TB precisa ser restaurado para uma instância nova. A empresa pergunta quanto tempo levará e se a instância original será sobrescrita. Qual resposta é correta?

A) A restauração cria uma instância nova e o tempo depende do tamanho dos dados, sem sobrescrever a original
B) A restauração sobrescreve a instância original no lugar e leva poucos minutos por ser incremental
C) A restauração substitui a instância original e o tempo é o mesmo do último snapshot automático
D) A restauração cria uma instância nova em poucos segundos, pois o snapshot é montado por referência

**Resposta: A**
**Explicação:** A alternativa correta é (A). A restauração do RDS cria sempre uma instância nova a partir do snapshot, e o tempo cresce com o volume de dados, podendo levar horas em 1,5 TB. (B) e (C) descrevem sobrescrita no lugar, que o RDS não faz. (D) O snapshot não é montado por referência em segundos; ele é materializado no novo armazenamento.

---

### Questão 25
Uma tabela DynamoDB sofreu um PutItem incorreto que sobrescreveu 8.000 itens as 10h. O time precisa voltar a tabela ao estado de 9h55 de hoje, mantendo a tabela original intacta para comparação. Qual recurso atende?

A) Restaurar um backup on-demand da tabela, que captura o estado mais recente conhecido dela
B) Habilitar o DynamoDB Streams e reprocessar os eventos para desfazer as gravações incorretas
C) Usar o point-in-time recovery, que restaura para uma tabela nova em até 35 dias atrás
D) Desabilitar o auto scaling da tabela e recriar os itens com um script de correção em lote

**Resposta: C**
**Explicação:** A alternativa correta é (C). O PITR do DynamoDB restaura a tabela para uma tabela nova em qualquer ponto dos últimos 35 dias, preservando a original para comparação. (A) O backup on-demand só devolve o estado do momento do backup. (B) streams registram mudanças, mas não revertem a tabela sozinhos. (D) recriar itens por script não garante recuperar o estado exato.

---

### Questão 26
Uma tabela DynamoDB Global Tables tem réplicas em us-east-1 e eu-west-1, e as duas regiões aceitam escrita. Dois usuários gravam o mesmo item em regiões diferentes no mesmo segundo. Qual o comportamento de consistência e resolução de conflito?

A) A replicação preserva a ordem exata das escritas e aplica a primeira gravação recebida
B) O item de escrita é bloqueado até as duas regiões concordarem, garantindo consistência forte
C) A região primária decide o vencedor e as demais réplicas apenas encaminham as escritas
D) A resolução usa last writer wins e a convergência é eventual, sem ordem global garantida

**Resposta: D**
**Explicação:** A alternativa correta é (D). Global Tables e multi-master e replicação assíncrona: não há ordem global, e o conflito é resolvido por last writer wins com convergência eventual. (A) não existe ordenação global das escritas entre regiões. (B) não há consistência forte entre réplicas. (C) não há uma região primária que decide o vencedor, pois todas aceitam escrita.

---

### Questão 27
Uma tabela DynamoDB provisionada tem tráfego imprevisível e sofre throttling quando uma AZ fica indisponível e as partições migram. O negócio não tolera erro de leitura e o custo deve ser proporcional ao uso. Qual modo de capacidade adotar?

A) Manter o modo provisionado e aumentar a RCU e a WCU em 100% de folga permanente
B) Mudar para o modo on-demand, que ajusta a capacidade automaticamente ao tráfego real
C) Manter o modo provisionado e reduzir a tabela para uma única partição de escrita
D) Habilitar o modo provisionado com auto scaling reagindo a métrica a cada 5 minutos

**Resposta: B**
**Explicação:** A alternativa correta é (B). O modo on-demand ajusta a capacidade por requisição e reage na hora a picos e a perda de uma AZ, sem provisionar folga permanente. (A) dobrar a capacidade provisionada cobra ocioso e ainda pode faltar. (C) Uma partição única limita o throughput. (D) O auto scaling do modo provisionado reage com atraso, o que causa throttling em eventos súbitos.

---

### Questão 28
Uma aplicação usa cache-aside com Redis na frente do banco de preços. Quando um preço muda no banco, o dashboard continua mostrando o valor antigo por horas, mesmo com o dado novo gravado. Qual é a causa é a correção?

A) O Redis está no modo cluster e por isso ignora as gravações feitas no banco relacional
B) O dashboard usa a réplica de leitura do Redis, que recebe a atualização com atraso fixo
C) A aplicação não inválida nem atualiza a chave do cache na gravação, então só corrige após o TTL
D) O TTL da chave está configurado como 0, o que faz o Redis reter o valor inicial para toda leitura

**Resposta: C**
**Explicação:** A alternativa correta é (C). No cache-aside a aplicação é responsável por invalidar ou atualizar a chave populada; sem isso, a leitura devolve o valor antigo até o TTL expirar. (A) O modo cluster não impede a atualização do banco. (B) réplica de cache tem atraso de milissegundos, não de horas. (D) TTL de 0 normalmente significa sem expiração, o que agrava o dado velho, não o explica.

---

### Questão 29
O catálogo de produtos de um e-commerce tem 200 mudanças por hora e milhões de leituras. O time quer reduzir a carga no banco sem servir preço desatualizado por mais de 1 minuto. Qual estratégia atende?

A) Cache com TTL de 60 segundos e invalidação explícita da chave na gravação do produto
B) Cache sem TTL, aquecido uma vez por dia, com o banco como fonte da verdade nas leituras
C) Replicar o banco em três regiões e direcionar as leituras para a réplica mais próxima do usuário
D) Aumentar a memória do banco relacional e remover o cache para evitar inconsistência

**Resposta: A**
**Explicação:** A alternativa correta é (A). TTL curto limita a janela de dado velho e a invalidação explícita na gravação torna a mudança visível na hora, reduzindo a carga do banco. (B) cache diário serve informação desatualizada a maior parte do dia. (C) réplica de banco não é cache e não evita leituras repetidas. (D) tirar o cache joga toda a carga no banco e não atende ao requisito de frescor.

---

### Questão 30
Dentro de uma região, uma AZ fica indisponível. A arquitetura usa RDS Multi-AZ, um ALB com destino em duas AZs e um endpoint S3. O time quer saber o que a AWS promove automaticamente é o que exige ação. Qual descrição é correta?

A) O S3 perde a disponibilidade dos objetos armazenados na AZ afetada até ela voltar a operar
B) O RDS Multi-AZ promove a standby em outra AZ e o S3 segue disponível por ser replicado entre AZs
C) O ALB para de atender na região inteira porque depende de todas as AZs configuradas no balanceador
D) O RDS Multi-AZ perde os dados da AZ falhada e exige restore a partir do último snapshot automático

**Resposta: B**
**Explicação:** A alternativa correta é (B). O S3 distribui cada objeto por várias AZs por padrão e o RDS Multi-AZ promove a standby automaticamente, então a perda de uma AZ não interrompe esses serviços. (A) A durabilidade do S3 não depende de uma única AZ. (C) O ALB continua atendendo pelas AZs saudáveis. (D) A standby recebe as transações de forma síncrona, sem perda de dados.

---

### Questão 31
Uma aplicação lê um relatório de uma réplica de leitura do RDS MySQL logo após gravar um pedido no primário. O pedido novo não aparece no relatório por alguns segundos. O negócio quer que a leitura do pedido recém-criado seja imediata. Qual ajuste resolve sem trocar o motor?

A) Promover a réplica de leitura a primária para que ela pare de receber a replicação assíncrona
B) Aumentar a retenção do backup automático para 35 dias e restaurar os dados nas leituras
C) Habilitar o Multi-AZ na réplica de leitura para reduzir o atraso da replicação até o primário
D) Ler do primário os dados que acabaram de ser gravados e da réplica para as consultas antigas

**Resposta: D**
**Explicação:** A alternativa correta é (D). A réplica de leitura replica de forma assíncrona, o que gera atraso; ler do primário o dado recém-gravado garante read-after-write sem abrir mão das consultas antigas na réplica. (A) promover a réplica não resolve o lag de forma sustentável. (B) retenção de backup não influi na replicação. (C) Multi-AZ na réplica não reduz o atraso da replicação para a leitura.

---

### Questão 32
Um pipeline envia arquivos de 8 GB para o S3 por upload multipart. Alguns uploads falham no meio e nunca são concluídos. O time nota um crescimento inesperado no custo de armazenamento mesmo com poucos objetos no bucket. Qual a causa é a correção?

A) Os objetos concluídos ficam em classes caras por padrão e precisam de regra de ciclo de vida
B) O versionamento guarda cada parte como versão e infla o bucket; desabilitar o versionamento resolve
C) As partes dos uploads incompletos continuam armazenadas e cobradas; configurar a regra de abortar multipart
D) O S3 cobra por requisição de multipart e o volume de chamadas é o que encarece o bucket

**Resposta: C**
**Explicação:** A alternativa correta é (C). Os uploads multipart incompletos mantêm as partes armazenadas e cobradas até serem abortados, por isso o custo sobe sem os objetos aparecerem. (A) A classe de armazenamento não explica o crescimento por uploads falhos. (B) partes de uploads incompletos não são versões. (D) A cobrança de requisição existe, mas o volume de partes é a causa principal do custo parado.

---

### Questão 33
Uma empresa faz backup de 90 bancos todas as noites há dois anos e audita o sucesso do job diariamente, mas nunca restaurou nenhum deles. Um teste real de restore demorou 9 horas, contra o RTO declarado de 2 horas. Qual é a lição e a ação correta?

A) Backup sem teste de restore não valida o RTO; incluir ensaios periódicos de restauração no processo
B) O RTO declarado estava errado; basta atualizar o documento para 9 horas e manter o processo atual
C) O problema é a janela de backup; mover os jobs para o horário de menor uso resolve o RTO
D) A auditoria do job é suficiente, pois o sucesso diário comprova que a restauração vai funcionar

**Resposta: A**
**Explicação:** A alternativa correta é (A). Um job bem-sucedido comprova que o backup gravou, não que a restauração atende ao RTO; só o ensaio real mede o tempo e valida o plano. (B) ajustar o documento esconde o risco sem melhorar a recuperação. (C) mudar a janela não altera o tempo de restore. (D) A auditoria diária do job não substitui o teste de restauração.

---

### Questão 34
Uma empresa guarda snapshots diários de todos os volumes EBS por 7 anos sem exclusão, e o custo de armazenamento já é o segundo maior da conta. A área de negócio só exige recuperar os últimos 30 dias; versões antigas precisam existir por 7 anos por exigência legal, mas raramente são lidas. O que fazer?

A) Excluir todos os snapshots com mais de 30 dias, pois a exigência legal não se aplica a EBS
B) Mover as cópias antigas para o storage frio com o ciclo de vida do AWS Backup e manter 30 dias quentes
C) Converter todos os snapshots para AMI e apagar os snapshots originais para reduzir o custo
D) Desabilitar o backup diário e manter apenas um snapshot mensal, sem mudar a retenção

**Resposta: B**
**Explicação:** A alternativa correta é (B). Manter 30 dias em armazenamento quente para as recuperações comuns e mover o restante para o storage frio do AWS Backup preserva a exigência legal e corta o custo. (A) excluir viola a exigência de 7 anos. (C) A AMI referência os snapshots, sem economia. (D) reduzir a frequência aumenta o RPO e não ataca o custo das cópias antigas.

---

### Questão 35
Um bucket S3 de mídia em sa-east-1 precisa manter uma cópia em us-east-1 com RPO abaixo de 15 minutos e RTO abaixo de 5 minutos, comprovados por SLA, para atender a um contrato. Qual recurso atende aos dois números?

A) O Same-Region Replication com regras de ciclo de vida para outra classe de armazenamento
B) O AWS Backup com cópia entre regiões e restauração sob demanda disparada pelo plantão
C) O versionamento com MFA Delete e uma política de bucket que replica os acessos entre contas
D) A Cross-Region Replication com Replication Time Control, que garante os prazos por SLA

**Resposta: D**
**Explicação:** A alternativa correta é (D). A Cross-Region Replication com Replication Time Control entrega 99,99% dos objetos replicados em até 15 minutos, com SLA e métricas que comprovam os números. (A) A replicação na mesma região não leva a cópia para us-east-1. (B) O AWS Backup não cumpre o RTO de 5 minutos com cópia sob demanda. (C) versionamento e política de bucket não replicam objetos entre regiões.

---

### Questão 36
Um processo automatizado apagou 5.000 objetos de um bucket sem versionamento habilitado, e o time só percebeu 6 horas depois. A empresa quer poder recuperar objetos apagados acidentalmente nos próximos 30 dias sem mudar a forma como a aplicação acessa o bucket. Qual recurso atende?

A) Ativar o versionamento retroativo, que recupera automaticamente as versões já apagadas do bucket
B) Habilitar o Object Lock em modo de governança e recriar os objetos apagados pelo log do CloudTrail
C) Configurar a replicação entre regiões e reimportar os objetos a partir do bucket de destino
D) Ativar o S3 Recycle Bin com uma regra de retenção de 30 dias para os objetos apagados do bucket

**Resposta: D**
**Explicação:** A alternativa correta é (D). O S3 Recycle Bin guarda objetos apagados por uma regra de retenção e permite recuperá-los, sem que a aplicação mude a forma de acesso ao bucket. (A) O versionamento não é retroativo e não recupera o que foi apagado antes de ser habilitado. (B) O Object Lock protege versões, mas exige versionamento prévio. (C) A replicação depende de versionamento e não devolve exclusões antigas.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**

## DOMÍNIO 3: Design High-Performing Architectures (24%)

### Questão 37
Uma tabela DynamoDB usa tenantId como chave de partição. Um parceiro responde por 92% das escritas, com 40.000 WCU em média e picos de 120.000 WCU a cada 15 minutos, enquanto os outros 1.400 tenants somam 6.000 WCU. A tabela está provisionada em 60.000 WCU e a aplicação recebe AdaptiveCapacityExceededException todas as noites. Qual modelo resolve sem alterar as consultas de leitura já gravadas?

A) Elevar a capacidade de escrita provisionada para 200.000 WCU, o que aumenta o número de partições da tabela
B) Criar um índice global com chave de partição igual ao nome do contato comercial do parceiro
C) Recriar a tabela com chave de partição por pedido, invertendo o modelo e migrando as leituras
D) Trocar a chave de partição para tenantId com um sufixo de 0 a 15 calculado pela aplicação

**Resposta: D**
**Explicação:** (D) acerta: o teto de uma chave de partição fica perto de 3x a média por partição, e a média não muda ao subir a capacidade total, então só o sufixo de 0 a 15 espalha as escritas do parceiro. (A) cria mais partições, mas mantém a mesma média por partição. (B) O índice global recebe as escritas da tabela e cada item ainda cairia numa única partição dele. (C) inverter a chave exigiria migrar 60 milhões de itens e reescrever as leituras.

---

### Questão 38
A tabela de pedidos tem 40 milhões de itens e duas chaves: clienteId na partição e dataPedido na ordenação. A operação agora precisa listar todos os pedidos com status ENVIADO, de qualquer cliente, em ordem cronológica, e a empresa proíbe operação de varredura na tabela. Qual índice resolve a demanda sem tocar nos 40 milhões de itens?

A) Criar um índice local com chave de ordenação igual ao número do pedido, mantendo a chave de partição clienteId
B) Criar um índice global com chave de partição igual ao status e chave de ordenação igual a dataPedido
C) Criar um índice global com a mesma chave de partição clienteId e ordenação pelo status do pedido
D) Recriar a tabela trocando a chave de partição para status e mantendo a dataPedido como ordenação

**Resposta: B**
**Explicação:** (B) acerta: o índice global traz chave de partição própria, então o status passa a distribuir os itens e a data permite ordenar sem varrer a tabela. (A) O índice local nasce da mesma chave de partição e só resolve a consulta dentro de um cliente. (C) com a mesma chave de partição, a consulta cross-cliente continua tendo que percorrer todas as partições. (D) recriar a tabela quebra a consulta por cliente, que é a mais usada do painel.

---

### Questão 39
Um aplicativo de mensagens lê a mesma tabela em três canais: app móvel, web e um gateway de IoT. Setenta por cento do mês o tráfego fica abaixo de 500 leituras por segundo e, nas campanhas de liquidação, sobe para 20.000, um pico de 40x que ninguém consegue prever. A empresa não tem como projetar o patamar. Qual modelo de capacidade entrega o pico sem pagar pelo pior caso o dia inteiro?

A) Converter a tabela para on-demand e deixar o DynamoDB entregar a capacidade que a demanda exigir
B) Provisionar 20.000 RCU como patamar mínimo e deixar o auto scaling reagir as campanhas
C) Reduzir a taxa de requisição com cache de resposta no API Gateway e manter a capacidade atual
D) Distribuir as leituras em 3 índices globais, um por canal, para dividir a carga entre as partições

**Resposta: A**
**Explicação:** (A) acerta: o tráfego não tem linha de base, com 70% do mês abaixo de 500 leituras por segundo e picos de 40x, e no on-demand a empresa paga só pelo que consome. (B) O patamar mínimo é cobrado todos os dias e o auto scaling reage devagar a um pico de 40x. (C) O cache do API Gateway só cobre o tráfego que passa por ele, e a origem são três canais distintos. (D) cada índice global duplica a escrita e não divide as leituras da tabela base.

---

### Questão 40
Um painel de mercado dispara 480.000 leituras por segundo em rajada, sempre sobre as mesmas 300 chaves de ativo, e o requisito é responder em menos de 1 milissegundo. A tabela está provisionada em 240.000 RCU e elevar isso para 1,2 milhão passaria de USD 110 mil por mês. Os pods do painel rodam em subnets privadas. Qual alteração entrega o requisito?

A) Elevar a capacidade de leitura provisionada da tabela para 1,2 milhão de RCU, cobrindo o pico do painel
B) Criar um índice global com a chave de acesso e migrar as leituras repetidas do painel para ele
C) Implantar um cluster DAX de 3 nós nas subnets da aplicação e apontar o SDK para o endpoint
D) Migrar as leituras do painel para leitura eventualmente consistente em todas as consultas

**Resposta: C**
**Explicação:** (C) acerta: o DAX mantém em memória as 300 chaves mais lidas e responde em microssegundos, aliviando os 480.000 RCU de leitura da tabela sem capacidade provisionada. (A) pagar 1,2 milhão de RCU o mês inteiro para 300 chaves e desperdício. (B) O índice global guarda outra chave, não o mesmo item lido 480 mil vezes por segundo. (D) A leitura eventualmente consistente corta o preço pela metade, mas não entrega o sub-milissegundo pedido.

---

### Questão 41
Uma tabela de carrinho guarda 60 milhões de itens e a aplicação apaga 9 milhões por dia com um job próprio em lotes de 25, o que consome 15% da capacidade de escrita reservada e gera throttling as 20h. A empresa quer que a expiração aconteça dentro do próprio banco, sem mexer no código, e aceita que o item desapareça em até 48 horas. Qual configuração entrega?

A) Habilitar o DynamoDB Streams na tabela e consumir as exclusões em uma função Lambda
B) Ativar o TTL na tabela apontando para o atributo de expiração em epoch, sem alterar a aplicação
C) Migrar os itens expirados para o S3 com um job agendado e esvaziar a tabela no fim do dia
D) Aumentar a capacidade de escrita provisionada para que o job de delete acompanhe o volume criado

**Resposta: B**
**Explicação:** (B) acerta: o TTL apaga em background os itens cujo atributo de expiração em epoch já venceu, sem passar pela API e sem alterar a aplicação. (A) O stream entrega alterações, não exclusões, e a Lambda só refaz o trabalho que o TTL resolve sozinho. (C) mover para o S3 cria uma segunda cópia do dado e ainda depende de job agendado. (D) mais capacidade acelera o delete, mas não tira a rotina nem o custo dela do código.

---

### Questão 42
Uma frota de 45.000 veículos conectados publica telemetria de 2 KB por evento e chega a 24.000 eventos por segundo no pico das 17h. O processing de cada veículo precisa manter a ordem dos eventos, e hoje são 12 consumidores em paralelo. Qual configuração do stream e do consumo atende aos dois requisitos?

A) Criar 48 shards, usar o deviceId como chave de partição e distribuir os 12 consumidores por shard
B) Criar 24 shards, usar o deviceId como chave de partição e manter 12 consumidores em paralelo
C) Criar 8 shards, usar o timestamp do evento como chave de partição e processar com 12 consumidores
D) Gravar tudo em um único shard, garantindo ordem global, e aumentar o paralelismo do consumidor

**Resposta: A**
**Explicação:** (A) acerta: 24.000 registros por segundo de 2 KB somam 48 MB por segundo, e cada shard entrega 1 MB por segundo, então 48 shards são o mínimo, e o deviceId mantém a ordem por veículo. (B) 24 shards passam no limite de registros, mas estouram o de bytes e geram throttling. (C) O timestamp espalha a carga e quebra a ordem por veículo. (D) Um shard entrega 1.000 registros por segundo, muito abaixo do pico.

---

### Questão 43
Um stream de telemetria com 4 shards opera estável em 3.600 registros por segundo e recebeu uma nova frota que elevou o volume para 9.000 registros por segundo, todos os dias. Os produtores não podem mudar de código e o consumidor não pode reprocessar evento já tratado. Qual operação resolve?

A) Elevar a retenção do stream de 24 horas para 7 dias, o que aumenta a capacidade de processamento
B) Gravar o tráfego em um Firehose e deixar o Kinesis apenas para os eventos que exigem ordem
C) Trocar o stream por uma fila FIFO, que distribui a carga por grupo e não exige shard
D) Chamar UpdateShardCount para dobrar os shards e deixar os consumidores drenar os antigos

**Resposta: D**
**Explicação:** (D) acerta: UpdateShardCount dobra os shards e o KCL só avança para os filhos depois de drenar os antigos, então 9.000 registros por segundo entram sem perder nem reprocessar evento. (A) estender a retenção guarda mais histórico, mas não cria capacidade de leitura. (B) O Firehose entrega em lote e não serve de origem para consumidor que exige ordem. (C) A fila FIFO mudaria o contrato dos produtores, que o enunciado proíbe tocar.

---

### Questão 44
Os 40 serviços de uma plataforma gravam 12 milhões de registros por dia de log de aplicação, com pico de 4.000 registros por segundo, e hoje cada serviço monta o próprio lote e grava no S3 com multipart. A auditoria exige entrega em até 5 minutos e um arquivo consultável por 365 dias, em formato de coluna. Qual serviço centraliza isso?

A) Enviar os eventos para o Kinesis Data Streams e gravá-los no S3 com uma função Lambda a cada hora
B) Usar o Kinesis Data Firehose com destino S3, conversão para Parquet e prefixo horário nas chaves
C) Escrever direto no S3 pela aplicação, com multipart upload e criptografia SSE-KMS a cada lote
D) Gravar os eventos no OpenSearch Service e reindexar para o S3 ao fim de cada dia

**Resposta: B**
**Explicação:** (B) acerta: o Firehose agrupa os eventos, converte para Parquet e grava com prefixo horário, atendendo a entrega em 5 minutos e o arquivo de 365 dias. (A) O Stream exigiria converter e particionar dentro do código, e a Lambda não acompanha a janela de 5 minutos. (C) A aplicação passaria a controlar retry, multipart e criptografia de cada lote. (D) O OpenSearch é para busca, e a reindexação diária não garante o prazo de entrega.

---

### Questão 45
Uma empresa tem 3.000 datasets no S3 em Parquet e CSV, usados por 50 times: marketing consulta com Athena, BI usa Redshift Spectrum e ML roda EMR. Hoje cada time registra o mesmo dataset por conta própria, os schemas divergem e a auditoria acusa 12 colunas faltando por mês. Qual camada centraliza os metadados e descobre as partições novas?

A) Habilitar o Lake Formation e delegar o acesso aos dados por linha e por coluna usando tags
B) Registrar um dataset por squad no catálogo do Athena, com nomes de partição padronizados pelo time de dados
C) Centralizar os 3.000 datasets no Glue Data Catalog, com crawler incremental e filtros de pasta
D) Migrar o histórico para tabelas nativas do Redshift e manter o Spectrum apenas para o ano corrente

**Resposta: C**
**Explicação:** (C) acerta: o Glue Data Catalog é o catálogo único lido por Athena, Redshift Spectrum, EMR e Lake Formation, e o crawler cria as tabelas e as partições novas sozinho. (A) O Lake Formation cuida de permissão, não de metadado. (B) registrar por squad mantém as três cópias do mesmo dataset e a divergência de schema. (D) migrar para o Redshift troca a duplicidade por rotinas de carga diária.

---

### Questão 46
A área de marketing tem 60 analistas que fazem consultas ad hoc sobre 4 TB de arquivos Parquet no S3, sem padrão de uso: um dia são 3 pessoas, no outro 40. Ninguém do time sabe dimensionar cluster, e a diretoria quer que o custo acompanhe o uso. Qual serviço atende?

A) Consultar os 4 TB no S3 com Athena, particionando por data e em coluna para reduzir os bytes varridos
B) Provisionar um cluster Redshift Serverless e materializar toda noite as tabelas de maior consulta
C) Subir um cluster EMR efêmero com Spark só para formatar o Parquet e consultar com Athena depois
D) Criar um Glue job diário que replica os arquivos do S3 para uma área de trabalho do Redshift

**Resposta: A**
**Explicação:** (A) acerta: o Athena é serverless, cobra por TB varrido e não exige dimensionar cluster para 60 analistas de uso irregular. (B) O Redshift Serverless cobra por hora e ainda exige materialização noturna, que o time não tem condição de manter. (C) subir um cluster EMR só para formatar os dados reintroduz o cluster que o requisito queria eliminar. (D) A réplica diária cria custo fixo e latência de um dia nos dados.

---

### Questão 47
Uma ferramenta de BI tem 220 usuários simultâneos e 18 painéis que rodam de hora em hora sobre 340 TB, com execuções de 4 a 40 segundos. O contrato de negócio exige resposta abaixo de 5 segundos, e o financeiro quer custo horário previsível, sem surpresa de fatura por varredura. Qual opção atende?

A) Manter tudo no Athena, pagando por TB varrido, porque o custo acompanha o uso dos 220 usuários
B) Usar o Redshift Spectrum, que lê o Parquet direto do S3 sem mover os dados para o cluster
C) Distribuir os 18 painéis em Athena com materializações em tabelas, e as análises ad hoc no S3
D) Provisionar o Redshift com RA3 e Managed Storage, executando painéis e análises ad hoc nele

**Resposta: D**
**Explicação:** (D) acerta: 18 painéis repetidos de hora em hora, 220 usuários simultâneos e latência abaixo de 5 segundos pedem warehouse, e o RA3 separa armazenamento gerenciado de compute com custo horário previsível. (A) no Athena cada execução paga de novo pelos bytes varridos. (B) O Spectrum lê o S3 a cada consulta, sem materializar, e não segura os 5 segundos. (C) dividir entre Athena e S3 mantém o preço por varredura nos painéis.

---

### Questão 48
A área de dados de um varejo tem 400 jobs Spark em Scala que rodam em um cluster Hadoop local com YARN, usam 3 JARs próprios e consomem 90 nós com 2 TB de RAM entre 1h e 6h por noite. A migração não pode reescrever os jobs. Qual serviço executa esse workload com o menor esforço de adaptação?

A) Migrar os 400 jobs para consultas SQL do Athena, executando a lógica existente como UDF em Python
B) Executar os jobs no EMR, com YARN, JARs próprios, nos em Spot e encerramento automático do cluster
C) Portar os jobs para o Glue, que roda Spark sem cluster e dispensa a gestão de nós e de versão do Spark
D) Rodar os jobs como funções Lambda empacotadas, uma por job, com o timeout máximo de 15 minutos

**Resposta: B**
**Explicação:** (B) acerta: o EMR entrega cluster efêmero com YARN, JARs próprios, Spot por grupo e encerramento automático, que é o que os 400 jobs Spark já esperam. (A) O Athena e SQL sob demanda e não executa Spark nem os UDFs existentes. (C) O Glue roda Spark sem cluster, mas não dá o mesmo controle de recursos e bibliotecas e obrigaria a reescrever os jobs. (D) O Lambda para nos 15 minutos e não comporta os joins de 2 TB do fechamento.

---

### Questão 49
Uma fintech quer migrar 40 microsserviços de EC2 para ECS, mantendo 3 AZs e expondo apenas a API externa por HTTPS. não pode haver IP fixo nem porta aberta por instância, e cada serviço precisa descobrir o outro por nome. Qual combinação de ECS atende?

A) Task com o modo de rede bridge, ECS Service com 6 tarefas e target group do tipo instance no ALB
B) Task com o modo de rede host, ECS Service com 6 tarefas e target group do tipo ip no ALB
C) ECS Service no Fargate com o modo awsvpc, target group do tipo ip e Service Connect para descoberta
D) Cluster com nos EC2 gerenciados fora do Auto Scaling, task com awsvpc e target group do tipo alb

**Resposta: C**
**Explicação:** (C) acerta: o Fargate com awsvpc dá uma ENI por tarefa, o ALB registra o contêiner pelo alvo do tipo ip e o Service Connect resolve o nome interno sem IP fixo. (A) no modo bridge o tráfego passa pela instância, e o alvo do tipo instance não acompanha o contêiner que sobe e desce. (B) O modo host compartilha a porta da instância e limita a um contêiner por porta. (D) alvo do tipo alb e para destinos aninhados, não para ECS.

---

### Questão 50
O núcleo de pagamento processa hoje 700 mensagens por segundo em uma fila FIFO e precisa atender um novo parceiro com pico de 12.000 mensagens por segundo, sem exigência de ordem entre mensagens e com processamento em até 60 segundos. A cota de transações da conta está no padrão. Qual mudança entrega o pico?

A) Migrar para uma fila standard e tratar as duplicatas com chave de idempotência no consumidor
B) Manter a FIFO e criar 5 filas em paralelo, replicando a mesma mensagem nas cinco
C) Manter a FIFO e enviar as mensagens em lotes de 10 por chamada, sem alterar a cota atual
D) Gravar as mensagens em um bucket S3 e processar o lote a cada 15 minutos com EMR

**Resposta: A**
**Explicação:** (A) acerta: a FIFO entrega 300 transações por segundo por fila na cota padrão, e a standard não impõe ordem nem esse limite, então 12.000 mensagens por segundo só pedem consumidor idempotente. (B) replicar em 5 filas embaralha a ordem original e multiplica a despesa. (C) lotes de 10 só passam de 300 por segundo com aumento de cota aprovado, cujo teto e 3.000. (D) processar a cada 15 minutos quebra o requisito de 60 segundos.

---

### Questão 51
Um cluster EKS roda 200 pods em subnets privadas, e a política da empresa proíbe credencial de longa duração em manifesto ou variável de ambiente. Cada workload lê um bucket S3 próprio e nenhum pode acessar o bucket do outro. Qual arquitetura entrega a identidade correta a cada pod?

A) Um único IAM role com PowerUserAccess no S3, anotado em todos os pods do cluster
B) Access keys de um usuário do console injetadas como Secret do Kubernetes em cada namespace
C) A role do node group, com permissão restrita aos prefixos de bucket, acessada por todos os pods
D) Uma role por workload, entregue por IRSA com o provider OIDC e um ServiceAccount anotado

**Resposta: D**
**Explicação:** (D) acerta: o IRSA entrega credencial temporária por workload via OIDC, atendendo a menor privilégio e a proibição de chave de longa duração no cluster. (A) Uma role única com PowerUser no S3 é o oposto do princípio do menor privilégio. (B) access key em Secret viola a política da empresa e ainda vaza em caso de log. (C) A role do node vale para todo pod que roda no nó e não separa workload.

---

### Questão 52
Uma API pública de cotação, em API Gateway REST com Lambda por trás, responde 1.800 requisições por segundo e tem p99 de 6 segundos; 40% das chamadas recebem 502 porque a função estoura a concorrência. Setenta por cento dos clientes pedem o mesmo ticker, que muda no máximo a cada 60 segundos. Qual mudança corta a carga no backend?

A) Elevar o limite de throttling do stage de 2.000 para 8.000 requisições por segundo
B) Habilitar o cache de resposta do stage, com TTL de 60 segundos, nas rotas de cotação
C) Elevar o timeout de integração para o máximo permitido e desativar os retries da tabela
D) Aumentar o payload máximo da API de 10 MB para 6 MB e ativar a compressão da resposta

**Resposta: B**
**Explicação:** (B) acerta: 70% das chamadas pedindo o mesmo ticker, que muda no máximo a cada 60 segundos, fazem do cache do stage a via de cortar chamadas ao backend e derrubar o p99 de 6 segundos. (A) subir o throttling não resolve 502 por concorrência da função, só empurra mais trabalho para ela. (C) O timeout de integração não altera a latência nem o limite de concorrência. (D) payload maior não ajuda um GET pequeno, e a compressão não poupa a invocação.

---

## DOMÍNIO 4: Design Cost-Optimized Architectures (20%)

### Questão 53
Uma empresa com 4.000 instâncias EC2, 900 volumes EBS e 3 meses de métricas quer saber, antes de assinar qualquer compromisso, quais recursos estão superdimensionados, quais migrariam para processadores Arm sem mexer no código e quais volumes estão sem uso. Qual leitura do Compute Optimizer está correta?

A) Dimensionamento de instância e família, migração para processadores Graviton, geração mais recente de CPU e recurso ocioso, a partir das métricas do CloudWatch
B) Evolução do gasto por conta e por centro de custo, a partir do Cost Explorer e do Cost and Usage Report
C) Distribuição geográfica das cargas, a partir do histórico de latência de cada região e de cada usuário
D) Plano de compromisso por região, a partir do histórico de 12 meses de Reserved Instances da conta

**Resposta: A**
**Explicação:** (A) acerta: o Compute Optimizer usa as métricas do CloudWatch e devolve quatro tipos de recomendação - dimensionamento, migração para Graviton, geração mais nova de CPU e recurso ocioso - com a economia estimada. (B) evolução de gasto por conta e centro de custo e resposta do Cost Explorer e do CUR. (C) distribuição geográfica depende de latência e não entra na ferramenta. (D) plano de compromisso e saída do time de finanças, não do otimizador.

---

### Questão 54
O financeiro pediu duas respostas sobre a conta que subiu 40% em agosto: onde o dinheiro foi gasto e quais recursos estão pagando sem uso hoje. A organização tem 38 contas e nenhum time quer contratar ferramenta extra. Qual combinação responde as duas perguntas?

A) Usar apenas o Trusted Advisor, que mostra a evolução diária do gasto e a quebra por serviço
B) Usar apenas o Cost Explorer, que lista os volumes EBS sem anexo e os IPs elásticos ociosos
C) Usar o Cost Explorer para decompor o gasto e o Trusted Advisor para os recursos ociosos e subutilizados
D) Usar o AWS Budgets, que identifica recursos subutilizados e avisa quando o custo médio do mês sobe

**Resposta: C**
**Explicação:** (C) acerta: o Cost Explorer mostra onde o dinheiro foi gasto, com tendência e filtro por tag, e o Trusted Advisor aponta recurso ocioso ou subutilizado com a economia estimada. (A) O Trusted Advisor não mostra tendência diária nem quebra por serviço. (B) O Cost Explorer mostra o que foi cobrado, não varre o inventário de recurso. (D) Budget e orçamento com alerta por limite, não estimativa de economia.

---

### Questão 55
A conciliação mensal atende 900 recursos em 11 centros de custo e hoje leva 3 dias em planilha, porque o painel mostra apenas o total do mês. O time de finanças precisa ver o gasto diário separado por tag de centro de custo. Qual configuração entrega isso com o menor esforço?

A) Manter a granularidade mensal e refazer o rateio no fechamento, porque o dado diário não altera o total
B) Exportar o relatório de uso em CSV toda semana e somar as semanas na planilha antes de ratear
C) Assinar a granularidade horária, que entrega o mesmo detalhe diário com latência menor
D) Ativar a granularidade diária nas preferências e segmentar por filtro de tag, ciente da cobrança por página de uso

**Resposta: D**
**Explicação:** (D) acerta: só a granularidade diária detalha o dia no Cost Explorer, e o filtro por tag entrega o rateio por centro de custo, com a cobrança por página de uso como contrapartida. (A) refazer no fechamento entrega o mesmo dado mensal e o mesmo trabalho. (B) somar CSV semana a semana arredonda e atrasa a conciliação. (C) granularidade horária só existe no Cost and Usage Report, não no Cost Explorer.

---

### Questão 56
A organização tem 60 contas e um orçamento mensal de USD 180.000. Em quatro delas, os testes de integração disparam máquinas a qualquer hora e consumiram USD 61.000 no mês passado. O financeiro quer ser avisado em 80% do orçamento e ver o ambiente de teste desligado sozinho quando o limite for ultrapassado. Qual serviço faz os dois?

A) Configurar um alarme do CloudWatch sobre a métrica de cobrança, com ação de parada das instâncias
B) Criar um Budget com alerta em 80% e ação de parada das contas de teste, autorizada por uma função do IAM é publicada no SNS
C) Configurar o Cost Explorer com alerta por conta e desligar as instâncias manualmente ao receber o aviso
D) Habilitar a detecção de anomalia de custo por conta, que dispara o desligamento quando o gasto médio sobe

**Resposta: B**
**Explicação:** (B) acerta: Budget compara o gasto com o teto por conta ou por tag, avisa em 80% e executa a parada com uma função do IAM autorizado, publicando o alerta no SNS. (A) O alarme de CloudWatch não conhece o teto consolidado das 60 contas e a métrica de cobrança atrasa até um dia. (C) aviso por e-mail não desliga nada e depende de pessoa. (D) anomalia detecta desvio de gasto, não para recurso por conta.

---

### Questão 57
A empresa ativou a tag de centro de custo no faturamento e, mesmo assim, 22% do gasto de março apareceu como não alocado, porque os desenvolvedores criam recursos sem a tag. A Financeira quer impedir o próximo mês perdido. Qual configuração trata a causa?

A) Definir a tag como obrigatória na tag policy da Organizations e negar a criação sem ela por SCP
B) Exigir a tag em toda requisição com uma condição de chave de tag na policy do IAM Identity Center
C) Configurar o AWS Config para corrigir automaticamente todo recurso criado sem a tag de centro de custo
D) Rodar um job semanal que lista os recursos sem tag e abre chamado para o time responsável

**Resposta: A**
**Explicação:** (A) acerta: a tag policy declara a chave obrigatória na Organizations e o SCP nega a criação de recurso sem ela, barrando o desperdício na origem. (B) A condição de tag em policy só vale nas operações que a suportam e não barra a criação em geral. (C) O Config detecta a não conformidade, mas a correção ainda depende de automação do cliente. (D) O job semanal é reativo: o custo do mês já aconteceu.

---

### Questão 58
A tag de alocação Centro de custo foi ativada no dia 1 de fevereiro, e o fechamento de janeiro precisa da mesma distribuição por centro de custo. O time descobre que a data de vigência da tag pode ser ajustada para trás. Qual leitura do faturamento está correta?

A) Consultar o Cost Explorer com o filtro de tag, que recompõe o histórico anterior a ativação
B) Consultar o Cost and Usage Report de janeiro com Athena, que guarda a tag aplicada na data de origem
C) Tratar janeiro como custo não alocado e começar o rateio no dia seguinte a ativação da tag
D) Reativar a tag com a vigência retroativa, para que o billing reconstrua o mês fechado

**Resposta: C**
**Explicação:** (C) acerta: a informação de tag de alocação só existe no dado de faturamento a partir da ativação, e não há como reconstruir janeiro; o caminho é aceitar o mês anterior como não alocado. (A) O filtro do Cost Explorer devolve vazio para o período anterior. (B) O CUR também só guarda a tag depois da ativação. (D) não existe vigência retroativa para tag de alocação no faturamento.

---

### Questão 59
O CloudWatch mostra 18% de CPU média em 40 instâncias m5.2xlarge nos últimos 30 dias, e o time quer cortar para m5.large. No último fechamento mensal a CPU chegou a 94% por 25 minutos e a pool de conexão do banco esgotou. Qual critério decide o tamanho?

A) Reduzir para m5.large com base na média de 18% e deixar o auto scaling crescer durante o fechamento
B) Basear a decisão no percentil 99 e nas métricas de memória e de rede, preservando folga para o pico de mês a mês
C) Migrar as 40 instâncias para Spot, com checkpoint a cada 10 minutos e retomada na manhã seguinte
D) Assinar um Compute Savings Plan de 1 ano nas 40 instâncias atuais e revisar o tamanho no vencimento

**Resposta: B**
**Explicação:** (B) acerta: o pico de 25 minutos no fechamento estourou a pool de conexão apesar da CPU média baixa, então a decisão tem de olhar percentil 99, memória e rede, e não a média. (A) A instância reduzida trava antes e o auto scaling reage depois do estrago. (C) O fechamento tem prazo e não tolera checkpoint nem retomada. (D) O plano de 1 ano trava as 40 instâncias no tamanho grande e paga o pico o ano inteiro.

---

### Questão 60
A empresa tem um Compute Savings Plan de USD 60.000 por mês e o relatório mostra 92% de cobertura e 71% de utilização, com o compromisso renovando no fim do trimestre. O que esses dois números indicam?

A) Cobertura mede quanto do compromisso foi consumido e utilização mede quanto do uso elegível está coberto
B) Os dois indicadores medem a mesma grandeza, e a diferença vem da granularidade escolhida no relatório
C) Com 92% de cobertura não há desperdício, porque o plano está pagando quase toda a demanda elegível
D) Cobertura e quanto do uso elegível o plano paga e utilização e quanto do plano é usado; 71% indica compromisso acima da demanda

**Resposta: D**
**Explicação:** (D) acerta: cobertura e quanto do uso elegível o plano paga - 92% - e utilização e quanto do compromisso foi usado - 71% -, logo sobram USD 17.400 por mês de compromisso ocioso, sinal de plano maior que a demanda. (A) inverte os dois indicadores. (B) são grandezas distintas e a diferença não vem de granularidade. (C) alta cobertura convive com desperdício: falta uso, não pagamento.

---

### Questão 61
Numa terça-feira a fatura de um dia passou de USD 12.000 para USD 41.000, concentrada no EC2 de uma região, sem mudança registrada pelo time. O financeiro quer o alerta em horas, com o serviço e a região identificados, e quer que ele chegue junto com o aviso de proximidade do orçamento. Qual serviço entrega?

A) Habilitar um alarme do CloudWatch sobre a métrica de cobrança, que dispara assim que o gasto do dia muda
B) Ativar a detecção de anomalia de custo com monitor por serviço e região, notificada por SNS, ligada a um Budget
C) Assinar um plano de suporte Business, que avisa sobre desperdícios e desvios de gasto da conta
D) Rodar o Cost Explorer com granularidade horária e consultar o gráfico toda semana para antecipar a detecção

**Resposta: B**
**Explicação:** (B) acerta: a detecção de anomalia aprende o padrão do gasto e avisa em horas o pico por serviço e região, publicando no SNS e acionando o alerta do Budget, sem depender de alguém olhar gráfico. (A) A métrica de cobrança do CloudWatch chega com até um dia de atraso e não isola o serviço. (C) plano de suporte cobre casos técnicos, não gasto. (D) O Cost Explorer só tem granularidade diária e não notifica.

---

### Questão 62
A área financeira precisa listar os 20 recursos mais caros por tag, com o id do recurso, hora a hora, nos últimos 14 meses, e o Cost Explorer não mostra esse detalhe. O relatório mensal ocupa cerca de 900 GB. Qual arquitetura entrega essa visão sem banco dedicado?

A) Habilitar a granularidade diária no Cost Explorer e filtrar os 20 recursos mais caros por tag no gráfico
B) Baixar a fatura mensal em PDF para o S3 e usar o QuickSight para extrair o detalhamento por recurso
C) Publicar o Cost and Usage Report no S3 com as colunas de tag e de resource id e consultar com Athena por data
D) Abrir um chamado no AWS Support pedindo o detalhamento de custo por recurso dos últimos 14 meses

**Resposta: C**
**Explicação:** (C) acerta: o CUR entrega a linha de uso com resource id e coluna de tag, e o Athena com particionamento por data vira relatório operacional de 14 meses sobre 900 GB mensais. (A) O gráfico do Cost Explorer mostra uso e serviço, não a linha com o recurso. (B) A fatura em PDF não traz detalhamento por recurso. (D) O suporte AWS reporta a infraestrutura AWS, não o uso de recurso do cliente.

---

### Questão 63
Uma empresa de software tem 6.000 clientes e roda a plataforma inteira em uma conta, com ALB, NAT, cluster EKS e RDS compartilhados. O preço do contrato depende do custo por cliente ativo, e 40% do gasto está em recurso compartilhado. Qual método entrega essa métrica de negócio?

A) Marcar os recursos dedicados com CustomerId e aplicar uma chave de custo nos recursos compartilhados, medindo o resultado por cliente
B) Dividir o custo dos recursos compartilhados igualmente entre os 6.000 clientes, já que todos usam a mesma plataforma
C) Migrar cada cliente para uma conta AWS própria, o que isola o custo sem depender de nenhuma regra de rateio
D) Apurar o custo por cliente na fatura consolidada da conta, que já traz a dimensão de cliente no detalhamento

**Resposta: A**
**Explicação:** (A) acerta: com CustomerId nos recursos dedicados e uma chave de custo para a plataforma compartilhada, o time chega ao custo por cliente ativo e consegue precificar os 6.000 contratos. (B) divisão igual distorce, porque 40 clientes concentram 70% das chamadas de API. (C) 6.000 contas não são viáveis e o control plane ainda exigiria rateio. (D) A fatura consolidada não tem dimensão de cliente, só de conta e serviço.

---

### Questão 64
Um ambiente de homologação mantém 15 RDS MySQL db.r6g.xlarge com 200 GB cada, parados nas madrugadas e aos fins de semana, e 6 balanceadores, 4 ALB e 2 NLB, que ficaram sem tráfego após a retirada de um sistema. A infraestrutura esperava custo próximo de zero e a fatura mostra USD 1.900 por mês. Qual leitura do custo está correta?

A) Parar as instâncias RDS encerra a cobrança do serviço, e o custo restante vem só dos snapshots manuais
B) Os balanceadores ociosos continuam gerando cobrança de uso por requisição, que é a maior parte da fatura
C) O custo e inevitável enquanto as 15 instâncias existirem na conta, mesmo paradas, por cobrança de instância declarada
D) O RDS parado ainda cobra armazenamento provisionado, backups e I/O provisionada, e cada balanceador mantém a tarifa por hora

**Resposta: D**
**Explicação:** (D) acerta: parar a instância RDS zera o consumo de instância, mas armazenamento provisionado, backups e I/O provisionada continuam na fatura, e cada balanceador ocioso mantém a tarifa por hora. (A) A parada não encerra a cobrança do serviço inteiro. (B) sem tráfego não há uso de load balancer a cobrar, e o peso da fatura está no armazenamento. (C) instância RDS parada não é cobrada por hora de instância.

---

### Questão 65
A diretoria cortou 18% do orçamento de nuvem do próximo trimestre. Os 24 sistemas de produção tem contrato de RTO e não podem ser desligados, e 100% do gasto atual está coberto por compromissos de 3 anos já assinados e não renegociáveis. Qual caminho entrega a redução?

A) Tratar o compromisso já assinado como piso do gasto e cortar primeiro o que não tem SLA: recurso ocioso, batch em Spot e ambientes de desenvolvimento
B) Reduzir 18% cortando 6 horas de disponibilidade de 6 dos 24 sistemas de produção durante o expediente
C) Assinar Savings Plans adicionais de 1 ano para as instâncias restantes, o que baixa o custo médio por hora
D) Migrar as 24 instâncias de produção para Spot, com checkpoint a cada 5 minutos e retomada automática

**Resposta: A**
**Explicação:** (A) acerta: compromisso de 3 anos e o piso do gasto, então o corte tem de vir das camadas sem SLA, como recurso ocioso, batch tolerante a interrupções em Spot com checkpoint e ambiente descartável. (B) derrubar horário de atendimento fere os contratos de RTO com o cliente. (C) Savings Plan novo aumenta o compromisso e trava a redução. (D) Spot não serve a sistema com RTO de minutos e carga transacional.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**
