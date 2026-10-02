# AWS Certified Solutions Architect - Simulado 05 (SAA-C03)
## Total: 65 Questoes | Tempo Recomendado: 130 minutos

---

## DOMINIO 1: Design Secure Architectures (30%)

### Questao 01
Uma empresa com 6.500 colaboradores usa o Azure AD como provedor de identidade e hoje cria IAM users com chaves de acesso em 40 contas members da organizacao. A meta e permitir login unico no console sem credencial de longa duracao. Qual desenho atende com menos trabalho de operacao?

A) Cadastrar os 6.500 colaboradores como IAM users e trocar a senha de cada um a cada 90 dias
B) Publicar o Azure AD como provedor SAML 2.0 no IAM e federar o acesso ao console por uma trust policy
C) Criar uma role por grupo de usuario com trust de AssumeRole e guardar as chaves no Parameter Store
D) Publicar um API Gateway na frente do console e validar a chamada com o JWT emitido pelo Azure AD

**Resposta: B**
**Explicacao:** A correta e (B). O IAM aceita SAML 2.0 como provedor federado, e a trust policy da role passa a confiar nas assercoes assinadas do IdP: o login entra no console e a credencial continua temporaria. (A) conserva 6.500 identidades e 40 contas para sincronizar, que e o problema original. (C) devolve a tarefa de guardar segredo, o oposto de federar. (D) o console nao e publicado atras de gateway, e um JWT so vale onde existe recurso que o valide.

---

### Questao 02
O pipeline de integracao continua roda em um provedor de CI de terceiros, dentro de uma conta AWS de producao, e hoje recebe uma access key de longa duracao guardada no cofre do provedor. A politica da empresa proibe chave estatica. Como a federacao resolve isso?

A) Cadastrar o provedor de CI como IAM user e rotacionar a access key a cada 30 dias pelo cofre do provedor
B) Publicar o provedor de CI como provedor SAML 2.0 e assinar os jobs com um token de sessao do console
C) Criar uma role com trust de Service e entregar a credencial do pipeline por referencia dinamica
D) Registrar o provedor de CI como provedor OIDC e validar issuer e audience na trust policy

**Resposta: D**
**Explicacao:** A correta e (D). Com OIDC o provedor emite um token assinado para a audience da conta, e a trust policy confere issuer e audience: o pipeline recebe credencial temporaria e nenhuma chave estatica e criada. (A) a chave continua existindo, que e o que a politica proibe. (B) SAML 2.0 serve para federar pessoas ao console, nao um pipeline de CI. (C) trust de Service exige que um servico da AWS assuma a role, o que nao e o provedor externo.

---

### Questao 03
Depois de migrar 40 contas para o IAM Identity Center, sobraram 3.200 IAM users criados por uma plataforma de CRM, um por cliente. Qual e a leitura correta sobre o que o Identity Center substitui?

A) Ele substitui o IAM user e a chave de longa duracao, com roles criadas na conta de destino e credencial temporaria
B) Ele substitui as policies de recurso, permitindo negar acesso a um bucket por atributo do usuario
C) Ele substitui o provedor de identidade, que passa a ser a fonte unica de autenticacao com senha gerenciada
D) Ele substitui as service-linked roles, que passam a ser criadas e gerenciadas pelo console do Identity Center

**Resposta: A**
**Explicacao:** A correta e (A). O Identity Center substitui identidade distribuida dentro da conta por identidade federada no IdP: o login cria uma role na conta de destino, com sessao temporaria e sem access key. (B) quem nega por atributo continua sendo a policy de recurso ou a SCP. (C) o provedor externo segue autenticando, e senha gerenciada e opcional. (D) service-linked role e criatura da AWS por servico, nao do Identity Center.

---

### Questao 04
A organizacao tem 310 contas e a conta de cobranca e a mesma conta de gerenciamento. Um time pediu para hospedar nessa conta o portal interno de Pricing, que hoje roda em 6 instancias EC2. Qual recomendacao de arquitetura atende as duas restricoes?

A) Manter o portal na conta de gerenciamento e anexar a ela uma SCP que libere s3, ec2 e iam
B) Criar a organizacao com a conta de cobranca separada da conta de gerenciamento e manter o portal na antiga
C) Manter a conta de gerenciamento so para Governanca, Organizations e cobranca, e usar uma conta member
D) Mover o portal para uma conta member e criar uma SCP de excecao que libere o uso de EC2 nessa conta

**Resposta: C**
**Explicacao:** A correta e (C). A conta de gerenciamento concentra governanca, Organizations e pagamento; o workload vai para uma conta member, isolado do escopo de governanca e com ciclo de vida proprio. (A) SCP nao concede instancia: ela apenas limita o que a conta pode fazer. (B) separar cobranca de gerenciamento e valido, mas deixa o portal onde ele nao deveria estar. (D) SCP de excecao e remendo, porque o problema e o local da carga, nao a permissao.

---

### Questao 05
Uma OU nova tem 40 contas. O time de governanca anexa uma SCP com Allow para s3 e sts e nenhuma NotAction, esperando que isso libere as duas acoes. No teste, o usuario continua recebendo AccessDenied. Qual e o comportamento correto de uma SCP?

A) A SCP so e avaliada depois que a conta assina o termo de uso de cada servico novo liberado
B) A SCP atua como teto: um Allow nao concede nada, e a permissao vem da policy de identidade ou de recurso
C) A SCP e somada a policy de identidade, e as acoes permitidas pela SCP ficam liberadas para todos
D) A SCP nao alcanca contas criadas antes da anexacao, que precisam de adesao explicita a politica

**Resposta: B**
**Explicacao:** A correta e (B). A SCP e um limite superior e nao cria permissao: o Allow dela so evita que um teto mais restrito bloqueie, e o acesso continuaDepending de policy de identidade ou de recurso. (A) a assinatura de termo e do servico, nao da conta. (C) nao e union: e interseccao com identidade e recurso, e Deny explicito vence em qualquer camada. (D) vale para todas as contas sob a OU, criadas antes ou depois.

---

### Questao 06
Um contractor tem uma role de SSO com AdministratorAccess na conta de auditoria, mas a empresa quer limitar o efeito a s3:GetObject e s3:ListBucket em um unico bucket, por 90 dias. Onde a restricao deve ser escrita?

A) Em uma SCP na conta, negando s3:PutObject e s3:DeleteObject em todos os buckets da organizacao
B) Em uma key policy de CMK, permitindo apenas GetObject para o ARN do contractor na conta de auditoria
C) Em uma policy de recurso do bucket, negando o contractor e liberando leitura por um principal de servico
D) Em uma permissions boundary anexada a role, com as duas acoes e o ARN do bucket com o prefixo de objeto

**Resposta: D**
**Explicacao:** A correta e (D). A permissions boundary limita o teto de qualquer identidade que a carrega, e o efeito final e a interseccao dela com a policy de identidade. (A) a SCP valeria para as 40 contas, nao so para esse contractor. (B) a key policy trata de cifragem, e nao da leitura do objeto. (C) negar o contractor no bucket ate resolve, mas a policy de identidade continua dando administratoraccess a ele.

---

### Questao 07
Um sistema assume uma role em conta de terceiro para descompactar um arquivo. A permissions boundary permite sts:AssumeRole e s3:GetObject, a SCP da OU proibe AssumeRole quando o principal vem de fora da organizacao, e a policy de identidade tem a acao. A sessao nem chega a ser criada. Qual e a leitura correta?

A) A ordem e SCP, boundary e identidade, e o Deny explicito da SCP impede ate a criacao da sessao
B) O Deny da SCP so vale depois que a sessao existe, porque a policy de recurso e avaliada por ultimo
C) A permissions boundary e a unica camada que pode negar a criacao da sessao, porque vem antes da SCP
D) A sessao e criada sem credencial valida, e a primeira chamada de API devolve AccessDenied ao usuario

**Resposta: A**
**Explicacao:** A correta e (A). A avaliacao vai de fora para dentro: SCP, boundary, identidade e recurso. O Deny explicito vence em qualquer camada, e o Implicit Deny impede a criacao da sessao, a nao ser que a trust policy ou uma policy de recurso tragam Allow para AssumeRole. (B) o Deny da SCP e avaliado antes de qualquer recurso. (C) a boundary nao precede a SCP. (D) a falha na criacao devolve erro na propria chamada AssumeRole.

---

### Questao 08
A conta 111122223333 concedeu leitura no repositorio privado de container para o ARN de uma role da conta 444455556666. O time de seguranca quer o inventario de tudo que a conta 111122223333 expoe a terceiros. Qual recurso entrega isso?

A) O AWS Config com regra de compliance que caca tag publica nos repositorios de container da conta
B) O CloudTrail com consulta de eventos de API de politicas anexadas nos ultimos 30 dias
C) O IAM Access Analyzer com um analisador externo configurado na propria conta
D) O AWS Organizations com uma SCP de negacao de tag publica anexada a toda a organizacao

**Resposta: C**
**Explicacao:** A correta e (C). O analisador externo do IAM Access Analyzer lista os recursos da conta cuja policy de recurso permite acesso a principal de outra conta ou publico, e passa a recusar novos grants enquanto o finding existir. (A) o Config verifica tags, nao quem tem acesso. (B) o CloudTrail mostra o que foi executado, nao o que esta exposto. (D) SCP age antes do recurso e nao gera inventario de exposicao.

---

### Questao 09
A conta tem 640 roles criadas ao longo de 4 anos, das quais 512 nao foram assumidas e 47 foram usadas pela ultima vez ha 14 meses. A reducao da superficie de credencial foi pedida pelo risco. Qual e a leitura correta do IAM Access Analyzer?

A) Ele apaga as roles nao usadas e as access keys das 47 roles antigas ao fim de 30 dias de analise
B) Ele aponta roles sem uso em 90 dias e permissoes sem uso, mas a remocao e decisao do administrador
C) Ele aponta apenas service-linked roles, porque roles de aplicacao nao geram registro de uso no CloudTrail
D) Ele exige que cada role tenha um owner marcado por tag para considerar o uso da identidade

**Resposta: B**
**Explicacao:** A correta e (B). O analisador de acesso nao usado gera findings de role e de permissao sem uso nos ultimos 90 dias, e o administrador decide o que remover: o servico reporta e nao altera. (A) remocao automatica exigiria rotina externa reagindo ao alerta. (C) toda chamada de AssumeRole gera log, de qualquer tipo de role. (D) tag de owner nao e requisito do analisador nem muda o que ele mede.

---

### Questao 10
Um desenvolvedor colou uma policy que cita a acao s3:GetObjectVersion, o recurso arn:aws:s3:::relatorios-prod e a variavel de condicao aws:userid, e o console recusou o envio. Qual verificacao o IAM Access Analyzer faz e o que ele nao cobre?

A) Ele valida acao, recurso e variaveis de condicao antes de anexar, mas nao detecta escalacao de privilegio
B) Ele valida apenas a sintaxe do JSON e ignora se a acao existe no servico indicado pelo prefixo do ARN
C) Ele verifica se a policy concede acesso externo e descarta a policy quando o recurso e de outra conta
D) Ele valida a policy depois de anexada e bloqueia o primeiro uso que violar um Deny explicito da organizacao

**Resposta: A**
**Explicacao:** A correta e (A). A validacao de policy checa sintaxe, nome de acao, formato de ARN e variaveis de condicao suportadas antes da anexacao, e nao faz analise de privilegio da identidade. (B) acao inexistente e justamente o que a validacao aponta. (C) acesso externo e tema do analisador externo, nao da validacao. (D) a validacao e previa, e nao existe bloqueio de uso por essa via.

---

### Questao 11
Um deploy criou 3 roles por servico e por ambiente em 340 contas members, e 6 contas estouraram a cota padrao de 1.000 roles do IAM, o que travou a criacao de pipelines novos. Qual acao resolve sem esperar aumento de cota?

A) Criar uma SCP de excecao que libere a criacao de roles mesmo com a cota estourada na conta
B) Assumir uma role existente e derivar as novas com sts:AssumeRole, contornando o limite por conta
C) Elevar a cota padrao com Service Quotas e aguardar a aprovacao antes de voltar a criar roles na conta
D) Consolidar as 3 roles de cada servico em uma por conta e apagar as que o analisador marcar como nao usadas

**Resposta: D**
**Explicacao:** A correta e (D). A cota e contada por conta e nao existe contorno: o caminho e reduzir o consumo, com uma role por workload e remocao do que o analisador de acesso nao usado marca em 90 dias. (A) SCP limita acoes, ela nao altera contagem de recurso. (B) AssumeRole cria sessao, nao role, entao o limite por conta continua. (C) elevar a cota e valido as vezes, mas nao elimina o excesso ja criado.

---

### Questao 12
A auditoria encontrou um par de access keys na conta raiz criado em 2019, senha compartilhada por tres administradores e console sem MFA. Qual conjunto de acoes e o correto para a conta raiz?

A) Manter as chaves para integracao legado e proteger o console com MFA e alerta de uso das chaves
B) Criar IAM users com AdministratorAccess e desativar a conta raiz assim que o uso das chaves terminar
C) Apagar as chaves raiz, ativar MFA no console e migrar o trabalho para o IAM Identity Center
D) Rotacionar a senha raiz a cada 60 dias e delegar a emissao de access keys ao administrador de suporte

**Resposta: C**
**Explicacao:** A correta e (C). Nenhuma policy do IAM alcanca a conta raiz, nem SCP, nem boundary, nem permission set, e por isso o uso dela e um risco sem contencao. Apagar as chaves e aceitavel porque integracao usa role. (A) manter chaves de 2019 mantem o vetor. (B) migrar para IAM users troca um problema antigo por outro. (D) a conta raiz nao tem delegacao: ou se usa, ou se desativa.

---

### Questao 13
A politica corporativa exige que as contas members nao usem a conta raiz, mas duas contas legadas de aquisicao ainda tem senha ativa. A conta de gerenciamento e a conta de cobranca estao separadas. Qual procedimento atende sem impacto nas contas members?

A) Desativar a conta raiz em todas as contas da organizacao, inclusive na conta de gerenciamento
B) Remover as credenciais da conta raiz das contas members, mantendo o acesso por IAM Identity Center
C) Trocar a senha raiz das members e guardar a nova senha em um cofre compartilhado pela equipe
D) Manter a senha ativa e aplicar uma SCP de negacao de acao em todos os servicos da organizacao

**Resposta: B**
**Explicacao:** A correta e (B). As credenciais da conta raiz podem ser removidas nas contas members, que seguem operando por IAM Identity Center ou por role assumida. A conta de gerenciamento e a de cobranca exigem credencial raiz ativa. (A) remover a raiz da conta de gerenciamento e o que a organizacao proibe. (C) senha em cofre compartilhado e o proprio compartilhamento de credencial. (D) SCP nao alcanca a conta raiz.

---

### Questao 14
O Auto Scaling precisa criar e encerrar instancias EC2 e elastic load balancing na conta 555566667777, e isso hoje e feito por uma role IAM customizada com AmazonEC2FullAccess. Qual e a forma recomendada de entregar essas permissoes?

A) Substituir a role customizada pela service-linked role do Auto Scaling, que e gerenciada pela AWS
B) Manter a role customizada e anexar um condition que limite o uso da sessao as tags da organizacao
C) Criar uma role por regiao e uma por conta, todas com a mesma policy de administracao da conta
D) Manter a role customizada e revisar as permissoes manualmente a cada trimestre de governanca

**Resposta: A**
**Explicacao:** A correta e (A). A service-linked role e criada e gerenciada pela AWS, tem escopo restrito ao servico e nao pode ser editada, o que corta a AmazonEC2FullAccess sem desmontar o desenho. (B) condition sobre sessao nao restringe o que a role pode fazer. (C) replicar a policy de administracao amplia o problema. (D) revisao manual nao evita a janela em que a permissao e maior que o necessario.

---

### Questao 15
A politica permite sessao de 12 horas quando existe role chaining. Um processo assume a role Leitura com DurationSeconds de 10.800 e, 7 horas depois, precisa assumir a role Escrita para gravar no bucket. Quanto tempo de sessao a role Escrita pode ter?

A) 12 horas, porque o limite de 12 horas do encadeamento vale a partir de cada AssumeRole isoladamente
B) 3 horas, porque as duas roles somam 12 horas e a primeira consome 9 horas do total do encadeamento
C) 10.800 segundos de novo, porque o segundo AssumeRole reinicia o relogio da duracao da sessao
D) 3 horas, porque sem DurationSeconds no segundo AssumeRole vale o que resta da sessao ativa

**Resposta: D**
**Explicacao:** A correta e (D). No encadeamento, o tempo maximo do segundo papel e o que resta da sessao ativa: 10.800 segundos menos as 7 horas ja consumidas, algo em torno de 3 horas. (A) o limite de 12 horas e teto do conjunto, nao de cada salto. (B) a soma vale para o encadeamento inteiro, e nao um saldo a descontar. (C) o relogio nao reinicia, porque a segunda role nasce da credencial da primeira.

---

### Questao 16
Uma role de integracao criada para o time de cobranca tem na trust policy o bloco de principal com o asterisco para o tipo AWS, e a policy de identidade anexada concede sts:AssumeRole a seis pessoas. Qual e o risco e a correcao?

A) Nao ha risco relevante, porque uma policy de identidade vazia impede qualquer terceiro de assumir a role
B) O risco e baixo, porque o servico ja limita quais contas podem assumir uma role com esse bloco de confianca
C) Com o asterisco, qualquer conta assume a role, e a correcao e usar o ARN do principal ou uma condicao de origem
D) Com o asterisco, a role fica assumivel por terceiros, e a correcao e publicar a trust policy em vez do ARN

**Resposta: C**
**Explicacao:** A correta e (C). Confiar em todos os principais do tipo AWS torna a role assumivel por qualquer conta, que chega ate a sessao com as permissoes da role: e o padrao de acesso indireto. (A) policy de identidade vazia nao protege, apenas nao concede do lado de quem assume. (B) o tipo Service e outro principal e nao restringe a entrada. (D) o conserto e restringir o ARN, com condicao de origem quando necessario.

---

### Questao 17
A policy de identidade do usuario de BI concede s3:GetObject no recurso arn:aws:s3:::relatorios-financeiros, e o usuario recebe AccessDenied em todos os objetos do bucket. O nome do bucket esta certo. Qual e o ajuste?

A) Trocar s3:GetObject por s3:GetObjectAttribute, que e a acao correta para ler o conteudo do objeto
B) Acrescentar o prefixo de recurso, usando arn:aws:s3:::relatorios-financeiros/* na acao de leitura
C) Corrigir a regiao do ARN do recurso, porque o ARN sem regiao aponta para us-east-1 por padrao
D) Mover a declaracao para a policy de recurso do bucket, mantendo o ARN do objeto fora do escopo

**Resposta: B**
**Explicacao:** A correta e (B). No S3 o ARN do bucket sem barra alcanca o proprio bucket, usado por acoes como ListBucket, enquanto os objetos vivem no caminho com o prefixo /*. (A) GetObjectAttribute devolve atributo, nao conteudo. (C) o ARN de recurso do S3 nao carrega regiao, o que torna essa troca invalida. (D) escrever no recurso e valido, mas o padrao do ARN continua sendo o mesmo.

---

### Questao 18
Uma fila SQS na conta 777788889999 tem policy permitindo sqs:SendMessage para a role da conta 111122223333. A role existe, o ARN esta correto e o horario das duas contas esta em UTC. A mensagem nao chega ao consumidor. O que falta?

A) Uma policy de identidade na conta 111122223333 concedendo sqs:SendMessage para aquela role
B) Uma ACL na fila liberando a conta 111122223333, ja que a policy de recurso foi criada
C) Um interface endpoint de SQS na VPC da conta que envia, para alcancar a fila pelo nome
D) Um segundo ARN na trust policy da role, com o nome da conta e o nome da regiao da fila

**Resposta: A**
**Explicacao:** A correta e (A). Entre contas, a policy de recurso da fila autoriza o lado do recurso e a policy de identidade autoriza o lado de quem chama; faltar uma das duas da AccessDenied mesmo com a outra perfeita. (B) ACL de SQS foi removido, o controle e a policy. (C) interface endpoint resolve rota, nao autorizacao. (D) trust policy vale para assumir role, nao para enviar mensagem a uma fila.

---

### Questao 19
A area de dados precisa de s3:GetObject, s3:PutObject e s3:ListBucket no prefixo arn:aws:s3:::dados-brutos/ingestao/, e a policy criada concede s3:* nesse mesmo prefixo. Qual e a leitura correta sobre esse escopo?

A) O wildcard de acao e seguro no escopo, porque o prefixo ja restringe o conjunto de objetos alcancados
B) O prefixo nao restringe nada sem um condition, entao a policy da acesso a todos os buckets da conta
C) O wildcard de acao so e aceito quando o recurso e o ARN do bucket, e nao funciona com prefixo de objeto
D) O wildcard de acao tambem concede s3:DeleteObject e s3:PutObjectAcl, que o requisito nao pede

**Resposta: D**
**Explicacao:** A correta e (D). s3:* vale para todas as acoes do servico no recurso, e como o prefixo de objeto cobre tudo dentro dele, apagar objeto e mexer em ACL entram no escopo sem necessidade. (A) o prefixo limita o objeto, nao a acao. (B) sem condition o ARN do recurso ja e o limite, e nao a conta inteira. (C) o wildcard vale com ARN de bucket ou de objeto, so muda o alcance.

---

## DOMINIO 2: Design Resilient Architectures (26%)

### Questao 20
A API de precos tem 240.000 leituras por minuto e 6.000 escritas por minuto em um catalogo de 900.000 SKUs, e nenhuma instancia de leitura pode servir preco antigo depois do commit da escrita. Qual padrao de cache atende?

A) Cache-aside, em que a aplicacao le do cache e carrega do banco quando a chave nao existe
B) Read-through, em que o proprio cache busca no banco quando a chave nao existe
C) Write-through, em que cada escrita atualiza cache e banco antes de responder ao cliente
D) Write-back, em que a escrita so chega ao cache e o banco e atualizado em lote

**Resposta: C**
**Explicacao:** A correta e (C). No write-through a escrita alcanca cache e banco antes da resposta, entao nenhuma leitura posterior encontra o valor anterior, que e o requisito do cenario. (A) no cache-aside existe janela entre o commit e a proxima invalidacao em que o dado velho e servido. (B) read-through so padroniza a leitura, e nao controla a escrita. (D) write-back consolida a gravacao e aumenta a janela de inconsistencia.

---

### Questao 21
A plataforma de sessao guarda 45 GB em cache, precisa de cifragem em transit, de replicacao com failover em menos de 30 segundos e de memoria maxima de 512 MB por item. Qual motor atende os tres requisitos?

A) ElastiCache para Redis, com replicacao automatica, TLS, estruturas de dados e limite de 512 MB por item
B) ElastiCache para Memcached, com 6 nos de 8 GB e um health check de 15 segundos no ALB
C) ElastiCache para Redis, em cluster mode desabilitado e um no de 64 GB, sem replicacao configurada
D) DAX sobre DynamoDB, com TTL de 1 hora e uma tabela de sessao com a mesma chave de particao

**Resposta: A**
**Explicacao:** A correta e (A). O Redis entrega replicacao com promocao automatica, TLS e valores de 512 MB, capacidades que o Memcached nao tem. (B) o Memcached entrega varios nos, mas a tolerancia a falha vem do ALB e item grande nao cabe. (C) um no de 64 GB perde a folga sobre os 45 GB e sem replicacao nao ha failover. (D) o DAX resolve leitura repetida, nao sessao de 45 GB com failover.

---

### Questao 22
O cache de leitura de um portal de noticias guarda 32 GB, o limite por no Memcached e de 100 GB, e 96% das requisicoes sao de leitura. O time quer disponibilidade sem mexer no codigo, que usa apenas GET e SET. Qual configuracao atende?

A) Cluster mode habilitado com 8 shards, o que obriga o cliente a suportar redirecionamento de hash
B) Cluster mode desabilitado, um no de 64 GB com failover automatico e snapshots diarios
C) Cluster mode habilitado com 3 shards e 1 replica por shard, para reduzir o custo de memoria
D) Cluster mode desabilitado, 3 nos de 32 GB com hash consistente feito pelo proprio cliente

**Resposta: B**
**Explicacao:** A correta e (B). Com 32 GB dentro do limite de 100 GB, o particionamento e desnecessario: um no maior, com replicacao e failover automatico, entrega disponibilidade e nao exige mudanca no cliente. (A) o cluster mode so se paga quando a memoria de um no nao alcanca o conjunto, e traz redirecionamento para o codigo. (C) 3 shards para 32 GB e custo sem ganho. (D) tres nos sem particionamento nao escalam memoria nem dao failover.

---

### Questao 23
O cluster Redis fica indisponivel por 4 minutos durante um patch de seguranca, e a API hoje devolve erro 500 quando o cache falha. O requisito e continuar no servico com 60 requisicoes por segundo vindas do banco. Qual desenho atende?

A) Espelhar o cache em uma segunda regiao e repetir a leitura no recurso remoto quando o cluster local falhar
B) Reduzir o TTL de 6 horas para 2 minutos, para que a proxima leitura ja nasca no cluster novo
C) Levantar um segundo cluster e um ALB, alternando o peso do pool que aparece como unhealthy
D) Tratar a falha do cache como cache miss, com timeout curto no cliente e leitura direta no banco

**Resposta: D**
**Explicacao:** A correta e (D). O cache e aceleracao e nao fonte de verdade: se o cliente trata erro de cache como miss, com timeout curto, a leitura vai ao banco e a API continua servindo. (A) cache replicado entre regioes custa caro e ainda depende do cluster local estar sadio. (B) TTL curto nao recupera um cluster fora do ar. (C) o ALB nao decide falha de pool no cache, e a leitura direta pode estourar o banco.

---

### Questao 24
Um catalogo de 2 milhoes de itens tem 3% de alteracao por hora. O negocio aceita que o usuario veja a versao anterior do produto por 20 segundos e nao aceita 5 minutos de defasagem. Qual configuracao entrega o requisito?

A) TTL de 6 horas com invalidacao por job noturno, para evitar o pico de consultas no horario comercial
B) TTL de 5 minutos e nenhuma invalidacao, porque 5 minutos e o piso aceitavel do negocio
C) TTL de 15 a 20 segundos, com a escrita da aplicacao invalidando a chave do item alterado
D) Sem TTL, deixando a chave expirar por politica de memoria do cache quando houver pressao

**Resposta: C**
**Explicacao:** A correta e (C). Com 20 segundos de tolerancia, um TTL nessa faixa e a saida: o pior caso de dado velho fica dentro da janela, e a invalidacao na escrita reduz a janela a quase zero. (A) 6 horas estoura o limite de 20 segundos. (B) 5 minutos e 15 vezes a tolerancia combinada. (D) sem TTL o dado antigo so sai por pressao de memoria, quando nao ha garantia de prazo.

---

### Questao 25
A API de cobranca recebe 1.200 POST por segundo e o cliente reenvia a mesma requisicao quando o timeout de 8 segundos vence, o que gerou 340 cobrancas duplicadas no mes. Qual desenho elimina a duplicidade?

A) Gravar a chave enviada pelo cliente com escrita condicional e devolver a resposta original no reenvio
B) Validar o cartao a cada reenvio e recusar a requisicao que chegar dentro da janela de 8 segundos
C) Reduzir o timeout do balanceador para 3 segundos, para que o cliente receba erro antes de desistir
D) Gravar a chave no cache com TTL de 1 hora, sem gravar no banco, e devolver a resposta nova a cada chamada

**Resposta: A**
**Explicacao:** A correta e (A). A chave de idempotencia torna o reenvio reconhecivel: a escrita condicional falha no segundo registro e a API devolve o resultado ja gravado em vez de cobrar de novo. (B) recusar o reenvio faz o cliente perder a confirmacao do primeiro processamento. (C) encurtar o timeout multiplica os reenvios, que e a causa do problema. (D) chave so no cache perde a garantia quando a entrada expira ou o cache reinicia.

---

### Questao 26
Uma fila de telemetria tem 400 consumidores ECS que chamam uma API de terceiro com limite de 60 requisicoes por segundo. Quando a API responde 503, os 400 tentam de novo em 1 segundo, no mesmo segundo, sem parar. Qual ajuste resolve?

A) Fixar o intervalo de 1 segundo entre tentativas, reduzindo o numero de retries para 3 por consumidor
B) Calcular a espera a partir de um expoente com teto de 900 segundos, somando um valor aleatorio a cada rodada
C) Mover a chamada para uma Lambda com concorrencia reservada de 50, mantendo a espera fixa no consumidor
D) Reduzir o numero de consumidores de 400 para 60, para que o total fique igual ao limite da API

**Resposta: B**
**Explicacao:** A correta e (B). O backoff exponencial com jitter espalha as 400 reacoes, que sem o componente aleatorio voltariam a colidir no mesmo segundo; o teto de 900 segundos limita a espera. (A) o intervalo fixo mantem o sincronismo dos 400 clientes. (C) a concorrencia reservada recusa excedente sem corrigir o desenho do retry. (D) cortar consumidores para 60 atrasa todo o processamento em quase 7 vezes.

---

### Questao 27
A API de cotacao do parceiro interno responde 503 ha 9 minutos e cada chamada da loja demora 30 segundos para falhar. As 60 instancias de frontend seguram conexao e thread esperando, e o endpoint deixou de atender. Qual desenho recupera o servico?

A) Aumentar o timeout de 30 para 60 segundos, dando mais tempo para o parceiro responder antes de desistir
B) Reproduzir a chamada em uma segunda regiao, mantendo o cliente esperando a resposta do parceiro original
C) Trocar a chamada sincrona por um EventBridge com fila SQS, empurrando o resultado para a API quando chegar
D) Adicionar um circuit breaker que abre apos falhas seguidas, falhando rapido e liberando as 60 instancias

**Resposta: D**
**Explicacao:** A correta e (D). O circuit breaker abre apos um numero de falhas, faz a chamada falhar em milissegundos e devolve capacidade as instancias, em vez de mantel-las presas no timeout de 30 segundos. (A) 60 segundos piora o acumulo. (B) a regiao secundaria depende do mesmo parceiro. (C) assincrono muda o contrato da API e nao libera o que ja esta travado.

---

### Questao 28
Um worker processa lotes de 500 arquivos e grava o status do lote em uma tabela. Ele falha depois de gravar 380 status, reinicia e reler o lote inteiro, e o time viu 120 arquivos reprocessados sem necessidade. Qual desenho torna o reprocessamento inofensivo?

A) Ler os 500 arquivos em paralelo com 500 threads, reduzindo a janela entre a falha e o reinicio
B) Reduzir o lote para 50 arquivos, para que a falha ocorra antes de qualquer status ser gravado
C) Gravar o status de cada arquivo com escrita condicional, tratando arquivo ja concluido como sucesso
D) Guardar o lote em uma fila FIFO, para que o reinicio do worker reprocesse na mesma ordem

**Resposta: C**
**Explicacao:** A correta e (C). A escrita condicional por arquivo torna o estado observavel: o que ja consta como concluido e aceito como sucesso no reenvio, e o worker para nos 120 restantes. (A) mais paralelismo aumenta a janela de trabalho perdido. (B) lote menor nao elimina a reentrega, so muda o tamanho dela. (D) FIFO garante ordem, e nao impede o efeito duplicado.

---

### Questao 29
Uma fila FIFO processa 180 mensagens por segundo de um marketplace. Duas integracoes enviam o mesmo pedido dentro de 3 minutos, uma com o campo de observacao preenchido e outra sem, e o cliente foi cobrado duas vezes. Qual ajuste resolve?

A) Usar MessageDeduplicationId com o identificador do pedido nas duas integracoes e uma DLQ com redrive
B) Habilitar ContentBasedDeduplication, que compara o corpo inteiro e descarta a mensagem repetida
C) Aumentar a janela de deduplicacao de 5 para 15 minutos, sem mexer no conteudo enviado pelas integracoes
D) Consumir a fila com ReceiveRequestWaitTimeSeconds no maximo e um unico consumidor, na ordem da fila

**Resposta: A**
**Explicacao:** A correta e (A). Com MessageDeduplicationId, as duas integracoes enviam o identificador do pedido e a segunda e deduplicada na janela de 5 minutos, com a DLQ retendo o que falhar. (B) ContentBasedDeduplication compara o corpo, e os corpos sao diferentes por causa do campo de observacao. (C) 5 minutos e o limite do servico, e o problema esta no identificador enviado. (D) espera longa e consumidor unico reduzem a taxa, sem impedir a duplicidade.

---

### Questao 30
Uma fila SQS standard recebe 12.000 mensagens por minuto e cada mensagem leva 4 minutos para ser processada. O consumidor usa o valor padrao de 30 segundos e o time observa 8% das mensagens sendo processadas duas vezes. Qual e a causa e a correcao?

A) A fila repete entrega por natureza, e a correcao e migrar o produtor para a variacao FIFO da fila
B) O timeout de visibilidade padrao expira antes do processamento terminar, e a correcao e estende-lo com ChangeMessageVisibility
C) O consumidor confirma a mensagem antes de gravar o resultado, e a correcao e confirmar so depois de gravar
D) O DLQ da fila esta com maxReceiveCount igual a 1, e a correcao e elevar esse valor para 20

**Resposta: B**
**Explicacao:** A correta e (B). Com 4 minutos de processamento e 30 segundos de visibilidade, a mensagem volta a aparecer enquanto ainda esta sendo tratada, e estender a visibilidade cobre o caso. (A) a standard pode repetir entrega, mas a causa aqui e o relogio curto. (C) confirmar cedo piora o problema, e a falha descrita e de tempo, nao de ordem. (D) maxReceiveCount alto segura a mensagem, nao evita a reentrega antes do fim.

---

### Questao 31
A fila recebe 260.000 mensagens por hora no fechamento da folha e o consumidor processa 5.000 por hora, com 30 microservicos identicos. Nao ha orcamento para mais consumidor e nenhuma mensagem pode ser perdida. Qual desenho sustenta o atraso acumulado?

A) Trocar a fila por uma topic SNS, para que os 30 microservicos recebam copia e o atraso caia pelo paralelismo
B) Reduzir o processamento para 1.000 mensagens por hora, para que a fila nao acumule e o consumo acompanhe a entrada
C) Elevar o desired count do servico ECS de 30 para 260, um consumidor por mensagem, zerando a fila em 1 hora
D) Manter a fila como amortecedor, com visibilidade de 12 horas, e deixar o atraso crescer enquanto a capacidade permanece

**Resposta: D**
**Explicacao:** A correta e (D). A fila e o amortecedor: com 260 mil de entrada e 5 mil de consumo, a folga de 255 mil por hora e o que impede a perda, e a visibilidade de 12 horas cobre o processamento longo. (A) SNS multiplica entregas e nao aumenta a capacidade de consumo. (B) reduzir o consumo agrava o backlog. (C) 260 tarefas para 5 mil por hora muda conta e arquitetura, e nao cabe no orcamento dado.

---

### Questao 32
Um servico ECS Fargate tem desired count 6 em 3 subnets privadas de 3 AZs, atras de um ALB. Uma AZ inteira perde conectividade com o ALB por 14 minutos. O que o servico faz e o que muda para o resto do desenho?

A) O ALB para de enviar trafego para a AZ afetada e o ECS mantem as 6 tarefas agendadas, sem realocar
B) O ECS realoca as 6 tarefas nas 2 AZs restantes, e o servico continua inteiro, sem a redundancia da 3 zona
C) O ALB redistribui as 6 tarefas entre as 2 AZs livres e o ECS sobe o desired count de 6 para 9
D) O ECS derruba o desired count de 6 para 4 e mantem as 4 tarefas Distributed nas 2 AZs que restam

**Resposta: B**
**Explicacao:** A correta e (B). O ALB marca os alvos da AZ sem conectividade como unhealthy e o service scheduler repoe tarefas ate o desired count, o que concentra as 6 nas 2 AZs restantes: o servico continua de pe e perde a diversidade de zona. (A) manter tarefas sem rota deixaria parte do servico inutil. (C) o ALB nao move tarefas e o desired count nao sobe sozinho. (D) o servico nao reduz o desired count, e autoscaling so reage a metricas como CPU.

---

### Questao 33
Um node group gerenciado do EKS tem subnets em 3 AZs, e 31 dos 60 nos acabaram em uma unica AZ porque o agendador preencheu a primeira. As 900 replicas de um servico seguem essa distribuicao. Qual ajuste corrige o problema?

A) Definir no Deployment uma topologySpreadConstraint com maxSkew igual a 1 e minDomains igual a 3
B) Marcar os nos com a taint da AZ, para que o pod seja agendado em qualquer uma das 3 zonas
C) Habilitar a distribuicao automatica de nos, que o EKS faz quando o node group tem subnets em 3 AZs
D) Reduzir o maxPods por no de 110 para 30, empurrando pods para os nos que estao nas outras AZs

**Resposta: A**
**Explicacao:** A correta e (A). A topologySpreadConstraint com maxSkew 1 e minDomains 3 mantem a diferenca de no maximo 1 entre as 3 zonas, e o whenUnsatisfiable DoNotSchedule impede que o agendador preencha a primeira. (B) taint funciona, mas o efeito e o de NoSchedule, sem contar a distribuicao. (C) subnets do node group nao definem distribuicao, o EKS so preenche a capacidade pedida. (D) maxPods limita densidade, nao distribuicao entre zonas.

---

### Questao 34
O ensaio de resiliencia roda de uma conta de caos nao-produtiva, mas precisa atingir 3 clusters EKS e 2 filas SQS na conta de producao, e o comite de risco exige o registro do resultado. Qual configuracao do AWS Fault Injection Service atende?

A) Executar o experimento na conta de producao com escopo restrito aos 3 clusters, sem dar acesso a conta de caos
B) Criar o experimento na conta de caos com escopo nos ARNs de producao e assumir uma role da conta alvo
C) Criar um experimento em cada conta, com um template por conta, e consolidar os relatorios em um painel
D) Executar o experimento pela CLI do FIS com uma flag de role, apontando para producao sem role criada

**Resposta: B**
**Explicacao:** A correta e (B). Um experimento com alvo em outra conta exige que a conta de caos assuma uma role com permissao de alvo na conta de producao, o que separa os dois lados e mantem o registro do ensaio. (A) rodar direto na producao tira o isolamento de credencial e o controle de quem dispara. (C) um experimento por conta funciona, mas nao e o alvo unico que o cenario pede. (D) a CLI usa o mesmo modelo de role, sem flag que dispense o trust.

---

### Questao 35
O RDS PostgreSQL db.r6g.xlarge suporta 2.000 conexoes, e a API sobe para 900 instancias que abrem 100 conexoes cada, chegando a 90.000 conexoes no pico de 5 minutos. Qual desenho absorve o pico?

A) Elevar a instancia para db.r6g.4xlarge, que aumenta o max_connections para 8.000 conexoes
B) Adicionar um balanceador de camada 7 entre a API e o banco, para limitar o numero de sockets abertos
C) Colocar um RDS Proxy na frente do banco, com pool e multiplexacao, e folga para as conexoes do proxy
D) Trocar o driver para o modo de pool local, obrigando cada instancia a manter 100 conexoes ociosas

**Resposta: C**
**Explicacao:** A correta e (C). O RDS Proxy multiplexa 90.000 sockets de aplicacao em um conjunto pequeno de conexoes fisicas, com folga reservada para o proprio proxy e para operacoes de manutencao. (A) subir de classe resolve 8.000 conexoes e nao 90.000. (B) balanceador nao administra o estado das conexoes do banco. (D) pool local deixaria o banco com 90 mil conexoes ociosas, pior que antes.

---

### Questao 36
O sistema de petitions usa um broker Amazon MQ ActiveMQ de uma instancia em uma unica AZ, com a base de dados em outra regiao. A AZ foi desativada para manutencao programada e 1.200 mensagens em transito foram perdidas. Qual desenho evita a proxima perda?

A) Aumentar a instancia do broker e configurar 12 horas de timeout de retencao de mensagem dentro dele
B) Implantar o broker em active-standby entre duas AZs, com fila morta e reconexao do cliente
C) Migrar as mensagens para o SQS na regiao secundaria e configurar o produtor para escrever nas duas
D) Substituir o ActiveMQ por um broker de codigo aberto com replicacao assincrona entre as duas AZs

**Resposta: B**
**Explicacao:** A correta e (B). O active-standby entre 2 AZs promove a instancia em espera quando a ativa sai, e a fila morta retem o que falhou em vez de descartar. (A) o timeout de retencao fala quando a mensagem expira, nao se ela sobrevive a perda da instancia. (C) o produtor nao escreve em duas filas sem duplicar o consumo, e a migracao nao e nativa. (D) broker gerenciado e o que a AWS oferece; sair dele traz operacao de volta.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**

## DOMINIO 3: Design High-Performing Architectures (24%)

### Questao 37
Um time de plataforma roda 40 servicos em ECS e hoje todos usam Fargate. Um deles grava 900 GB de video por dia, precisa de tuning de kernel (net.core.somaxconn e ulimit de file descriptors) e monta um volume persistente. Qual launch type atende esse servico e o que muda no dimensionamento?

A) Manter Fargate e elevar a memoria da task de 4 GB para 16 GB para acomodar o volume de video
B) Migrar para Fargate usando modo privilegiado e 200 GB de armazenamento efemero na task
C) Migrar o servico para Lambda com imagem de container e deixar os outros 40 servicos no ECS
D) Rodar esse servico em EC2 com EBS, mantendo o ECS e escalando o node group por tarefa

**Resposta: D**
**Explicacao:** (D) acerta: modo privilegiado, ajuste de sysctl e volume persistente nao existem no Fargate, entao o servico precisa de uma instancia EC2 gerenciada pelo ECS e o dimensionamento passa a ser do node group e do disco anexado. (A) memoria nao cria disco nem libera sysctl. (B) modo privilegiado e armazenamento efemero nao sao suportados no Fargate. (C) Lambda nao oferece volume persistente nem tuning de kernel.

---

### Questao 38
Um service ECS tem desired count 4, distribui as 4 tasks em 3 AZs por placement spread e o target group do ALB tem 60 s de deregistration delay. As 3h da manha uma task foi encerrada a forca por OOM kill. O que o service faz e o que o cliente observa durante o drain?

A) Mantem as 3 tasks restantes e marca a AZ da task perdida como degradada ate o proximo deploy
B) Agenda uma task de substituicao para voltar ao desired count e mantem a task morta no target group durante o drain
C) Recria a mesma task no mesmo ponto com o image digest anterior, sem mexer no desired count do service
D) Trata a perda como deploy invalido e reverte todo o service para a task definition da versao 2.4

**Resposta: B**
**Explicacao:** (B) acerta: o scheduler do ECS trata o desired count como alvo e agenda a substituicao, e a task morta so sai do balanceamento quando o drain de 60 s termina, entao nao ha 502 se a requisicao durar menos que isso. (A) o padrao do service e recompor o desired count, nao operar com 3. (C) ECS cria uma task nova, nao reinicia a antiga no lugar. (D) so ha rollback quando o deploy falha no health check.

---

### Questao 39
Dois services ECS comecam a se consumir por service discovery do Cloud Map: o produtor http, com 12 tasks em 3 AZs, e o consumidor api, com 6 tasks. Em todo deploy o consumidor toma 502 por 40 s, porque a resolucao do nome continua devolvendo o IP de tasks que o produtor ja drenava. Qual ajuste corrige?

A) Reduzir o TTL do registro para 15 s e aumentar o deregistration delay do target group para 180 s
B) Trocar a service discovery por registros A estaticos de cada task, atualizados no fim de cada deploy
C) Elevar o TTL do registro para 300 s para que os clientes resolvam uma unica vez por periodo longo
D) Migrar o produtor para o launch type Fargate e manter a TTL padrao de 60 s na resolucao do nome

**Resposta: A**
**Explicacao:** (A) acerta: a janela de 502 vem de dois tempos somados, o cache DNS do consumidor e o drain da task que sai. TTL curto faz a resolucao convergir em segundos e o delay maior deixa a requisicao em voo terminar antes do fechamento. (B) registro estatico volta a exigir manutencao manual. (C) TTL alto amplia a janela, e o oposto do desejado. (D) Fargate muda a forma de alocar a task, nao a convergencia do DNS.

---

### Questao 40
Um service ECS roda com network mode awsvpc, uma task por instancia EC2, em subnet /26 de cada AZ. Ao cadastrar o ALB, o console recusa o target type instance, e o time cogita voltar a network mode bridge. Qual combinacao resolve e o que a alternativa traria?

A) target type instance, com as tasks em subnets /16 e um unico security group compartilhado com o balanceador
B) target type ip, com todos os IPs em um unico grupo de destino e o health check apontado para a porta 8080
C) target type ip, com o grupo de destino cadastrado pelo IP privado de cada task e o SG da propria task
D) target type ip, com o grupo de destino preenchido a partir dos nomes de DNS da service discovery do ECS

**Resposta: C**
**Explicacao:** (C) acerta: no modo awsvpc cada task recebe uma ENI propria, com IP privado e security group proprios, e o ALB registra alvo por endereco; o target type instance depende do instance ID, que uma task em container nao expoe. (A) bridge permitiria instance, mas viola a uma task por host. (B) um so grupo de destino com a porta errada quebra o roteamento. (D) o balanceador nao descobre alvos por nome, so por IP.

---

### Questao 41
Um service ECS responde a 900 requisicoes por segundo com p99 de 240 ms, e a CPU dos containers se mantem em 22% mesmo no pico. O time configurou target tracking em 50% de CPU e o servico continua com latencia alta e 502 em horario de fila. Qual policy resolve esse gargalo?

A) Step scaling sobre o numero de requisicoes do ALB, adicionando 10 tasks por alerta que for resolvido
B) Target tracking de ALBRequestCount por target em 900 requisicoes, com minimo 6 e maximo 60 tasks
C) Target tracking de CPU em 50%, reduzindo o minimo para 2 e o maximo para 24 tasks no service
D) Target tracking de NetworkIn Bytes por target em 50%, com a mesma faixa de minimo e maximo do service

**Resposta: B**
**Explicacao:** (B) acerta: com CPU em 22% o gargalo nao e computacao, e concorrencia de requisicoes por container; o request count por target mede a unidade que o balanceador entrega, e 900 por task segura o p99 dentro da meta. (A) step scaling sobe em degraus por alerta, deixando buracos entre 900 e 1.800 requisicoes. (C) a CPU nunca chega ao alvo e a policy nao escala. (D) bytes de rede medem volume, nao requisicoes.

---

### Questao 42
Um cluster EKS roda 3 node groups gerenciados, todos em instancias aceleradas de GPU para inferencia. Um modelo proprietario em C++ so tem binario para a versao de kernel do node gerenciado, e a equipe quer definir sysctls e rodar um DaemonSet privileged de coleta. Qual opcao atende e qual e o custo que nao muda?

A) Manter os node groups gerenciados e instalar o modelo em um container com imagem compilada para o cluster
B) Trocar o cluster por ECS com Fargate e Windows containers para rodar o binario nativo do host
C) Habilitar o auto scaling do node group e deixar a AWS escolher a AMI com o binario correto
D) Criar um node group nao gerenciado com AMI propria e launch template, contando os USD 0,10 por hora do control plane

**Resposta: D**
**Explicacao:** (D) acerta: AMI propria, sysctl e DaemonSet privileged so existem em node group nao gerenciado, e o control plane do EKS continua cobrado a USD 0,10 por hora por cluster, independente da quantidade de node groups. (A) a AMI gerenciada fixa o kernel e recusa sysctl customizado. (B) ECS nao resolve binario atrelado a kernel de node. (C) o auto scaling gerenciado nao troca a AMI do grupo.

---

### Questao 43
Um cluster EKS processa eventos em fila: entre 22h e 6h nao chega evento e as 40 pods ficam ociosas pagando capacidade cheia. De manha o time precisa chegar a 300 pods em menos de 4 minutos. O desenho com Fargate profiles resolve o custo e o pico, mas o agente de metricas roda como DaemonSet e falha no primeiro deploy. Qual e a leitura correta?

A) DaemonSet nao e agendado em Fargate, e a saida e manter um node group minimo de 3 instancias so para os agents
B) DaemonSet e suportado em Fargate, e o problema esta na memoria insuficiente do perfil definido no cluster
C) Fargate nao agenda pods com hostPort, e por isso o agente de metricas precisa de um service do tipo LoadBalancer
D) O perfil Fargate e criado por namespace e o cluster precisa de um pool de nodes dedicado ao plano de controle

**Resposta: A**
**Explicacao:** (A) acerta: Fargate agenda apenas pods compativeis com o perfil, e DaemonSet depende do node, portanto nao e agendado; a saida usual e um node group pequeno e constante so para os agents que rodam por node. (B) e falso: a memoria do perfil nao habilita DaemonSet. (C) hostPort bloqueia o agendamento, mas aqui o problema e o tipo de workload. (D) perfil e por conta e faixa, nao por namespace.

---

### Questao 44
Uma subnet /24 de cada AZ tem 251 enderecos utilizaveis, e o cluster EKS tem 8 nodes que hoje hospedam 24 pods cada, consumindo 25 enderecos por node. O time quer chegar a 40 pods por node com o VPC CNI sem prefix delegation. Quantos enderecos sobram e o que resolve?

A) Sobram 51 enderecos por subnet, e a solucao e desativar o warm IP level para o CNI parar de reservar
B) Sobram 251 enderecos por subnet, porque o CNI reserva um endereco por node e recicla o do pod encerrado
C) Sobram 51 enderecos por subnet, e a solucao e associar a VPC uma faixa CIDR secundaria /16 e criar subnets maiores
D) Sobram 51 enderecos por subnet, e a solucao e manter 24 pods por node, ja que 40 estoura a faixa em qualquer desenho

**Resposta: C**
**Explicacao:** (C) acerta: cada node consome 1 endereco primario da ENI, 1 do warm pool e 24 dos pods, ou seja 25, e 8 nodes somam 200 dos 251; sobram 51, e 40 pods por node pediria 8 x 41 = 328, entao o caminho e ampliar a VPC. (A) desligar o warm pool economiza 1 por node e nao cria endereco. (B) o IP dura enquanto o pod vive. (D) 24 e o limite do desenho atual, nao uma saida para crescer.

---

### Questao 45
Um pod do EKS precisa listar buckets e baixar 3 objetos do S3. A equipe criou um usuario IAM com access key de longa duracao e gravou as chaves em um Kubernetes secret montado como variavel de ambiente nos containers. Qual desenho remove a chave do cluster sem perder a permissao?

A) Trocar o segredo por variaveis de ambiente vindas de um ConfigMap do cluster, com a chave publica da conta
B) Criar uma role IAM com trust policy no provider OIDC do cluster e usar IRSA com o token do service account
C) Distribuir as chaves por um bucket S3 com KMS e leitura liberada no resource policy da conta do cluster
D) Manter o segredo, mas trocar a access key a cada 90 dias com uma policy de rotacao configurada no IAM

**Resposta: B**
**Explicacao:** (B) acerta: o provider OIDC do cluster ja existe e a trust policy amarra a role ao identificador do cluster e da conta; com IRSA o SDK troca o token do service account por credenciais temporarias, e a chave nunca existe no cluster. (A) ConfigMap nao e segredo e leva a chave ao mesmo lugar. (C) a chave volta para dentro do cluster, so criptografada. (D) rotacionar reduz a janela de exposicao, mas a chave continua no pod.

---

### Questao 46
O servico de pedidos grava 1.200 pedidos por minuto e hoje chama o servico de estoque de forma sincronica por HTTP. O deploy do estoque demora 45 minutos, o p99 do endpoint subiu para 3,2 s e 4% do checkout da timeout. A loja nao pode perder pedido. Qual desenho resolve?

A) Colocar um API Gateway com cache de 60 s na frente do endpoint de estoque e manter a chamada sincronica
B) Trocar HTTP por gRPC com TLS mutuo entre os dois servicos e elevar o timeout do cliente para 8 s
C) Replicar o servico de estoque em outra conta da AWS e manter a chamada sincronica entre as contas
D) Publicar o pedido em uma fila SQS e consumir com idempotency token, backoff e dead-letter queue

**Resposta: D**
**Explicacao:** (D) acerta: a fila desacopla o ritmo, absorve o pico de 1.200 por minuto e isola o downtime do estoque; o idempotency token evita pedido duplicado na reprocessacao e a DLQ retem o que falhou alem de N tentativas em vez de perder. (A) cache de 60 s em dado de estoque muda a resposta e nao remove a dependencia. (B) gRPC e TLS cortam latencia, nao o efeito de um deploy de 45 minutos. (C) trocar de conta nao muda a dependencia.

---

### Questao 47
Uma API de partner tem 3 estagios, producao, homologacao e integracao. O cliente de integracao dispara 4.000 requisicoes por segundo em rajada e derruba o rate das outras duas APIs da conta, cujo limite e de 5.000 por segundo. Qual controle isola o cliente sem afetar producao?

A) Baixar o throttle de estagio do estagio integracao para 250 requisicoes por segundo, com burst de 100
B) Associar uma WAF no estagio integracao para bloquear o IP do partner quando a taxa passar de 250
C) Colocar o estagio integracao em uma conta separada, com as mesmas configuracoes de throttling de hoje
D) Migrar a API de partner para Lambda Function URL e passar a controlar o volume por concurrencia

**Resposta: A**
**Explicacao:** (A) acerta: o limite de taxa do API Gateway e configurado por estagio, entao reduzir integracao para 250 por segundo com burst de 100 impede a rajada de consumir o limite da conta e devolve 429 apenas para o partner. (B) WAF filtra por IP ou por regra, nao por taxa. (C) conta separada isola, mas o cliente precisa de credenciais novas e o estagio segue sem limite. (D) Function URL nao tem throttle proprio por requisicao.

---

### Questao 48
Um endpoint de checkout em Lambda responde em 40 ms com a funcao aquecida, mas o p99 chega a 1,8 s e o suporte recebe timeout de 3 s. O tracado mostra que 1 em cada 40 invocacoes e uma inicializacao a frio, e o contrato exige p99 abaixo de 250 ms com 3.000 requisicoes por segundo. Qual acao fecha essa cauda?

A) Aumentar a memoria da funcao de 512 MB para 3.072 MB, o que derruba o tempo de inicializacao em cerca de 30%
B) Subir o timeout da funcao para 30 s para que a inicializacao a frio termine antes do corte de 3 segundos
C) Habilitar provisioned concurrency de 200 execucoes na versao publicada da funcao
D) Mover a versao para Lambda@Edge e aceitar que a copia em cache siga sendo feita na regiao de origem

**Resposta: C**
**Explicacao:** (C) acerta: provisioned concurrency mantem um conjunto de ambientes prontos e elimina a inicializacao a frio, que e exatamente a cauda do p99; 200 execucoes reservadas cobrem a rajada de 3.000 requisicoes por segundo. (A) mais memoria encurta a inicializacao, mas nao a elimina, e o custo por GB-s sobe. (D) Lambda@Edge roda copia em cache nos pontos de presenca, nao a versao completa na origem. (B) timeout maior nao melhora latencia percebida.

---

### Questao 49
Um endpoint GET /catalogo devolve um JSON de 380 KB identico para todos os clientes durante 10 minutos, e o backend em ECS responde 2.400 requisicoes por segundo com 95 ms. A meta e p99 abaixo de 80 ms e reduzir a carga no backend. Qual mudanca entrega os dois ao mesmo tempo?

A) Habilitar o cache de estagio no API Gateway com TTL de 600 s e chave por parametro de consulta
B) Habilitar o cache de resposta do estagio com TTL de 600 s e usar o parametro de invalidacao por chave
C) Colocar um ALB na frente do ECS com sticky session por cookie para repetir menos consultas ao banco
D) Habilitar cache de integracao no estagio, que faz o API Gateway guardar o corpo devolvido pelo backend

**Resposta: B**
**Explicacao:** (B) acerta: o cache do estagio do API Gateway guarda resposta por chave e TTL no proprio servico, o que derruba o p99 para o tempo de borda e evita as 2.400 requisicoes por segundo que chegam ao ECS. (A) chave por parametro de consulta sem parametro definido vira uma entrada so e nao permite invalidar. (C) sticky session nao evita a chamada ao backend. (D) cache de integracao nao existe: o cache responde antes do backend.

---

### Questao 50
O time quer liberar a versao 3.2 do checkout para 5% do trafego e reverter em menos de 60 s se o p99 passar de 600 ms. O ALB ja tem dois target groups apontando para services ECS distintos. Qual combinacao mantem a 3.1 no ar durante a leitura da 3.2?

A) Dois services ECS no mesmo cluster, com forward ponderada 95/5 entre os dois grupos de destino
B) Um unico service ECS com desired count 20 e 1 task da versao 3.2, mantendo as outras 19 na 3.1
C) Dois services ECS, com o da versao 3.1 em desired count 0 durante a leitura e reposicionado depois
D) Um unico service ECS com duas task definitions e rolling update em 1 batch de 1 tarefa por vez

**Resposta: A**
**Explicacao:** (A) acerta: servicos diferentes sao tarefas diferentes e coexistem, e a regra ponderada do listener manda 5% para a 3.2 sem tirar a 3.1 do balanceador; voltar o peso da 3.2 para 0 restaura a versao antiga dentro dos 60 s. (B) a proporcao sai do acaso do balanceamento e nao ha como reverter sem mexer na task definition. (C) desired count 0 retira a 3.1 do ar. (D) rolling update nao da percentual controlado.

---

### Questao 51
O pipeline sobe um service ECS com nova versao de migration de banco. A 2.5 task falha no health check, o service fica com 1 task de cada versao e 40 minutos depois o time descobre que a migration rodou duas vezes e duplicou 18 mil linhas. Qual recurso do ECS teria impedido esse estado?

A) Health check grace period de 300 s, para dar mais tempo antes de o ECS considerar a task como unhealthy
B) Rolling update em 200% do desired count, o que acelera a promocao da nova versao dentro do cluster
C) Startup probe no container, que postpone o health check ate o processo responder na porta do servico
D) Deployment circuit breaker com rollback, que volta para a task definition anterior quando o deploy falha

**Resposta: D**
**Explicacao:** (D) acerta: o circuit breaker acompanha o resultado do health check durante o deploy e, ao falhar, devolve o service a task definition anterior e interrompe a promocao, evitando deixar versao quebrada convivendo com a antiga. (A) grace period so adia a janela de falha. (B) 200% acelera a troca e aumenta o numero de tarefas novas no ar, o oposto do desejado. (C) startup probe muda a deteccao de prontidao, mas nao desfaz a promocao parcial.

---

### Questao 52
No EKS, 24 pods consomem uma fila SQS que chega a 90.000 mensagens visiveis durante a janela de fechamento diario, e a CPU media dos pods fica em 46% nos dois lados do evento. O time quer que o HPA reaja ao acumulo. Qual implementacao o HPA aceita?

A) Media custom de 46% de CPU dos pods, com minimo de 24 e maximo de 300 replicas no deployment
B) Escalar o cluster autoscaler por requisicao de CPU do node e deixar o HPA com as 24 replicas fixas
C) Metrica custom do CloudWatch com a contagem de mensagens visiveis da fila, via adaptador de metricas
D) Configurar maxSurge com 12 no deployment e deixar o HPA usar o limite de 300 replicas como teto

**Resposta: C**
**Explicacao:** (C) acerta: alem de CPU e memoria, o HPA aceita metricas custom e externas, entao a fila pode virar a unidade de decisao; ao passar de 20.000 mensagens o numero de pods cresce e o backlog cai antes do fechamento. (A) 46% fica abaixo de qualquer alvo tipico de 70% e o HPA nao escala. (B) o cluster autoscaler adiciona node vazio, sem saber quantos pods sao necessarios. (D) maxSurge define como o deploy substitui pods, nao o criterio de escala.

---

## DOMINIO 4: Design Cost-Optimized Architectures (20%)

### Questao 53
Um Spot Fleet de 120 unidades mantem 120 instancias m5.xlarge em uma unica subnet na AZ us-east-1a. A manha passada a AWS reclaimou 47 unidades de uma vez e o pipeline parou por 6 minutos. Com a mesma familia e a mesma AZ, o que explica o colapso e o que resolve sem mexer no orcamento?

A) O reclaim foi aleatorio; subir o fleet para 240 unidades da mesma familia evita estatisticamente novas interrupcoes
B) O problema e o preco; trocar a strategy de lowest-price para lowest-price com mais opcoes de pool
C) A falta de diversidade; instancias identicas na mesma AZ caem em bloco e a pool precisa variar familia, tamanho e AZ
D) O uso de Spot sem checkpoint; Dedicated Hosts com Spot protege o workload contra qualquer interrupcao

**Resposta: C**
**Explicacao:** (C) acerta: a AWS pode interromper unidades de forma coordenada quando a capacidade da conta aperta, e instancias da mesma familia na mesma AZ compartilham esse risco, entao um evento leva o bloco inteiro. (A) mais unidades do mesmo perfil nao quebram a correlacao. (B) a strategy de preco define qual pool e escolhido, nao a concentracao de risco. (D) Dedicated Host e o preco mais alto e nao protege contra reclaim de Spot.

---

### Questao 54
Um job de compliance processa 4.800 documentos e cada etapa dura 6 minutos. Hoje o job roda em 6 tasks de 80 minutos em Spot e, na ultima semana, perdeu 9 horas acumuladas, sempre nos 30 minutos finais. Com a janela de aviso de 2 minutos mantida, o que reduz as 9 horas perdidas?

A) Trocar as tasks de 80 minutos por 4.800 steps de 6 minutos, com o id do step gravado antes e retomado depois
B) Subir o volume EBS de 500 GB para 2 TB para que o checkpoint caiba inteiro em memoria
C) Comprar Capacidade Reservada de 1 ano para as 6 tasks e manter o checkpoint a cada 30 minutos
D) Rodar o job so em horario comercial, quando a AWS anuncia menos interrupcoes de Spot

**Resposta: A**
**Explicacao:** (A) acerta: com aviso de 2 minutos, nenhuma troca de hardware recupera o que nao foi gravado; o que recupera e deixar a unidade de trabalho tao pequena quanto o intervalo de checkpoint, e o id do step garante retomada sem refazer nem duplicar. (B) EBS nao e memoria e o volume nao cria ponto de recuperacao. (C) Capacidade Reservada e o preco mais alto da lista e nao reduz o tempo perdido. (D) nao ha garantia de que o horario reduza interrupcao.

---

### Questao 55
Uma area de testes cria fleets efemeras para rodar 2.000 jobs de 3 minutos por dia e precisa de 95% de disponibilidade. A fleet usa capacity-optimized e, mesmo assim, em 4 dos ultimos 10 dias faltou capacidade para fechar o target. Qual ajuste tem mais chance de atender o target?

A) Trocar a strategy para lowest-price, que prefere o pool mais barato e aceita qualquer interrupcao
B) Adicionar static em vez de target, garantindo exatamente 2.000 unidades e cobrando o ciclo inteiro
C) Trocar para lowest-price com uma unica familia de instancia, reduzindo a lista de candidatos do fleet
D) Manter capacity-optimized e completar o target com on-demand, pagando apenas as unidades que faltaram

**Resposta: D**
**Explicacao:** (D) acerta: capacity-optimized pondera o preco pela chance de alocacao, mas ainda e Spot e ainda pode faltar capacidade; completar o target com on-demand e o que garante o SLA de 95%, e o preco fica restrito ao excedente. (A) lowest-price escolhe pelo preco e aumenta a chance de ficar sem pool. (B) static cobra a capacidade o mes inteiro e nao acompanha a demanda. (C) restringir a uma familia reduz o leque de pools.

---

### Questao 56
Um time de fintech roda 40 microsservicos Java em c5.xlarge, com 62% de CPU media e autotuning de JVM, e gasta USD 11.400 por mes so com computacao. A avaliacao de migracao para Graviton2 promete ate 40% de preco por desempenho. Qual condicao decide a migracao?

A) A regiao escolhida tem familia Graviton2, o que ja basta para migrar sem tocar na cadeia de build
B) A imagem dos containers precisa de build multi-arquitetura para arm64, com recompilacao das dependencias nativas
C) A migracao e valida sem mudanca de codigo desde que a familia escolhida continue sendo da serie x86_64
D) O desconto de 20% do Compute Savings Plan e o que torna a migracao para arm64 vantajosa

**Resposta: B**
**Explicacao:** (B) acerta: Graviton e arm64, e imagem ou binario compilado so para x86_64 falha na execucao; o ganho de preco por workload so existe se o build produzir artefato arm64, o que costuma exigir recompilar bibliotecas nativas. (A) ter a familia na regiao e pre-requisito, nao condicao suficiente. (C) trocar de ISA nao e transparente para o codigo. (D) o plano cobre familia e regiao, mas nao compensa arquitetura incompativel.

---

### Questao 57
O fechamento mensal roda das 2 h as 6 h e o Auto Scaling reativo comecou a subir a capacidade quando a CPU passou de 60%, o que leva 2 minutos por degrau. Na janela das 2 h as 2 h20 ficaram 1,2 milhao de documentos nao processados e o SLA foi estourado. Qual desenho corrige?

A) Baixar o alvo para 25% de CPU para que o reativo dispare antes e o pipeline suba mais rapido
B) Tornar a capacidade fixa em 900 instancias durante a janela e reduzir a fora dela por schedule
C) Usar scheduled scaling com a capacidade ja dimensionada para o fechamento e manter o reativo como seguranca
D) Migrar o fechamento para Spot Fleet e esperar a alocacao completar antes de disparar o pipeline

**Resposta: C**
**Explicacao:** (C) acerta: o volume e previsivel, entao a capacidade precisa existir antes da janela; scheduled scaling instancia o parque com antecedencia, e o target tracking continua reagindo a desvios, que e o uso correto dos dois juntos. (A) alvo mais baixo dispara antes, mas o tempo de escala continua em minutos e o volume e de horas. (B) capacidade fixa desperdica nas 22 h de fila vazia. (D) Spot Fleet tem o mesmo tempo de alocacao e ainda pode falhar.

---

### Questao 58
O time recebeu um alerta de rightsizing: 180 instancias m5.2xlarge com 18% de CPU media. Elas rodam um worker que faz encoding em rajada de 40 segundos a cada 2 minutos, e o tempo de fila maximo ja chegou a 25 minutos. Qual leitura correta?

A) A media esconde a rajada; o sinal util e a fila e o tempo de processamento, e nao a CPU media
B) 18% de media comprova superdimensionamento e o passo certo e reduzir todas as 180 para m5.large
C) O custo esta no tamanho da instancia e o passo e trocar m5.2xlarge por c5.2xlarge na mesma regiao
D) O desperdicio esta no preco e o passo e passar de On-Demand para Reserved Instance de 1 ano

**Resposta: A**
**Explicacao:** (A) acerta: a media de CPU dilui a rajada de 40 segundos, entao 18% nao prova que a instancia esta ociosa o tempo todo; falta de capacidade aparece no tempo de fila, e reduzir o tamanho piora a fila de 25 minutos. (B) e a leitura ingenua que a media convida, e derruba o SLA. (C) trocar de familia mantem o tamanho e nao mexe na fila. (D) compromisso de 1 ano amplifica um erro de dimensionamento e nao corrige a capacidade.

---

### Questao 59
Um bucket de 4 PB recebe 2 TB por semana em objetos de 40 KB a 900 MB, e 70% deles nao sao lidos ha mais de 60 dias. A empresa nao consegue prever quais objetos ficaram frios nem manter regra de ciclo de vida por pasta. Qual opcao reduz o custo sem classificar objeto por objeto?

A) Aplicar uma regra de ciclo de vida que mova para o Glacier Deep Archive qualquer objeto com 30 dias
B) Criar buckets separados por tipo de acesso, com prefixo por pasta e lifecycle escolhido em cada bucket
C) Habilitar compressao por objeto no upload e reduzir o numero de objetos guardados no bucket
D) Ativar o Intelligent-Tiering, com fee de monitoramento por 1.000 objetos e tiers mais baratos por acesso raro

**Resposta: D**
**Explicacao:** (D) acerta: o Intelligent-Tiering classifica sozinho o padrao de acesso de cada objeto e o move para o tier de acesso raro sem trocar a classe do bucket, com fee de monitoramento por mil objetos; e a unica das quatro que dispensa decisao manual. (B) a separacao manual e o que o servico substitui, e a empresa nao consegue prever. (C) compressao ajuda no tamanho, nao na classe. (A) 30 dias mandaria para arquivo profundo ate objetos lidos todo dia.

---

### Questao 60
Uma tabela de pedidos opera em on-demand e saltou para USD 4.900 no mes, com picos de 90.000 leituras por segundo por 4 minutos, duas vezes ao dia. O time quer conter o gasto sem perder disponibilidade. Qual configuracao entrega os dois?

A) Migrar para provisioned com 1.000 read units fixas, aceitando throttling nos picos de 4 minutos
B) Manter a base on-demand e aplicar um piso provisioned de 1.000 unidades com auto scaling e teto de 20.000
C) Migrar para provisioned com 90.000 read units, pagando o maximo do dia durante todos os meses
D) Manter on-demand e agrupar as leituras em chamadas de ate 100 itens, reduzindo o numero de requisicoes

**Resposta: B**
**Explicacao:** (B) acerta: o auto scaling sobre provisioned com piso e teto mantem o gasto perto das 1.000 unidades nas 22 h de silencio e ainda deixa o servico atender os picos de 4 minutos sem throttling, que e o que faltava. (A) 1.000 unidades fixas estouram o limite de 90.000 por segundo. (C) 90.000 unidades o mes inteiro custam bem mais que a media que o time gasta. (D) agrupar leituras reduz o numero de chamadas, nao a unidade cobrada.

---

### Questao 61
Uma funcao de redimensionamento de imagem roda em 1.536 MB e processa 3.000 imagens por dia em 12 s cada. Ao dobrar a memoria para 3.072 MB o tempo caiu para 7 s, mas a conta de Lambda subiu 17%. Qual e a conta correta antes de decidir?

A) A memoria define a vCPU, entao subir para 3.072 MB dobra a vCPU e o custo por imagem cai pela metade
B) O tempo de wall clock e o que e cobrado, entao 7 s por imagem tem de custar menos do que 12 s
C) O preco e GB-segundo, e 3.072 MB por 7 s da 21,5 GB-s contra 18,4 GB-s de 1.536 MB por 12 s
D) O aumento vem do numero de inicializacoes a frio, e o time deveria medir isso antes de mexer na memoria

**Resposta: C**
**Explicacao:** (C) acerta: o Lambda cobra GB-segundo, e 1.536 MB por 12 s da 18,4 GB-s enquanto 3.072 MB por 7 s da 21,5 GB-s; ganhar velocidade assim custa mais, e a memoria otima de cada funcao vem de medir duration e custo por execucao antes de fixar. (A) a vCPU sobe, mas memoria por tempo e o fator de preco. (B) o tempo de wall clock e o tempo total, nao a unidade cobrada. (D) cold start e um item de latencia e nao explica o aumento de GB-s.

---

### Questao 62
Uma empresa tem 18 Reserved Instances padrao de 1 ano em m6i.xlarge, todas em uma regiao, e 90% do gasto esta nessas Instances. O time Financeiro quer converter tudo para Savings Plan antes do proximo ciclo. Qual avaliacao e a correta?

A) A conversao e vantajosa, porque o Compute Savings Plan tem desconto maior que a Reserved Instance padrao
B) A conversao so compensa se a empresa aceitar 3 anos de compromisso, porque o plano padrao tem 1 ano e o flexivel tem 3
C) A conversao nao compensa, porque a Instance Savings Plan e mais barata e o Compute Savings Plan e o plano mais caro
D) A conversao depende da Instance Savings Plan, que e mais barata por unidade mas so cobre familia, tamanho e regiao

**Resposta: D**
**Explicacao:** (D) acerta: a Instance Savings Plan tem o maior desconto por unidade, porem so vale para a familia, o tamanho e a regiao fixados; com 90% do gasto em Instances, o desconto do plano flexivel nao vira economia real e a decisao depende dos 10% restantes. (A) o plano flexivel e mais caro por unidade, entao a frase esta invertida. (B) o Compute Savings Plan padrao tem 1 ano tambem. (C) e verdade, mas so vale se os 90% permanecerem em Instances.

---

### Questao 63
O banco legado roda em 4 r6i.4xlarge, com 64 vCPU e 4 sockets, e a licenca Oracle, cobrada por socket e por nucleo, responde por 30% da fatura mensal. O DBA quer reduzir o custo total sem perder vCPU. Qual e a leitura correta?

A) O custo total cai nos dois componentes, porque 2 r6i.8xlarge entregam os mesmos 64 vCPU usando metade dos sockets
B) O custo total nao muda, porque a licenca e um contrato externo e o provedor nao reflete o numero de sockets
C) O custo da licenca dobra, porque a memoria por socket e o que define o preco e so um tipo de instancia usa socket unico
D) O custo cai so na conta de instancia, porque a Oracle cobra a licenca por nucleo e ignora a distribuicao em sockets

**Resposta: A**
**Explicacao:** (A) acerta: a Oracle mede a licenca por socket e por nucleo, entao passar de 4 sockets para 2 mantendo os mesmos 64 vCPU corta a parcela de licenca pela metade; o preco por vCPU e parecido entre r6i.4xlarge e r6i.8xlarge, entao a fatura total cai. (B) o contrato e externo, mas o desenho e interno e reduzir sockets vale. (C) memoria por socket nao define o preco da licenca. (D) socket e uma das unidades de medicao e nao pode ser ignorado.

---

### Questao 64
Um job noturno extrai 30 TB de um RDS Aurora em us-east-1 e grava o dump em um bucket S3 da mesma regiao, mas o job roda em um container ECS em subnet publica, sai pela internet e volta para o endpoint publico do S3. A transferencia soma USD 4.100 por mes e o dump diario e obrigatorio. Qual mudanca zera esse custo?

A) Comprimir o dump com gzip antes de gravar, reduzindo o volume trafegado em cerca de 70%
B) Gravar com a CLI apontada para o endpoint regional e reduzir o multipart de 8 MB para 5 MB
C) Mover o job para subnet privada com VPC endpoint do tipo gateway do S3 e escrever pelo SDK autenticado
D) Trocar o S3 por um EFS montado na VPC, que nao cobra transferencia de saida para o cliente

**Resposta: C**
**Explicacao:** (C) acerta: trafego entre uma instancia dentro da VPC e o S3 na mesma regiao, pelo endpoint gateway, nao conta como transferencia de saida para a internet; sair da subnet publica e voltar pelo IP publico e o que gerava os USD 4.100. (A) compressao reduz bytes, nao a tarifa do caminho percorrido. (B) o endpoint regional e o mesmo servico e o multipart afeta performance, nao preco. (D) EFS cobra por dados gravados e por ponto de montagem.

---

### Questao 65
A diretoria corta o orcamento de infraestrutura de USD 180.000 para USD 126.000 por mes e proibe qualquer aumento no prazo de entrega. Onde esta a reducao de 30% com menor risco para o negocio?

A) Cortar 30% das instancias On-Demand e manter as Reserved Instances, aceitando indisponibilidade nos horarios de pico
B) Mover batch e workers tolerantes a interrupcao para Spot e fazer rightsizing do que roda as 24 horas por dia
C) Renegociar Savings Plans de 3 anos com pagamento antecipado total, que reduz o preco unitario do compromisso
D) Reduzir de 3 para 2 AZs em todos os servicos com estado, cortando redundancia e transferencia entre AZs

**Resposta: B**
**Explicacao:** (B) acerta: o corte precisa vir dos dois custos que dominam a fatura, preco de hora e desperdicio, e nao do desenho dos servicos com estado; Spot com unidade de trabalho pequena e checkpoint entrega a reducao sem mexer no prazo nem na disponibilidade. (A) cortar On-Demand derruba a capacidade onde o contrato e testado. (C) compromisso de 3 anos trava o orcamento e nao reduz o volume. (D) 2 AZs nao mexem no preco por hora.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**
