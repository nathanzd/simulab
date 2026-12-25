# AWS Certified Solutions Architect - Simulado 05 (SAA-C03)
## Total: 65 Questões | Tempo Recomendado: 130 minutos

---

## DOMÍNIO 1: Design Secure Architectures (30%)

### Questão 01
Uma empresa com 6.500 colaboradores usa o Azure AD como provedor de identidade e hoje cria usuários do IAM com chaves de acesso em 40 contas-membro da organização. A meta é permitir login único no console sem credencial de longa duração. Qual arquitetura atende com menor esforço operacional?

A) Cadastrar os 6.500 colaboradores como usuários do IAM e trocar a senha de cada um a cada 90 dias
B) Publicar o Azure AD como provedor SAML 2.0 no IAM e federar o acesso ao console por uma trust policy
C) Criar uma role por grupo de usuário com trust de AssumeRole e guardar as chaves no Parameter Store
D) Publicar um API Gateway na frente do console e validar a chamada com o JWT emitido pelo Azure AD

**Resposta: B**
**Explicação:** A alternativa correta é (B). O IAM aceita SAML 2.0 como provedor federado, e a trust policy da role passa a confiar nas asserções assinadas do IdP: o login entra no console e a credencial continua temporária. (A) conserva 6.500 identidades e 40 contas para sincronizar, que é o problema original. (C) devolve a tarefa de guardar segredo, o oposto de federar. (D) O console não é publicado atrás de gateway, e um JWT só vale onde existe recurso que o valide.

---

### Questão 02
O pipeline de integração contínua roda em um provedor de CI de terceiros, dentro de uma conta AWS de produção, e hoje recebe uma access key de longa duração guardada no cofre do provedor. A política da empresa proíbe chave estática. Como a federação resolve isso?

A) Cadastrar o provedor de CI como usuário do IAM e rotacionar a access key a cada 30 dias pelo cofre do provedor
B) Publicar o provedor de CI como provedor SAML 2.0 e assinar os jobs com um token de sessão do console
C) Criar uma role com trust de Service e entregar a credencial do pipeline por referência dinâmica
D) Registrar o provedor de CI como provedor OIDC e validar issuer e audience na trust policy

**Resposta: D**
**Explicação:** A alternativa correta é (D). Com OIDC o provedor emite um token assinado para a audience da conta, e a trust policy confere issuer e audience: o pipeline recebe credencial temporária e nenhuma chave estática é criada. (A) A chave continua existindo, que é o que a política proíbe. (B) SAML 2.0 serve para federar pessoas ao console, não um pipeline de CI. (C) trust de Service exige que um serviço da AWS assuma a role, o que não é o provedor externo.

---

### Questão 03
Depois de migrar 40 contas para o IAM Identity Center, sobraram 3.200 usuários do IAM criados por uma plataforma de CRM, um por cliente. Qual é a leitura correta sobre o que o Identity Center substitui?

A) Ele substitui o usuário do IAM e a chave de longa duração, com roles criadas na conta de destino e credencial temporária
B) Ele substitui as policies de recurso, permitindo negar acesso a um bucket por atributo do usuário
C) Ele substitui o provedor de identidade, que passa a ser a fonte única de autenticação com senha gerenciada
D) Ele substitui as service-linked roles, que passam a ser criadas e gerenciadas pelo console do Identity Center

**Resposta: A**
**Explicação:** A alternativa correta é (A). O Identity Center substitui identidade distribuída dentro da conta por identidade federada no IdP: o login cria uma role na conta de destino, com sessão temporária e sem access key. (B) quem nega por atributo continua sendo a policy de recurso ou a SCP. (C) O provedor externo segue autenticando, e senha gerenciada é opcional. (D) A função vinculada ao serviço é criada pela AWS para cada serviço, não do Identity Center.

---

### Questão 04
A organização tem 310 contas e a conta de cobrança é a mesma conta de gerenciamento. Um time pediu para hospedar nessa conta o portal interno de Pricing, que hoje roda em 6 instâncias EC2. Qual recomendação de arquitetura atende às duas restrições?

A) Manter o portal na conta de gerenciamento e anexar a ela uma SCP que libere s3, ec2 e iam
B) Criar a organização com a conta de cobrança separada da conta de gerenciamento e manter o portal na antiga
C) Manter a conta de gerenciamento só para Governança, Organizations e cobrança, e usar uma conta-membro
D) Mover o portal para uma conta-membro e criar uma SCP de exceção que libere o uso de EC2 nessa conta

**Resposta: C**
**Explicação:** A alternativa correta é (C). A conta de gerenciamento concentra governança, Organizations e pagamento; o workload vai para uma conta-membro, isolado do escopo de governança e com ciclo de vida próprio. (A) SCP não concede instância: ela apenas limita o que a conta pode fazer. (B) separar cobrança de gerenciamento é válido, mas deixa o portal onde ele não deveria estar. (D) SCP de exceção é um paliativo, porque o problema é o local da carga, não a permissão.

---

### Questão 05
Uma OU nova tem 40 contas. O time de governança anexa uma SCP com Allow para s3 e sts e nenhuma NotAction, esperando que isso libere as duas ações. No teste, o usuário continua recebendo AccessDenied. Qual é o comportamento correto de uma SCP?

A) A SCP só é avaliada depois que a conta assina o termo de uso de cada serviço novo liberado
B) A SCP atua como teto: um Allow não concede nada, e a permissão vem da policy de identidade ou de recurso
C) A SCP é somada a policy de identidade, e as ações permitidas pela SCP ficam liberadas para todos
D) A SCP não alcança contas criadas antes da anexação, que precisam de adesão explícita a política

**Resposta: B**
**Explicação:** A alternativa correta é (B). A SCP é um limite superior e não cria permissão: o Allow dela só evita que um teto mais restrito bloqueie, e o acesso continua dependendo da política de identidade ou de recurso. (A) A assinatura de termo e do serviço, não dá conta. (C) não é union: e intersecção com identidade e recurso, e Deny explícito vence em qualquer camada. (D) vale para todas as contas sob a OU, criadas antes ou depois.

---

### Questão 06
Um contractor tem uma role de SSO com AdministratorAccess na conta de auditoria, mas a empresa quer limitar o efeito a s3:GetObject e s3:ListBucket em um único bucket, por 90 dias. Onde a restrição deve ser escrita?

A) Em uma SCP na conta, negando s3:PutObject e s3:DeleteObject em todos os buckets da organização
B) Em uma key policy de CMK, permitindo apenas GetObject para o ARN do contractor na conta de auditoria
C) Em uma policy de recurso do bucket, negando o contractor e liberando leitura por um principal de serviço
D) Em uma permissions boundary anexada à role, com as duas ações e o ARN do bucket com o prefixo de objeto

**Resposta: D**
**Explicação:** A alternativa correta é (D). A permissions boundary limita o teto de qualquer identidade que a carrega, e o efeito final é a intersecção dela com a policy de identidade. (A) A SCP valeria para as 40 contas, não só para esse contractor. (B) A key policy trata de cifragem, e não dá leitura do objeto. (C) negar o contractor no bucket até resolve, mas a policy de identidade continua dando administratoraccess a ele.

---

### Questão 07
Um sistema assume uma role em conta de terceiro para descompactar um arquivo. A permissions boundary permite sts:AssumeRole e s3:GetObject, a SCP da OU proíbe AssumeRole quando o principal vem de fora da organização, e a policy de identidade tem a ação. A sessão nem chega a ser criada. Qual é a leitura correta?

A) A ordem e SCP, boundary e identidade, e o Deny explícito da SCP impede até a criação da sessão
B) O Deny da SCP só vale depois que a sessão existe, porque a policy de recurso é avaliada por último
C) A permissions boundary é a única camada que pode negar a criação da sessão, porque vem antes da SCP
D) A sessão é criada sem credencial válida, e a primeira chamada de API devolve AccessDenied ao usuário

**Resposta: A**
**Explicação:** A alternativa correta é (A). A avaliação vai de fora para dentro: SCP, boundary, identidade e recurso. O Deny explícito vence em qualquer camada, e o Implicit Deny impede a criação da sessão, a não ser que a trust policy ou uma policy de recurso tragam Allow para AssumeRole. (B) O Deny da SCP é avaliado antes de qualquer recurso. (C) A boundary não precede a SCP. (D) A falha na criação devolve erro na própria chamada AssumeRole.

---

### Questão 08
A conta 111122223333 concedeu leitura no repositório privado de contêiner para o ARN de uma role da conta 444455556666. O time de segurança quer o inventário de tudo que a conta 111122223333 expõe a terceiros. Qual recurso entrega isso?

A) O AWS Config com regra de compliance que procura a tag pública nos repositórios de contêiner da conta
B) O CloudTrail com consulta de eventos de API de políticas anexadas nos últimos 30 dias
C) O IAM Access Analyzer com um analisador externo configurado na própria conta
D) O AWS Organizations com uma SCP de negação de tag pública anexada a toda a organização

**Resposta: C**
**Explicação:** A alternativa correta é (C). O analisador externo do IAM Access Analyzer lista os recursos da conta cuja policy de recurso permite acesso a principal de outra conta ou público, e passa a recusar novos grants enquanto o finding existir. (A) O Config verifica tags, não quem tem acesso. (B) O CloudTrail mostra o que foi executado, não o que está exposto. (D) SCP age antes do recurso e não gera inventário de exposição.

---

### Questão 09
A conta tem 640 roles criadas ao longo de 4 anos, das quais 512 não foram assumidas e 47 foram usadas pela última vez há 14 meses. A redução da superfície de credencial foi pedida pelo risco. Qual é a leitura correta do IAM Access Analyzer?

A) Ele apaga as roles não usadas e as access keys das 47 roles antigas ao fim de 30 dias de análise
B) Ele aponta roles sem uso em 90 dias e permissões sem uso, mas a remoção e decisão do administrador
C) Ele aponta apenas service-linked roles, porque roles de aplicação não geram registro de uso no CloudTrail
D) Ele exige que cada role tenha um owner marcado por tag para considerar o uso da identidade

**Resposta: B**
**Explicação:** A alternativa correta é (B). O analisador de acesso não usado gera findings de role e de permissão sem uso nos últimos 90 dias, e o administrador decide o que remover: o serviço reporta e não altera. (A) remoção automática exigiria rotina externa reagindo ao alerta. (C) toda chamada de AssumeRole gera log, de qualquer tipo de role. (D) tag de owner não é requisito do analisador nem muda o que ele mede.

---

### Questão 10
Um desenvolvedor colou uma policy que cita a ação s3:GetObjectVersion, o recurso arn:aws:s3:::relatorios-prod e a variável de condição aws:userid, e o console recusou o envio. Qual verificação o IAM Access Analyzer faz e o que ele não cobre?

A) Ele valida ação, recurso e variáveis de condição antes de anexar, mas não detecta escalação de privilégio
B) Ele valida apenas a sintaxe do JSON e ignora se a ação existe no serviço indicado pelo prefixo do ARN
C) Ele verifica se a policy concede acesso externo e descarta a policy quando o recurso é de outra conta
D) Ele valida a policy depois de anexada e bloqueia o primeiro uso que violar um Deny explícito da organização

**Resposta: A**
**Explicação:** A alternativa correta é (A). A validação de policy checa sintaxe, nome de ação, formato de ARN e variáveis de condição suportadas antes da anexação, e não faz análise de privilégio da identidade. (B) ação inexistente é justamente o que a validação aponta. (C) acesso externo e tema do analisador externo, não dá validação. (D) A validação e prévia, e não existe bloqueio de uso por essa via.

---

### Questão 11
Um deploy criou 3 roles por serviço e por ambiente em 340 contas-membro, e 6 contas estouraram a cota padrão de 1.000 roles do IAM, o que travou a criação de pipelines novos. Qual ação resolve sem esperar aumento de cota?

A) Criar uma SCP de exceção que libere a criação de roles mesmo com a cota estourada na conta
B) Assumir uma role existente e derivar as novas com sts:AssumeRole, contornando o limite por conta
C) Elevar a cota padrão com Service Quotas e aguardar a aprovação antes de voltar a criar roles na conta
D) Consolidar as 3 roles de cada serviço em uma por conta e apagar as que o analisador marcar como não usadas

**Resposta: D**
**Explicação:** A alternativa correta é (D). A cota é contada por conta e não existe contorno: o caminho é reduzir o consumo, com uma role por workload e remoção do que o analisador de acesso não usado marca em 90 dias. (A) SCP limita ações, ela não altera contagem de recurso. (B) AssumeRole cria sessão, não role, então o limite por conta continua. (C) elevar a cota é válido as vezes, mas não elimina o excesso já criado.

---

### Questão 12
A auditoria encontrou um par de access keys na conta raiz criado em 2019, senha compartilhada por três administradores e console sem MFA. Qual conjunto de ações é o correto para a conta raiz?

A) Manter as chaves para integração legado e proteger o console com MFA e alerta de uso das chaves
B) Criar usuários do IAM com AdministratorAccess e desativar a conta raiz assim que o uso das chaves terminar
C) Apagar as chaves raiz, ativar MFA no console e migrar o trabalho para o IAM Identity Center
D) Rotacionar a senha raiz a cada 60 dias e delegar a emissão de access keys ao administrador de suporte

**Resposta: C**
**Explicação:** A alternativa correta é (C). Nenhuma policy do IAM alcança a conta raiz, nem SCP, nem boundary, nem permission set, e por isso o uso dela é um risco sem contenção. Apagar as chaves é aceitável porque integração usa role. (A) manter chaves de 2019 mantém o vetor. (B) migrar para usuários do IAM troca um problema antigo por outro. (D) A conta raiz não tem delegação: ou se usa, ou se desativa.

---

### Questão 13
A política corporativa exige que as contas-membro não usem a conta raiz, mas duas contas legadas de aquisição ainda tem senha ativa. A conta de gerenciamento e a conta de cobrança estão separadas. Qual procedimento atende sem impacto nas contas-membro?

A) Desativar a conta raiz em todas as contas da organização, inclusive na conta de gerenciamento
B) Remover as credenciais da conta raiz das contas-membro, mantendo o acesso por IAM Identity Center
C) Trocar a senha raiz das members e guardar a nova senha em um cofre compartilhado pela equipe
D) Manter a senha ativa e aplicar uma SCP de negação de ação em todos os serviços da organização

**Resposta: B**
**Explicação:** A alternativa correta é (B). As credenciais da conta raiz podem ser removidas nas contas-membro, que seguem operando por IAM Identity Center ou por role assumida. A conta de gerenciamento e a de cobrança exigem credencial raiz ativa. (A) remover a raiz da conta de gerenciamento é o que a organização proíbe. (C) senha em cofre compartilhado é o próprio compartilhamento de credencial. (D) SCP não alcança a conta raiz.

---

### Questão 14
O Auto Scaling precisa criar e encerrar instâncias EC2 e elastic load balancing na conta 555566667777, e isso hoje é feito por uma role IAM customizada com AmazonEC2FullAccess. Qual é a forma recomendada de entregar essas permissões?

A) Substituir a role customizada pela service-linked role do Auto Scaling, que é gerenciada pela AWS
B) Manter a role customizada e anexar um condition que limite o uso da sessão as tags da organização
C) Criar uma role por região e uma por conta, todas com a mesma policy de administração da conta
D) Manter a role customizada e revisar as permissões manualmente a cada trimestre de governança

**Resposta: A**
**Explicação:** A alternativa correta é (A). A service-linked role é criada e gerenciada pela AWS, tem escopo restrito ao serviço e não pode ser editada, o que corta a AmazonEC2FullAccess sem desmontar o desenho. (B) condition sobre sessão não restringe o que a role pode fazer. (C) replicar a policy de administração amplia o problema. (D) revisão manual não evita a janela em que a permissão e maior que o necessário.

---

### Questão 15
A política permite sessão de 12 horas quando existe role chaining. Um processo assume a role Leitura com DurationSeconds de 10.800 e, 7 horas depois, precisa assumir a role Escrita para gravar no bucket. Quanto tempo de sessão a role Escrita pode ter?

A) 12 horas, porque o limite de 12 horas do encadeamento vale a partir de cada AssumeRole isoladamente
B) 3 horas, porque as duas roles somam 12 horas e a primeira consome 9 horas do total do encadeamento
C) 10.800 segundos de novo, porque o segundo AssumeRole reinicia o relógio da duração da sessão
D) 3 horas, porque sem DurationSeconds no segundo AssumeRole vale o que resta da sessão ativa

**Resposta: D**
**Explicação:** A alternativa correta é (D). No encadeamento, o tempo máximo do segundo papel é o que resta da sessão ativa: 10.800 segundos menos as 7 horas já consumidas, algo em torno de 3 horas. (A) O limite de 12 horas e teto do conjunto, não de cada salto. (B) A soma vale para o encadeamento inteiro, e não um saldo a descontar. (C) O relógio não reinicia, porque a segunda role nasce da credencial da primeira.

---

### Questão 16
Uma role de integração criada para o time de cobrança tem na trust policy o bloco de principal com o asterisco para o tipo AWS, e a policy de identidade anexada concede sts:AssumeRole a seis pessoas. Qual é o risco é a correção?

A) Não há risco relevante, porque uma policy de identidade vazia impede qualquer terceiro de assumir a role
B) O risco é baixo, porque o serviço já limita quais contas podem assumir uma role com esse bloco de confiança
C) Com o asterisco, qualquer conta assume a role, e a correção é usar o ARN do principal ou uma condição de origem
D) Com o asterisco, a role pode ser assumida por terceiros, e a correção é publicar a trust policy em vez do ARN

**Resposta: C**
**Explicação:** A alternativa correta é (C). Confiar em todos os principais do tipo AWS permite que a função seja assumida por qualquer conta, que chega até a sessão com as permissões da role: é o padrão de acesso indireto. (A) policy de identidade vazia não protege, apenas não concede do lado de quem assume. (B) O tipo Service e outro principal e não restringe a entrada. (D) O conserto e restringir o ARN, com condição de origem quando necessário.

---

### Questão 17
A policy de identidade do usuário de BI concede s3:GetObject no recurso arn:aws:s3:::relatorios-financeiros, e o usuário recebe AccessDenied em todos os objetos do bucket. O nome do bucket está certo. Qual é o ajuste?

A) Trocar s3:GetObject por s3:GetObjectAttribute, que é a ação correta para ler o conteúdo do objeto
B) Acrescentar o prefixo de recurso, usando arn:aws:s3:::relatorios-financeiros/* na ação de leitura
C) Corrigir a região do ARN do recurso, porque o ARN sem região aponta para us-east-1 por padrão
D) Mover a declaração para a policy de recurso do bucket, mantendo o ARN do objeto fora do escopo

**Resposta: B**
**Explicação:** A alternativa correta é (B). No S3 o ARN do bucket sem barra alcança o próprio bucket, usado por ações como ListBucket, enquanto os objetos vivem no caminho com o prefixo /*. (A) GetObjectAttribute devolve atributo, não conteúdo. (C) O ARN de recurso do S3 não carrega região, o que torna essa troca inválida. (D) escrever no recurso é válido, mas o padrão do ARN continua sendo o mesmo.

---

### Questão 18
Uma fila SQS na conta 777788889999 tem policy permitindo SQS:SendMessage para a role da conta 111122223333. A role existe, o ARN está correto e o horário das duas contas está em UTC. A mensagem não chega ao consumidor. O que falta?

A) Uma policy de identidade na conta 111122223333 concedendo sqs:SendMessage para aquela role
B) Uma ACL na fila liberando a conta 111122223333, já que a policy de recurso foi criada
C) Um interface endpoint de SQS na VPC da conta que envia, para alcançar a fila pelo nome
D) Um segundo ARN na trust policy da role, com o nome da conta e o nome da região da fila

**Resposta: A**
**Explicação:** A alternativa correta é (A). Entre contas, a policy de recurso da fila autoriza o lado do recurso e a policy de identidade autoriza o lado de quem chama; faltar uma das duas da AccessDenied mesmo com a outra perfeita. (B) ACL de SQS foi removido, o controle é a política. (C) interface endpoint resolve rota, não autorização. (D) trust policy vale para assumir role, não para enviar mensagem a uma fila.

---

### Questão 19
A área de dados precisa de s3:GetObject, s3:PutObject e s3:ListBucket no prefixo arn:aws:s3:::dados-brutos/ingestao/, e a policy criada concede s3:* nesse mesmo prefixo. Qual é a leitura correta sobre esse escopo?

A) O wildcard de ação é seguro no escopo, porque o prefixo já restringe o conjunto de objetos alcançados
B) O prefixo não restringe nada sem um condition, então a policy dá acesso a todos os buckets da conta
C) O wildcard de ação só é aceito quando o recurso é o ARN do bucket, e não funciona com prefixo de objeto
D) O wildcard de ação também concede s3:DeleteObject e s3:PutObjectAcl, que o requisito não pede

**Resposta: D**
**Explicação:** A alternativa correta é (D). s3:* vale para todas as ações do serviço no recurso, e como o prefixo de objeto cobre tudo dentro dele, apagar objeto e mexer em ACL entram no escopo sem necessidade. (A) O prefixo limita o objeto, não a ação. (B) sem condition o ARN do recurso já é o limite, e não a conta inteira. (C) O wildcard vale com ARN de bucket ou de objeto, só muda o alcance.

---

## DOMÍNIO 2: Design Resilient Architectures (26%)

### Questão 20
A API de preços tem 240.000 leituras por minuto e 6.000 escritas por minuto em um catálogo de 900.000 SKUs, e nenhuma instância de leitura pode servir preço antigo depois do commit da escrita. Qual padrão de cache atende?

A) Cache-aside, em que a aplicação lê do cache e carrega do banco quando a chave não existe
B) Read-through, em que o próprio cache busca no banco quando a chave não existe
C) Write-through, em que cada escrita atualiza cache e banco antes de responder ao cliente
D) Write-back, em que a escrita só chega ao cache e o banco é atualizado em lote

**Resposta: C**
**Explicação:** A alternativa correta é (C). No write-through a escrita alcança cache e banco antes da resposta, então nenhuma leitura posterior encontra o valor anterior, que é o requisito do cenário. (A) no cache-aside existe janela entre o commit e a próxima invalidação em que o dado velho é servido. (B) read-through só padroniza a leitura, e não controla a escrita. (D) write-back consolida a gravação e aumenta a janela de inconsistência.

---

### Questão 21
A plataforma de sessão guarda 45 GB em cache, precisa de cifragem em transit, de replicação com failover em menos de 30 segundos e de memória máxima de 512 MB por item. Qual motor atende os três requisitos?

A) ElastiCache para Redis, com replicação automática, TLS, estruturas de dados e limite de 512 MB por item
B) ElastiCache para Memcached, com 6 nós de 8 GB e um health check de 15 segundos no ALB
C) ElastiCache para Redis, em cluster mode desabilitado e um nó de 64 GB, sem replicação configurada
D) DAX sobre DynamoDB, com TTL de 1 hora e uma tabela de sessão com a mesma chave de partição

**Resposta: A**
**Explicação:** A alternativa correta é (A). O Redis entrega replicação com promoção automática, TLS e valores de 512 MB, capacidades que o Memcached não tem. (B) O Memcached entrega vários nos, mas a tolerância a falha vem do ALB e item grande não cabe. (C) Um nó de 64 GB perde a folga sobre os 45 GB e sem replicação não há failover. (D) O DAX resolve leitura repetida, não sessão de 45 GB com failover.

---

### Questão 22
O cache de leitura de um portal de notícias guarda 32 GB, o limite por no Memcached é de 100 GB, e 96% das requisições são de leitura. O time quer disponibilidade sem mexer no código, que usa apenas GET e SET. Qual configuração atende?

A) Cluster mode habilitado com 8 shards, o que obriga o cliente a suportar redirecionamento de hash
B) Cluster mode desabilitado, um nó de 64 GB com failover automático e snapshots diários
C) Cluster mode habilitado com 3 shards e 1 réplica por shard, para reduzir o custo de memória
D) Cluster mode desabilitado, 3 nós de 32 GB com hash consistente feito pelo próprio cliente

**Resposta: B**
**Explicação:** A alternativa correta é (B). Com 32 GB dentro do limite de 100 GB, o particionamento é desnecessário: um nó maior, com replicação e failover automático, entrega disponibilidade e não exige mudança no cliente. (A) O cluster mode só se paga quando a memória de um nó não alcança o conjunto, e traz redirecionamento para o código. (C) 3 shards para 32 GB e custo sem ganho. (D) três nos sem particionamento não escalam memória nem dão failover.

---

### Questão 23
O cluster Redis fica indisponível por 4 minutos durante um patch de segurança, e a API hoje devolve erro 500 quando o cache falha. O requisito é continuar no serviço com 60 requisições por segundo vindas do banco. Qual arquitetura atende?

A) Espelhar o cache em uma segunda região e repetir a leitura no recurso remoto quando o cluster local falhar
B) Reduzir o TTL de 6 horas para 2 minutos, para que a próxima leitura já nasça no cluster novo
C) Levantar um segundo cluster e um ALB, alternando o peso do pool que aparece como unhealthy
D) Tratar a falha do cache como cache miss, com timeout curto no cliente e leitura direta no banco

**Resposta: D**
**Explicação:** A alternativa correta é (D). O cache e aceleração e não fonte de verdade: se o cliente trata erro de cache como miss, com timeout curto, a leitura vai ao banco e a API continua servindo. (A) cache replicado entre regiões custa caro e ainda depende do cluster local estar sadio. (B) TTL curto não recupera um cluster fora do ar. (C) O ALB não decide falha de pool no cache, e a leitura direta pode estourar o banco.

---

### Questão 24
Um catálogo de 2 milhões de itens tem 3% de alteração por hora. O negócio aceita que o usuário veja a versão anterior do produto por 20 segundos e não aceita 5 minutos de defasagem. Qual configuração entrega o requisito?

A) TTL de 6 horas com invalidação por job noturno, para evitar o pico de consultas no horário comercial
B) TTL de 5 minutos e nenhuma invalidação, porque 5 minutos são o mínimo aceitável do negócio
C) TTL de 15 a 20 segundos, com a escrita da aplicação invalidando a chave do item alterado
D) Sem TTL, deixando a chave expirar por política de memória do cache quando houver pressão

**Resposta: C**
**Explicação:** A alternativa correta é (C). Com 20 segundos de tolerância, um TTL nessa faixa é a saída: o pior caso de dado velho fica dentro da janela, e a invalidação na escrita reduz a janela a quase zero. (A) 6 horas estoura o limite de 20 segundos. (B) 5 minutos e 15 vezes a tolerância combinada. (D) sem TTL o dado antigo só sai por pressão de memória, quando não há garantia de prazo.

---

### Questão 25
A API de cobrança recebe 1.200 POST por segundo e o cliente reenvia a mesma requisição quando o timeout de 8 segundos vence, o que gerou 340 cobranças duplicadas no mês. Qual arquitetura elimina a duplicidade?

A) Gravar a chave enviada pelo cliente com escrita condicional e devolver a resposta original no reenvio
B) Validar o cartão a cada reenvio e recusar a requisição que chegar dentro da janela de 8 segundos
C) Reduzir o timeout do balanceador para 3 segundos, para que o cliente receba erro antes de desistir
D) Gravar a chave no cache com TTL de 1 hora, sem gravar no banco, e devolver a resposta nova a cada chamada

**Resposta: A**
**Explicação:** A alternativa correta é (A). A chave de idempotência torna o reenvio reconhecível: a escrita condicional falha no segundo registro e a API devolve o resultado já gravado em vez de cobrar de novo. (B) recusar o reenvio faz o cliente perder a confirmação do primeiro processamento. (C) encurtar o timeout multiplica os reenvios, que é a causa do problema. (D) chave só no cache perde a garantia quando a entrada expira ou o cache reinicia.

---

### Questão 26
Uma fila de telemetria tem 400 consumidores ECS que chamam uma API de terceiro com limite de 60 requisições por segundo. Quando a API responde 503, os 400 tentam de novo em 1 segundo, no mesmo segundo, sem parar. Qual ajuste resolve?

A) Fixar o intervalo de 1 segundo entre tentativas, reduzindo o número de retries para 3 por consumidor
B) Calcular a espera a partir de um expoente com teto de 900 segundos, somando um valor aleatório a cada rodada
C) Mover a chamada para uma Lambda com concorrência reservada de 50, mantendo a espera fixa no consumidor
D) Reduzir o número de consumidores de 400 para 60, para que o total fique igual ao limite da API

**Resposta: B**
**Explicação:** A alternativa correta é (B). O backoff exponencial com jitter espalha as 400 reações, que sem o componente aleatório voltariam a colidir no mesmo segundo; o teto de 900 segundos limita a espera. (A) O intervalo fixo mantém o sincronismo dos 400 clientes. (C) A concorrência reservada recusa excedente sem corrigir o desenho do retry. (D) cortar consumidores para 60 atrasa todo o processamento em quase 7 vezes.

---

### Questão 27
A API de cotação do parceiro interno responde 503 há 9 minutos e cada chamada da loja demora 30 segundos para falhar. As 60 instâncias de frontend seguram conexão e thread esperando, e o endpoint deixou de atender. Qual arquitetura recupera o serviço?

A) Aumentar o timeout de 30 para 60 segundos, dando mais tempo para o parceiro responder antes de desistir
B) Reproduzir a chamada em uma segunda região, mantendo o cliente esperando a resposta do parceiro original
C) Trocar a chamada síncrona por um EventBridge com fila SQS, empurrando o resultado para a API quando chegar
D) Adicionar um circuit breaker que abre após falhas seguidas, falhando rápido e liberando as 60 instâncias

**Resposta: D**
**Explicação:** A alternativa correta é (D). O circuit breaker abre após um número de falhas, faz a chamada falhar em milissegundos e devolve capacidade as instâncias, em vez de mantê-las presas no timeout de 30 segundos. (A) 60 segundos piora o acúmulo. (B) A região secundária depende do mesmo parceiro. (C) assíncrono muda o contrato da API e não libera o que já está travado.

---

### Questão 28
Um worker processa lotes de 500 arquivos e grava o status do lote em uma tabela. Ele falha depois de gravar 380 status, reinicia e reler o lote inteiro, e o time viu 120 arquivos reprocessados sem necessidade. Qual arquitetura torna o reprocessamento inofensivo?

A) Ler os 500 arquivos em paralelo com 500 threads, reduzindo a janela entre a falha e o reinício
B) Reduzir o lote para 50 arquivos, para que a falha ocorra antes de qualquer status ser gravado
C) Gravar o status de cada arquivo com escrita condicional, tratando arquivo já concluído como sucesso
D) Guardar o lote em uma fila FIFO, para que o reinício do worker reprocesse na mesma ordem

**Resposta: C**
**Explicação:** A alternativa correta é (C). A escrita condicional por arquivo torna o estado observável: o que já consta como concluído é aceito como sucesso no reenvio, e o worker para nos 120 restantes. (A) mais paralelismo aumenta a janela de trabalho perdido. (B) lote menor não elimina a reentrega, só muda o tamanho dela. (D) FIFO garante ordem, e não impede o efeito duplicado.

---

### Questão 29
Uma fila FIFO processa 180 mensagens por segundo de um marketplace. Duas integrações enviam o mesmo pedido dentro de 3 minutos, uma com o campo de observação preenchido e outra sem, e o cliente foi cobrado duas vezes. Qual ajuste resolve?

A) Usar MessageDeduplicationId com o identificador do pedido nas duas integrações e uma DLQ com redrive
B) Habilitar ContentBasedDeduplication, que compara o corpo inteiro e descarta a mensagem repetida
C) Aumentar a janela de deduplicação de 5 para 15 minutos, sem mexer no conteúdo enviado pelas integrações
D) Consumir a fila com ReceiveRequestWaitTimeSeconds no máximo e um único consumidor, na ordem da fila

**Resposta: A**
**Explicação:** A alternativa correta é (A). Com MessageDeduplicationId, as duas integrações enviam o identificador do pedido e a segunda é deduplicada na janela de 5 minutos, com a DLQ retendo o que falhar. (B) ContentBasedDeduplication compara o corpo, e os corpos são diferentes por causa do campo de observação. (C) 5 minutos é o limite do serviço, e o problema está no identificador enviado. (D) espera longa e consumidor único reduzem a taxa, sem impedir a duplicidade.

---

### Questão 30
Uma fila SQS standard recebe 12.000 mensagens por minuto e cada mensagem leva 4 minutos para ser processada. O consumidor usa o valor padrão de 30 segundos e o time observa 8% das mensagens sendo processadas duas vezes. Qual é a causa é a correção?

A) A fila repete entrega por natureza, e a correção é migrar o produtor para a variação FIFO da fila
B) O timeout de visibilidade padrão expira antes do processamento terminar, e a correção é estendê-lo com ChangeMessageVisibility
C) O consumidor confirma a mensagem antes de gravar o resultado, e a correção é confirmar só depois de gravar
D) O DLQ da fila está com maxReceiveCount igual a 1, e a correção é elevar esse valor para 20

**Resposta: B**
**Explicação:** A alternativa correta é (B). Com 4 minutos de processamento e 30 segundos de visibilidade, a mensagem volta a aparecer enquanto ainda está sendo tratada, e estender a visibilidade cobre o caso. (A) A standard pode repetir entrega, mas a causa aqui é o relógio curto. (C) confirmar cedo piora o problema, e a falha descrita é de tempo, não de ordem. (D) maxReceiveCount alto segura a mensagem, não evita a reentrega antes do fim.

---

### Questão 31
A fila recebe 260.000 mensagens por hora no fechamento da folha e o consumidor processa 5.000 por hora, com 30 microsserviços idênticos. não há orçamento para mais consumidor e nenhuma mensagem pode ser perdida. Qual arquitetura sustenta o atraso acumulado?

A) Trocar a fila por uma topic SNS, para que os 30 microsserviços recebam cópia e o atraso caia pelo paralelismo
B) Reduzir o processamento para 1.000 mensagens por hora, para que a fila não acumule e o consumo acompanhe a entrada
C) Elevar o desired count do serviço ECS de 30 para 260, um consumidor por mensagem, zerando a fila em 1 hora
D) Manter a fila como amortecedor, com visibilidade de 12 horas, e deixar o atraso crescer enquanto a capacidade permanece

**Resposta: D**
**Explicação:** A alternativa correta é (D). A fila é o amortecedor: com 260 mil de entrada e 5 mil de consumo, a folga de 255 mil por hora é o que impede a perda, e a visibilidade de 12 horas cobre o processamento longo. (A) SNS multiplica entregas e não aumenta a capacidade de consumo. (B) reduzir o consumo agrava o backlog. (C) 260 tarefas para 5 mil por hora muda conta e arquitetura, e não cabe no orçamento dado.

---

### Questão 32
Um serviço ECS Fargate tem desired count 6 em 3 subnets privadas de 3 AZs, atrás de um ALB. Uma AZ inteira perde conectividade com o ALB por 14 minutos. O que o serviço faz e o que muda para o resto do desenho?

A) O ALB para de enviar tráfego para a AZ afetada e o ECS mantém as 6 tarefas agendadas, sem realocar
B) O ECS realoca as 6 tarefas nas 2 AZs restantes, e o serviço continua inteiro, sem a redundância da 3 zona
C) O ALB redistribui as 6 tarefas entre as 2 AZs livres e o ECS sobe o desired count de 6 para 9
D) O ECS derruba o desired count de 6 para 4 e mantém as 4 tarefas Distributed nas 2 AZs que restam

**Resposta: B**
**Explicação:** A alternativa correta é (B). O ALB marca os alvos da AZ sem conectividade como unhealthy e o service scheduler repõe tarefas até o desired count, o que concentra as 6 nas 2 AZs restantes: o serviço continua de pe e perde a diversidade de zona. (A) manter tarefas sem rota deixaria parte do serviço inútil. (C) O ALB não move tarefas e o desired count não sobe sozinho. (D) O serviço não reduz o desired count, e autoscaling só reage a métricas como CPU.

---

### Questão 33
Um node group gerenciado do EKS tem subnets em 3 AZs, e 31 dos 60 nós acabaram em uma única AZ porque o agendador preencheu a primeira. As 900 réplicas de um serviço seguem essa distribuição. Qual ajuste corrige o problema?

A) Definir no Deployment uma topologySpreadConstraint com maxSkew igual a 1 e minDomains igual a 3
B) Marcar os nós com a taint da AZ, para que o pod seja agendado em qualquer uma das 3 zonas
C) Habilitar a distribuição automática de nos, que o EKS faz quando o node group tem subnets em 3 AZs
D) Reduzir o maxPods por nó de 110 para 30, empurrando pods para os nós que estão nas outras AZs

**Resposta: A**
**Explicação:** A alternativa correta é (A). A topologySpreadConstraint com maxSkew 1 e minDomains 3 mantém a diferença de no máximo 1 entre as 3 zonas, e o whenUnsatisfiable DoNotSchedule impede que o agendador preencha a primeira. (B) taint funciona, mas o efeito é o de NoSchedule, sem contar a distribuição. (C) subnets do node group não definem distribuição, o EKS só preenche a capacidade pedida. (D) maxPods limita densidade, não distribuição entre zonas.

---

### Questão 34
O ensaio de resiliência roda de uma conta de caos não produtiva, mas precisa atingir 3 clusters EKS e 2 filas SQS na conta de produção, e o comitê de risco exige o registro do resultado. Qual configuração do AWS Fault Injection Service atende?

A) Executar o experimento na conta de produção com escopo restrito aos 3 clusters, sem dar acesso à conta de caos
B) Criar o experimento na conta de caos com escopo nos ARNs de produção e assumir uma role da conta alvo
C) Criar um experimento em cada conta, com um template por conta, e consolidar os relatórios em um painel
D) Executar o experimento pela CLI do FIS com uma flag de role, apontando para produção sem role criada

**Resposta: B**
**Explicação:** A alternativa correta é (B). Um experimento com alvo em outra conta exige que a conta de caos assuma uma role com permissão de alvo na conta de produção, o que separa os dois lados e mantém o registro do ensaio. (A) rodar direto na produção tira o isolamento de credencial e o controle de quem dispara. (C) Um experimento por conta funciona, mas não é o alvo único que o cenário exige. (D) A CLI usa o mesmo modelo de role, sem flag que dispense o trust.

---

### Questão 35
O RDS PostgreSQL db.r6g.xlarge suporta 2.000 conexões, e a API sobe para 900 instâncias que abrem 100 conexões cada, chegando a 90.000 conexões no pico de 5 minutos. Qual arquitetura absorve o pico?

A) Elevar a instância para db.r6g.4xlarge, que aumenta o max_connections para 8.000 conexões
B) Adicionar um balanceador de camada 7 entre a API e o banco, para limitar o número de sockets abertos
C) Colocar um RDS Proxy na frente do banco, com pool e multiplexação, e folga para as conexões do proxy
D) Trocar o driver para o modo de pool local, obrigando cada instância a manter 100 conexões ociosas

**Resposta: C**
**Explicação:** A alternativa correta é (C). O RDS Proxy multiplexa 90.000 sockets de aplicação em um conjunto pequeno de conexões físicas, com folga reservada para o próprio proxy e para operações de manutenção. (A) subir de classe resolve 8.000 conexões e não 90.000. (B) balanceador não administra o estado das conexões do banco. (D) pool local deixaria o banco com 90 mil conexões ociosas, pior que antes.

---

### Questão 36
O sistema de solicitações usa um broker Amazon MQ ActiveMQ de uma instância em uma única AZ, com a base de dados em outra região. A AZ foi desativada para manutenção programada e 1.200 mensagens em trânsito foram perdidas. Qual arquitetura evita a próxima perda?

A) Aumentar a instância do broker e configurar 12 horas de timeout de retenção de mensagem dentro dele
B) Implantar o broker em active-standby entre duas AZs, com fila morta e reconexão do cliente
C) Migrar as mensagens para o SQS na região secundária e configurar o produtor para escrever nas duas
D) Substituir o ActiveMQ por um broker de código aberto com replicação assíncrona entre as duas AZs

**Resposta: B**
**Explicação:** A alternativa correta é (B). O active-standby entre 2 AZs promove a instância em espera quando a ativa sai, e a fila morta retém o que falhou em vez de descartar. (A) O timeout de retenção fala quando a mensagem expira, não se ela sobrevive a perda da instância. (C) O produtor não escreve em duas filas sem duplicar o consumo, e a migração não é nativa. (D) broker gerenciado é o que a AWS oferece; sair dele traz operação de volta.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**

## DOMÍNIO 3: Design High-Performing Architectures (24%)

### Questão 37
Um time de plataforma roda 40 serviços em ECS e hoje todos usam Fargate. Um deles grava 900 GB de vídeo por dia, precisa de tuning de kernel (net.core.somaxconn e ulimit de file descriptors) e monta um volume persistente. Qual launch type atende esse serviço e o que muda no dimensionamento?

A) Manter Fargate e elevar a memória da task de 4 GB para 16 GB para acomodar o volume de vídeo
B) Migrar para Fargate usando modo privilegiado e 200 GB de armazenamento efêmero na task
C) Migrar o serviço para Lambda com imagem de contêiner e deixar os outros 40 serviços no ECS
D) Rodar esse serviço em EC2 com EBS, mantendo o ECS e escalando o node group por tarefa

**Resposta: D**
**Explicação:** (D) acerta: modo privilegiado, ajuste de sysctl e volume persistente não existem no Fargate, então o serviço precisa de uma instância EC2 gerenciada pelo ECS e o dimensionamento passa a ser do node group e do disco anexado. (A) memória não cria disco nem libera sysctl. (B) modo privilegiado e armazenamento efêmero não são suportados no Fargate. (C) Lambda não oferece volume persistente nem tuning de kernel.

---

### Questão 38
Um service ECS tem desired count 4, distribui as 4 tasks em 3 AZs por placement spread e o target group do ALB tem 60 s de deregistration delay. As 3h da manhã uma task foi encerrada à força por OOM kill. O que o service faz e o que o cliente observa durante o drain?

A) Mantém as 3 tasks restantes e marca a AZ da task perdida como degradada até o próximo deploy
B) Agenda uma task de substituição para voltar ao desired count e mantém a task morta no target group durante o drain
C) Recria a mesma task no mesmo ponto com o image digest anterior, sem mexer no desired count do service
D) Trata a perda como deploy inválido e reverte todo o service para a task definition da versão 2.4

**Resposta: B**
**Explicação:** (B) acerta: o scheduler do ECS trata o desired count como alvo e agenda a substituição, e a task morta só sai do balanceamento quando o drain de 60 s termina, então não há 502 se a requisição durar menos que isso. (A) O padrão do service e recompor o desired count, não operar com 3. (C) ECS cria uma task nova, não reinicia a antiga no lugar. (D) só há rollback quando o deploy falha no health check.

---

### Questão 39
Dois services ECS começam a se consumir por service discovery do Cloud Map: o produtor http, com 12 tasks em 3 AZs, e o consumidor api, com 6 tasks. Em todo deploy o consumidor toma 502 por 40 s, porque a resolução do nome continua devolvendo o IP de tasks que o produtor já drenava. Qual ajuste corrige?

A) Reduzir o TTL do registro para 15 s e aumentar o deregistration delay do target group para 180 s
B) Trocar a service discovery por registros A estáticos de cada task, atualizados no fim de cada deploy
C) Elevar o TTL do registro para 300 s para que os clientes resolvam uma única vez por período longo
D) Migrar o produtor para o launch type Fargate e manter a TTL padrão de 60 s na resolução do nome

**Resposta: A**
**Explicação:** (A) acerta: a janela de 502 vem de dois tempos somados, o cache DNS do consumidor e o drain da task que sai. TTL curto faz a resolução convergir em segundos e o delay maior deixa a requisição em voo terminar antes do fechamento. (B) registro estático volta a exigir manutenção manual. (C) TTL alto amplia a janela, e o oposto do desejado. (D) Fargate muda a forma de alocar a task, não a convergência do DNS.

---

### Questão 40
Um service ECS roda com network mode awsvpc, uma task por instância EC2, em subnet /26 de cada AZ. Ao cadastrar o ALB, o console recusa o target type instance, e o time cogita voltar a network mode bridge. Qual combinação resolve e o que a alternativa traria?

A) target type instance, com as tasks em subnets /16 e um único security group compartilhado com o balanceador
B) target type ip, com todos os IPs em um único grupo de destino e o health check apontado para a porta 8080
C) target type ip, com o grupo de destino cadastrado pelo IP privado de cada task é o SG da própria task
D) target type ip, com o grupo de destino preenchido a partir dos nomes de DNS da service discovery do ECS

**Resposta: C**
**Explicação:** (C) acerta: no modo awsvpc cada task recebe uma ENI própria, com IP privado e security group próprios, e o ALB registra alvo por endereço; o target type instance depende do instance ID, que uma task em contêiner não expõe. (A) bridge permitiria instance, mas viola a uma task por host. (B) Um só grupo de destino com a porta errada quebra o roteamento. (D) O balanceador não descobre alvos por nome, só por IP.

---

### Questão 41
Um service ECS responde a 900 requisições por segundo com p99 de 240 ms, e a CPU dos contêineres se mantém em 22% mesmo no pico. O time configurou target tracking em 50% de CPU e o serviço continua com latência alta e 502 em horário de fila. Qual policy resolve esse gargalo?

A) Step scaling sobre o número de requisições do ALB, adicionando 10 tasks por alerta que for resolvido
B) Target tracking de ALBRequestCount por target em 900 requisições, com mínimo 6 e máximo 60 tasks
C) Target tracking de CPU em 50%, reduzindo o mínimo para 2 e o máximo para 24 tasks no service
D) Target tracking de NetworkIn Bytes por target em 50%, com a mesma faixa de mínimo e máximo do service

**Resposta: B**
**Explicação:** (B) acerta: com CPU em 22% o gargalo não é computação, e concorrência de requisições por contêiner; o request count por target mede a unidade que o balanceador entrega, e 900 por task segura o p99 dentro da meta. (A) step scaling sobe em degraus por alerta, deixando buracos entre 900 e 1.800 requisições. (C) A CPU nunca chega ao alvo e a policy não escala. (D) bytes de rede medem volume, não requisições.

---

### Questão 42
Um cluster EKS roda 3 node groups gerenciados, todos em instâncias aceleradas de GPU para inferência. Um modelo proprietário em C++ só tem binário para a versão de kernel do node gerenciado, e a equipe quer definir sysctls e rodar um DaemonSet privileged de coleta. Qual opção atende e qual é o custo que não muda?

A) Manter os node groups gerenciados e instalar o modelo em um contêiner com imagem compilada para o cluster
B) Trocar o cluster por ECS com Fargate e Windows contêineres para rodar o binário nativo do host
C) Habilitar o auto scaling do node group e deixar a AWS escolher a AMI com o binário correto
D) Criar um node group não gerenciado com AMI própria e launch template, contando os USD 0,10 por hora do control plane

**Resposta: D**
**Explicação:** (D) acerta: AMI própria, sysctl e DaemonSet privileged só existem em node group não gerenciado, e o control plane do EKS continua cobrado a USD 0,10 por hora por cluster, independente da quantidade de node groups. (A) A AMI gerenciada fixa o kernel e recusa sysctl customizado. (B) ECS não resolve binário atrelado a kernel de node. (C) O auto scaling gerenciado não troca a AMI do grupo.

---

### Questão 43
Um cluster EKS processa eventos em fila: entre 22h e 6h não chega evento e as 40 pods ficam ociosas pagando capacidade cheia. De manhã o time precisa chegar a 300 pods em menos de 4 minutos. O desenho com Fargate profiles resolve o custo e o pico, mas o agente de métricas roda como DaemonSet e falha no primeiro deploy. Qual é a leitura correta?

A) DaemonSet não é agendado em Fargate, e a saída é manter um node group mínimo de 3 instâncias só para os agents
B) DaemonSet é suportado em Fargate, e o problema está na memória insuficiente do perfil definido no cluster
C) Fargate não agenda pods com hostPort, e por isso o agente de métricas precisa de um service do tipo LoadBalancer
D) O perfil Fargate é criado por namespace e o cluster precisa de um pool de nodes dedicado ao plano de controle

**Resposta: A**
**Explicação:** (A) acerta: Fargate agenda apenas pods compatíveis com o perfil, e DaemonSet depende do node, portanto não é agendado; a saída usual é um node group pequeno e constante só para os agents que rodam por node. (B) é falso: a memória do perfil não habilita DaemonSet. (C) hostPort bloqueia o agendamento, mas aqui o problema é o tipo de workload. (D) perfil é por conta e faixa, não por namespace.

---

### Questão 44
Uma subnet /24 de cada AZ tem 251 endereços utilizáveis, e o cluster EKS tem 8 nodes que hoje hospedam 24 pods cada, consumindo 25 endereços por node. O time quer chegar a 40 pods por node com o VPC CNI sem prefix delegation. Quantos endereços sobram e o que resolve?

A) Sobram 51 endereços por subnet, e a solução é desativar o warm IP level para o CNI parar de reservar
B) Sobram 251 endereços por subnet, porque o CNI reserva um endereço por node e recicla o do pod encerrado
C) Sobram 51 endereços por subnet, e a solução é associar à VPC uma faixa CIDR secundária /16 e criar subnets maiores
D) Sobram 51 endereços por subnet, e a solução é manter 24 pods por node, já que 40 estoura a faixa em qualquer desenho

**Resposta: C**
**Explicação:** (C) acerta: cada node consome 1 endereço primário da ENI, 1 do warm pool e 24 dos pods, ou seja 25, e 8 nodes somam 200 dos 251; sobram 51, e 40 pods por node pediria 8 x 41 = 328, então o caminho é ampliar a VPC. (A) desligar o warm pool economiza 1 por node e não cria endereço. (B) O IP dura enquanto o pod vive. (D) 24 é o limite do desenho atual, não uma saída para crescer.

---

### Questão 45
Um pod do EKS precisa listar buckets e baixar 3 objetos do S3. A equipe criou um usuário IAM com access key de longa duração e gravou as chaves em um Kubernetes secret montado como variável de ambiente nos contêineres. Qual arquitetura remove a chave do cluster sem perder a permissão?

A) Trocar o segredo por variáveis de ambiente vindas de um ConfigMap do cluster, com a chave pública da conta
B) Criar uma role IAM com trust policy no provider OIDC do cluster e usar IRSA com o token do service account
C) Distribuir as chaves por um bucket S3 com KMS e leitura liberada no resource policy da conta do cluster
D) Manter o segredo, mas trocar a access key a cada 90 dias com uma policy de rotação configurada no IAM

**Resposta: B**
**Explicação:** (B) acerta: o provider OIDC do cluster já existe e a trust policy amarra a role ao identificador do cluster e da conta; com IRSA o SDK troca o token do service account por credenciais temporárias, e a chave nunca existe no cluster. (A) ConfigMap não é segredo e leva a chave ao mesmo lugar. (C) A chave volta para dentro do cluster, só criptografada. (D) rotacionar reduz a janela de exposição, mas a chave continua no pod.

---

### Questão 46
O serviço de pedidos grava 1.200 pedidos por minuto e hoje chama o serviço de estoque de forma síncrona por HTTP. O deploy do estoque demora 45 minutos, o p99 do endpoint subiu para 3,2 s e 4% do checkout da timeout. A loja não pode perder pedido. Qual arquitetura resolve?

A) Colocar um API Gateway com cache de 60 s na frente do endpoint de estoque e manter a chamada síncrona
B) Trocar HTTP por gRPC com TLS mútuo entre os dois serviços e elevar o timeout do cliente para 8 s
C) Replicar o serviço de estoque em outra conta da AWS e manter a chamada síncrona entre as contas
D) Publicar o pedido em uma fila SQS e consumir com idempotency token, backoff e dead-letter queue

**Resposta: D**
**Explicação:** (D) acerta: a fila desacopla o ritmo, absorve o pico de 1.200 por minuto e isola o downtime do estoque; o idempotency token evita pedido duplicado na reprocessamento e a DLQ retém o que falhou além de N tentativas em vez de perder. (A) cache de 60 s em dado de estoque muda a resposta e não remove a dependência. (B) gRPC e TLS cortam latência, não o efeito de um deploy de 45 minutos. (C) trocar de conta não muda a dependência.

---

### Questão 47
Uma API de partner tem 3 estágios, produção, homologação e integração. O cliente de integração dispara 4.000 requisições por segundo em rajada e derruba o rate das outras duas APIs da conta, cujo limite é de 5.000 por segundo. Qual controle isola o cliente sem afetar produção?

A) Baixar o throttle de estágio do estágio integração para 250 requisições por segundo, com burst de 100
B) Associar uma WAF no estágio integração para bloquear o IP do partner quando a taxa passar de 250
C) Colocar o estágio integração em uma conta separada, com as mesmas configurações de throttling de hoje
D) Migrar a API de partner para Lambda Function URL e passar a controlar o volume por concorrência

**Resposta: A**
**Explicação:** (A) acerta: o limite de taxa do API Gateway é configurado por estágio, então reduzir integração para 250 por segundo com burst de 100 impede a rajada de consumir o limite da conta e devolve 429 apenas para o partner. (B) WAF filtra por IP ou por regra, não por taxa. (C) conta separada isola, mas o cliente precisa de credenciais novas e o estágio segue sem limite. (D) Function URL não tem throttle próprio por requisição.

---

### Questão 48
Um endpoint de checkout em Lambda responde em 40 ms com a função aquecida, mas o p99 chega a 1,8 s e o suporte recebe timeout de 3 s. O traçado mostra que 1 em cada 40 invocações e uma inicialização a frio, e o contrato exige p99 abaixo de 250 ms com 3.000 requisições por segundo. Qual ação fecha essa cauda?

A) Aumentar a memória da função de 512 MB para 3.072 MB, o que derruba o tempo de inicialização em cerca de 30%
B) Subir o timeout da função para 30 s para que a inicialização a frio termine antes do corte de 3 segundos
C) Habilitar provisioned concurrency de 200 execuções na versão publicada da função
D) Mover a versão para Lambda@Edge e aceitar que a cópia em cache siga sendo feita na região de origem

**Resposta: C**
**Explicação:** (C) acerta: provisioned concurrency mantém um conjunto de ambientes prontos e elimina a inicialização a frio, que é exatamente a cauda do p99; 200 execuções reservadas cobrem a rajada de 3.000 requisições por segundo. (A) mais memória encurta a inicialização, mas não a elimina, e o custo por GB-s sobe. (D) Lambda@Edge roda cópia em cache nos pontos de presença, não a versão completa na origem. (B) timeout maior não melhora latência percebida.

---

### Questão 49
Um endpoint GET /catalogo devolve um JSON de 380 KB idêntico para todos os clientes durante 10 minutos, e o backend em ECS responde 2.400 requisições por segundo com 95 ms. A meta e p99 abaixo de 80 ms e reduzir a carga no backend. Qual mudança entrega os dois ao mesmo tempo?

A) Habilitar o cache de estágio no API Gateway com TTL de 600 s e chave por parâmetro de consulta
B) Habilitar o cache de resposta do estágio com TTL de 600 s e usar o parâmetro de invalidação por chave
C) Colocar um ALB na frente do ECS com sticky session por cookie para repetir menos consultas ao banco
D) Habilitar cache de integração no estágio, que faz o API Gateway guardar o corpo devolvido pelo backend

**Resposta: B**
**Explicação:** (B) acerta: o cache do estágio do API Gateway guarda resposta por chave e TTL no próprio serviço, o que derruba o p99 para o tempo de borda e evita as 2.400 requisições por segundo que chegam ao ECS. (A) chave por parâmetro de consulta sem parâmetro definido vira uma entrada só e não permite invalidar. (C) sticky session não evita a chamada ao backend. (D) cache de integração não existe: o cache responde antes do backend.

---

### Questão 50
O time quer liberar a versão 3.2 do checkout para 5% do tráfego e reverter em menos de 60 s se o p99 passar de 600 ms. O ALB já tem dois target groups apontando para services ECS distintos. Qual combinação mantém a 3.1 no ar durante a leitura da 3.2?

A) Dois services ECS no mesmo cluster, com forward ponderada 95/5 entre os dois grupos de destino
B) Um único service ECS com desired count 20 e 1 task da versão 3.2, mantendo as outras 19 na 3.1
C) Dois services ECS, com o da versão 3.1 em desired count 0 durante a leitura é reposicionado depois
D) Um único service ECS com duas task definitions e rolling update em 1 batch de 1 tarefa por vez

**Resposta: A**
**Explicação:** (A) acerta: serviços diferentes são tarefas diferentes e coexistem, e a regra ponderada do listener manda 5% para a 3.2 sem tirar a 3.1 do balanceador; voltar o peso da 3.2 para 0 restaura a versão antiga dentro dos 60 s. (B) A proporção sai do acaso do balanceamento e não há como reverter sem mexer na task definition. (C) desired count 0 retira a 3.1 do ar. (D) rolling update não dá percentual controlado.

---

### Questão 51
O pipeline sobe um service ECS com nova versão de migration de banco. A 2.5 task falha no health check, o service fica com 1 task de cada versão e 40 minutos depois o time descobre que a migration rodou duas vezes e duplicou 18 mil linhas. Qual recurso do ECS teria impedido esse estado?

A) Health check grace period de 300 s, para dar mais tempo antes de o ECS considerar a task como unhealthy
B) Rolling update em 200% do desired count, o que acelera a promoção da nova versão dentro do cluster
C) Startup probe no contêiner, que adia o health check até o processo responder na porta do serviço
D) Deployment circuit breaker com rollback, que volta para a task definition anterior quando o deploy falha

**Resposta: D**
**Explicação:** (D) acerta: o circuit breaker acompanha o resultado do health check durante o deploy e, ao falhar, devolve o service a task definition anterior e interrompe a promoção, evitando deixar versão quebrada convivendo com a antiga. (A) grace period só adia a janela de falha. (B) 200% acelera a troca e aumenta o número de tarefas novas no ar, o oposto do desejado. (C) startup probe muda a detecção de prontidão, mas não desfaz a promoção parcial.

---

### Questão 52
No EKS, 24 pods consomem uma fila SQS que chega a 90.000 mensagens visíveis durante a janela de fechamento diário, e a CPU média dos pods fica em 46% nos dois lados do evento. O time quer que o HPA reaja ao acúmulo. Qual implementação o HPA aceita?

A) Média custom de 46% de CPU dos pods, com mínimo de 24 e máximo de 300 réplicas no deployment
B) Escalar o cluster autoscaler por requisição de CPU do node e deixar o HPA com as 24 réplicas fixas
C) Métrica custom do CloudWatch com a contagem de mensagens visíveis da fila, via adaptador de métricas
D) Configurar maxSurge com 12 no deployment e deixar o HPA usar o limite de 300 réplicas como teto

**Resposta: C**
**Explicação:** (C) acerta: além de CPU e memória, o HPA aceita métricas custom e externas, então a fila pode virar a unidade de decisão; ao passar de 20.000 mensagens o número de pods cresce e o backlog cai antes do fechamento. (A) 46% fica abaixo de qualquer alvo típico de 70% e o HPA não escala. (B) O cluster autoscaler adiciona node vazio, sem saber quantos pods são necessários. (D) maxSurge define como o deploy substitui pods, não o critério de escala.

---

## DOMÍNIO 4: Design Cost-Optimized Architectures (20%)

### Questão 53
Um Spot Fleet de 120 unidades mantém 120 instâncias m5.xlarge em uma única subnet na AZ us-east-1a. A manhã passada a AWS reclamou 47 unidades de uma vez e o pipeline parou por 6 minutos. Com a mesma família e a mesma AZ, o que explica o colapso e o que resolve sem mexer no orçamento?

A) O reclaim foi aleatório; subir o fleet para 240 unidades da mesma família evita estatisticamente novas interrupções
B) O problema é o preço; trocar a strategy de lowest-price para lowest-price com mais opções de pool
C) A falta de diversidade; instâncias idênticas na mesma AZ caem em bloco e a pool precisa variar família, tamanho e AZ
D) O uso de Spot sem checkpoint; Dedicated Hosts com Spot protege o workload contra qualquer interrupção

**Resposta: C**
**Explicação:** (C) acerta: a AWS pode interromper unidades de forma coordenada quando a capacidade da conta aperta, e instâncias da mesma família na mesma AZ compartilham esse risco, então um evento leva o bloco inteiro. (A) mais unidades do mesmo perfil não quebram a correlação. (B) A strategy de preço define qual pool é escolhido, não a concentração de risco. (D) Dedicated Host tem o preço mais alto e não protege contra reclaim de Spot.

---

### Questão 54
Um job de compliance processa 4.800 documentos e cada etapa dura 6 minutos. Hoje o job roda em 6 tasks de 80 minutos em Spot e, na última semana, perdeu 9 horas acumuladas, sempre nos 30 minutos finais. Com a janela de aviso de 2 minutos mantida, o que reduz as 9 horas perdidas?

A) Trocar as tasks de 80 minutos por 4.800 steps de 6 minutos, com o id do step gravado antes e retomado depois
B) Subir o volume EBS de 500 GB para 2 TB para que o checkpoint caiba inteiro em memória
C) Comprar Capacidade Reservada de 1 ano para as 6 tasks e manter o checkpoint a cada 30 minutos
D) Rodar o job só em horário comercial, quando a AWS anuncia menos interrupções de Spot

**Resposta: A**
**Explicação:** (A) acerta: com aviso de 2 minutos, nenhuma troca de hardware recupera o que não foi gravado; o que recupera e deixar a unidade de trabalho tão pequena quanto o intervalo de checkpoint, e o id do step garante retomada sem refazer nem duplicar. (B) EBS não é memória e o volume não cria ponto de recuperação. (C) Capacidade Reservada tem o preço mais alto da lista e não reduz o tempo perdido. (D) não há garantia de que o horário reduza interrupção.

---

### Questão 55
Uma área de testes cria fleets efêmeras para rodar 2.000 jobs de 3 minutos por dia e precisa de 95% de disponibilidade. A fleet usa capacity-optimized e, mesmo assim, em 4 dos últimos 10 dias faltou capacidade para fechar o target. Qual ajuste tem mais chance de atender o target?

A) Trocar a strategy para lowest-price, que prefere o pool mais barato e aceita qualquer interrupção
B) Adicionar static em vez de target, garantindo exatamente 2.000 unidades e cobrando o ciclo inteiro
C) Trocar para lowest-price com uma única família de instância, reduzindo a lista de candidatos do fleet
D) Manter capacity-optimized e completar o target com on-demand, pagando apenas as unidades que faltaram

**Resposta: D**
**Explicação:** (D) acerta: capacity-optimized pondera o preço pela chance de alocação, mas ainda e Spot e ainda pode faltar capacidade; completar o target com on-demand é o que garante o SLA de 95%, e o preço fica restrito ao excedente. (A) lowest-price escolhe pelo preço e aumenta a chance de ficar sem pool. (B) static cobra a capacidade o mês inteiro e não acompanha a demanda. (C) restringir a uma família reduz o leque de pools.

---

### Questão 56
Um time de fintech roda 40 microsserviços Java em c5.xlarge, com 62% de CPU média e autotuning de JVM, e gasta USD 11.400 por mês só com computação. A avaliação de migração para Graviton2 promete até 40% de preço por desempenho. Qual condição decide a migração?

A) A região escolhida tem família Graviton2, o que já basta para migrar sem tocar na cadeia de build
B) A imagem dos contêineres precisa de build multi-arquitetura para arm64, com recompilação das dependências nativas
C) A migração é válida sem mudança de código desde que a família escolhida continue sendo da série x86_64
D) O desconto de 20% do Compute Savings Plan é o que torna a migração para arm64 vantajosa

**Resposta: B**
**Explicação:** (B) acerta: Graviton e arm64, e imagem ou binário compilado só para x86_64 falha na execução; o ganho de preço por workload só existe se o build produzir artefato arm64, o que costuma exigir recompilar bibliotecas nativas. (A) ter a família na região e pré-requisito, não condição suficiente. (C) trocar de ISA não é transparente para o código. (D) O plano cobre família e região, mas não compensa arquitetura incompatível.

---

### Questão 57
O fechamento mensal roda das 2 h as 6 h e o Auto Scaling reativo começou a subir a capacidade quando a CPU passou de 60%, o que leva 2 minutos por degrau. Na janela das 2 h as 2 h20 ficaram 1,2 milhão de documentos não processados e o SLA foi estourado. Qual arquitetura corrige?

A) Baixar o alvo para 25% de CPU para que o reativo dispare antes e o pipeline suba mais rápido
B) Tornar a capacidade fixa em 900 instâncias durante a janela e reduzir a fora dela por schedule
C) Usar scheduled scaling com a capacidade já dimensionada para o fechamento e manter o reativo como segurança
D) Migrar o fechamento para Spot Fleet e esperar a alocação completar antes de disparar o pipeline

**Resposta: C**
**Explicação:** (C) acerta: o volume é previsível, então a capacidade precisa existir antes da janela; scheduled scaling instância o parque com antecedência, e o target tracking continua reagindo a desvios, que é o uso correto dos dois juntos. (A) alvo mais baixo dispara antes, mas o tempo de escala continua em minutos e o volume é de horas. (B) capacidade fixa desperdiça nas 22 h de fila vazia. (D) Spot Fleet tem o mesmo tempo de alocação e ainda pode falhar.

---

### Questão 58
O time recebeu um alerta de rightsizing: 180 instâncias m5.2xlarge com 18% de CPU média. Elas rodam um worker que faz encoding em rajada de 40 segundos a cada 2 minutos, e o tempo de fila máximo já chegou a 25 minutos. Qual leitura correta?

A) A média esconde a rajada; o sinal útil e a fila e o tempo de processamento, e não a CPU média
B) 18% de média comprova superdimensionamento e o passo certo é reduzir todas as 180 para m5.large
C) O custo está no tamanho da instância e o passo é trocar m5.2xlarge por c5.2xlarge na mesma região
D) O desperdício está no preço e o passo é passar de On-Demand para Reserved Instance de 1 ano

**Resposta: A**
**Explicação:** (A) acerta: a média de CPU dilui a rajada de 40 segundos, então 18% não prova que a instância está ociosa o tempo todo; falta de capacidade aparece no tempo de fila, e reduzir o tamanho piora a fila de 25 minutos. (B) é a leitura ingênua que a média convida, e derruba o SLA. (C) trocar de família mantém o tamanho e não mexe na fila. (D) compromisso de 1 ano amplifica um erro de dimensionamento e não corrige a capacidade.

---

### Questão 59
Um bucket de 4 PB recebe 2 TB por semana em objetos de 40 KB a 900 MB, e 70% deles não são lidos há mais de 60 dias. A empresa não consegue prever quais objetos ficaram frios nem manter regra de ciclo de vida por pasta. Qual opção reduz o custo sem classificar objeto por objeto?

A) Aplicar uma regra de ciclo de vida que mova para o Glacier Deep Archive qualquer objeto com 30 dias
B) Criar buckets separados por tipo de acesso, com prefixo por pasta e lifecycle escolhido em cada bucket
C) Habilitar compressão por objeto no upload e reduzir o número de objetos guardados no bucket
D) Ativar o Intelligent-Tiering, com fee de monitoramento por 1.000 objetos e tiers mais baratos por acesso raro

**Resposta: D**
**Explicação:** (D) acerta: o Intelligent-Tiering classifica sozinho o padrão de acesso de cada objeto e o move para o tier de acesso raro sem trocar a classe do bucket, com fee de monitoramento por mil objetos; é a única das quatro que dispensa decisão manual. (B) A separação manual é o que o serviço substitui, e a empresa não consegue prever. (C) compressão ajuda no tamanho, não na classe. (A) 30 dias mandaria para arquivo profundo até objetos lidos todo dia.

---

### Questão 60
Uma tabela de pedidos opera em on-demand e saltou para USD 4.900 no mês, com picos de 90.000 leituras por segundo por 4 minutos, duas vezes ao dia. O time quer conter o gasto sem perder disponibilidade. Qual configuração entrega os dois?

A) Migrar para provisioned com 1.000 read units fixas, aceitando throttling nos picos de 4 minutos
B) Manter a base on-demand e aplicar um piso provisioned de 1.000 unidades com auto scaling e teto de 20.000
C) Migrar para provisioned com 90.000 read units, pagando o máximo do dia durante todos os meses
D) Manter on-demand e agrupar as leituras em chamadas de até 100 itens, reduzindo o número de requisições

**Resposta: B**
**Explicação:** (B) acerta: o auto scaling sobre provisioned com piso e teto mantém o gasto perto das 1.000 unidades nas 22 h de silêncio e ainda deixa o serviço atender os picos de 4 minutos sem throttling, que é o que faltava. (A) 1.000 unidades fixas estouram o limite de 90.000 por segundo. (C) 90.000 unidades o mês inteiro custam bem mais que a média que o time gasta. (D) agrupar leituras reduz o número de chamadas, não a unidade cobrada.

---

### Questão 61
Uma função de redimensionamento de imagem roda em 1.536 MB e processa 3.000 imagens por dia em 12 s cada. Ao dobrar a memória para 3.072 MB o tempo caiu para 7 s, mas a conta de Lambda subiu 17%. Qual é a conta correta antes de decidir?

A) A memória define a vCPU, então subir para 3.072 MB dobra a vCPU e o custo por imagem cai pela metade
B) O tempo de wall clock é o que é cobrado, então 7 s por imagem tem de custar menos do que 12 s
C) O preço é calculado por GB-segundo, e 3.072 MB por 7 s da 21,5 GB-s contra 18,4 GB-s de 1.536 MB por 12 s
D) O aumento vem do número de inicializações a frio, e o time deveria medir isso antes de mexer na memória

**Resposta: C**
**Explicação:** (C) acerta: o Lambda cobra GB-segundo, e 1.536 MB por 12 s da 18,4 GB-s enquanto 3.072 MB por 7 s da 21,5 GB-s; ganhar velocidade assim custa mais, e a memória ótima de cada função vem de medir duration e custo por execução antes de fixar. (A) A vCPU sobe, mas memória por tempo é o fator de preço. (B) O tempo de wall clock é o tempo total, não a unidade cobrada. (D) cold start é um item de latência e não explica o aumento de GB-s.

---

### Questão 62
Uma empresa tem 18 Reserved Instances padrão de 1 ano em m6i.xlarge, todas em uma região, e 90% do gasto está nessas Instances. O time Financeiro quer converter tudo para Savings Plan antes do próximo ciclo. Qual avaliação é a correta?

A) A conversão é vantajosa, porque o Compute Savings Plan tem desconto maior que a Reserved Instance padrão
B) A conversão só compensa se a empresa aceitar 3 anos de compromisso, porque o plano padrão tem 1 ano e o flexível tem 3
C) A conversão não compensa, porque o Instance Savings Plan é mais barato e o Compute Savings Plan é o plano mais caro
D) A conversão depende da Instance Savings Plan, que é mais barato por unidade mas só cobre família, tamanho e região

**Resposta: D**
**Explicação:** (D) acerta: a Instance Savings Plan tem o maior desconto por unidade, porém só vale para a família, o tamanho e a região fixados; com 90% do gasto em Instances, o desconto do plano flexível não vira economia real e a decisão depende dos 10% restantes. (A) O plano flexível é mais caro por unidade, então a frase está invertida. (B) O Compute Savings Plan padrão tem 1 ano também. (C) é verdade, mas só vale se os 90% permanecerem em Instances.

---

### Questão 63
O banco legado roda em 4 r6i.4xlarge, com 64 vCPU e 4 sockets, e a licença Oracle, cobrada por socket e por núcleo, responde por 30% da fatura mensal. O DBA quer reduzir o custo total sem perder vCPU. Qual é a leitura correta?

A) O custo total cai nos dois componentes, porque 2 r6i.8xlarge entregam os mesmos 64 vCPU usando metade dos sockets
B) O custo total não muda, porque a licença é um contrato externo e o provedor não reflete o número de sockets
C) O custo da licença dobra, porque a memória por socket é o que define o preço é só um tipo de instância usa socket único
D) O custo cai só na conta de instância, porque a Oracle cobra a licença por núcleo e ignora a distribuição em sockets

**Resposta: A**
**Explicação:** (A) acerta: a Oracle mede a licença por socket e por núcleo, então passar de 4 sockets para 2 mantendo os mesmos 64 vCPU corta a parcela de licença pela metade; o preço por vCPU é parecido entre r6i.4xlarge e r6i.8xlarge, então a fatura total cai. (B) O contrato e externo, mas o desenho é interno e reduzir sockets vale. (C) memória por socket não define o preço da licença. (D) socket é uma das unidades de medição e não pode ser ignorado.

---

### Questão 64
Um job noturno extrai 30 TB de um RDS Aurora em us-east-1 e grava o dump em um bucket S3 da mesma região, mas o job roda em um contêiner ECS em subnet pública, sai pela internet e volta para o endpoint público do S3. A transferência soma USD 4.100 por mês e o dump diário é obrigatório. Qual mudança zera esse custo?

A) Comprimir o dump com gzip antes de gravar, reduzindo o volume trafegado em cerca de 70%
B) Gravar com a CLI apontada para o endpoint regional e reduzir o multipart de 8 MB para 5 MB
C) Mover o job para subnet privada com VPC endpoint do tipo gateway do S3 e escrever pelo SDK autenticado
D) Trocar o S3 por um EFS montado na VPC, que não cobra transferência de saída para o cliente

**Resposta: C**
**Explicação:** (C) acerta: tráfego entre uma instância dentro da VPC e o S3 na mesma região, pelo endpoint gateway, não conta como transferência de saída para a internet; sair da subnet pública e voltar pelo IP público é o que gerava os USD 4.100. (A) compressão reduz bytes, não a tarifa do caminho percorrido. (B) O endpoint regional acessa o mesmo serviço e o envio em várias partes afeta o desempenho, não preço. (D) EFS cobra por dados gravados e por ponto de montagem.

---

### Questão 65
A diretoria corta o orçamento de infraestrutura de USD 180.000 para USD 126.000 por mês e proíbe qualquer aumento no prazo de entrega. Onde está a redução de 30% com menor risco para o negócio?

A) Cortar 30% das instâncias On-Demand e manter as Reserved Instances, aceitando indisponibilidade nos horários de pico
B) Mover batch e workers tolerantes a interrupção para Spot e fazer rightsizing do que roda as 24 horas por dia
C) Renegociar Savings Plans de 3 anos com pagamento antecipado total, que reduz o preço unitário do compromisso
D) Reduzir de 3 para 2 AZs em todos os serviços com estado, cortando redundância e transferência entre AZs

**Resposta: B**
**Explicação:** (B) acerta: o corte precisa vir dos dois custos que dominam a fatura, preço de hora e desperdício, e não do desenho dos serviços com estado; Spot com unidade de trabalho pequena e checkpoint entrega a redução sem mexer no prazo nem na disponibilidade. (A) cortar On-Demand derruba a capacidade onde o contrato é testado. (C) compromisso de 3 anos trava o orçamento e não reduz o volume. (D) 2 AZs não mexem no preço por hora.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**
