# AWS Certified Solutions Architect - Simulado 01 (SAA-C03)
## Total: 65 Questoes | Tempo Recomendado: 130 minutos

---

## DOMINIO 1: Design Secure Architectures (30%)

### Questao 01
Uma rede com 1.200 instancias EC2 em tres contas AWS passou por uma auditoria que encontrou access keys de IAM commitadas em dois repositorios Git. A politica interna proibe credenciais de longa duracao, e a aplicacao sera implantada nas 1.200 instancias sem alteracao de codigo. Qual opcao atende a politica com o menor numero de intervencoes?

A) Anexar um IAM role as instancias por meio de um instance profile e remover as access keys dos IAM users
B) Guardar as access keys no Secrets Manager e injeta-las na inicializacao de cada instancia com um script
C) Manter as access keys e reduzir o periodo de rotacao de 90 para 30 dias em todas as contas
D) Habilitar a criptografia padrao do EBS e restringir as access keys as contas de homologacao

**Resposta: A**
**Explicacao:** O instance profile entrega credenciais temporarias pelo servico de metadata a partir do role da instancia, sem segredo no codigo nem no disco. (B) encurta a janela de exposicao, mas continua embutindo credencial de longa duracao na maquina, o que a politica veda. (C) apenas aperta o intervalo de rotacao e mantem a credencial persistente. (D) criptografar o EBS protege dado em repouso e nao encosta nas keys achadas no Git.

---

### Questao 02
Na conta 111122223333, um bucket S3 de pedidos concede leitura ao role PedidosLeitura da conta 444455556666, e a empresa parceira criou esse role com uma politica que permite apenas s3:ListBucket. Na hora de abrir um objeto vem AccessDenied. Qual leitura explica o resultado observado?

A) A bucket policy tem precedencia sobre a IAM policy, entao a leitura do objeto deveria funcionar
B) O erro ocorre porque o s3:ListBucket exige assinatura SigV4 versao 2.0 configurada no bucket
C) Ambas as permissoes precisam autorizar a acao, e um Deny explicito presente em qualquer delas prevalece
D) A conta parceira deve assumir o role por federacao SAML em vez de usar uma policy de identidade

**Resposta: C**
**Explicacao:** Em acesso entre contas as duas politicas sao avaliadas juntas, e ListBucket autoriza listar o bucket, nao abrir o objeto. (A) esta errado porque bucket policy nao substitui a IAM policy no acesso entre contas. (B) a versao da assinatura nao muda o resultado de autorizacao, e o sintoma e autorizacao. (D) a forma de obtencao do role muda nada na avaliacao das duas politicas. O par GetObject na policy do role resolve o caso.

---

### Questao 03
Uma organizacao tem 240 contas e 3.100 contratadas. O acesso delas precisa ficar restrito a recursos marcados com a tag TimeSheet=Ativo, vir do IP corporativo ou da VPN, e ser revogado em ate 4 horas quando o contrato termina. Qual desenho entrega isso sem uma IAM policy por conta e sem IAM users?

A) Criar um IAM user por contratada com senha propria e forcar rotacao de senha a cada 4 horas
B) Usar o IAM Identity Center com permission sets, acesso por atributo e sessao de no maximo 4 horas
C) Assumir uma role compartilhada com a conta de origem livre e revogar a chave manualmente no fim
D) Distribuir SCP com Deny em ec2:RunInstances para qualquer conta sem a tag TimeSheet=Ativo

**Resposta: B**
**Explicacao:** O Identity Center resolve os quatro pontos de uma vez: identidade federada, permission set por perfil, acesso por atributo e sessao de duracao curta. (A) recria o problema do IAM user e da distribuicao em massa de credenciais. (C) deixa o acesso dependente de revogacao manual, o oposto do prazo de 4 horas. (D) a SCP filtra acoes, e nao rotula recursos, entao nao consegue negar por atributo.

---

### Questao 04
A conta 111122223333 e dona de um bucket com 40 TB de notas fiscais que o time de dados da conta 444455556666 precisa ler. A regra da empresa proibe chave de acesso permanente e objeto publico, e a aplicacao parceira roda em 12 EC2. Qual combinacao concede esse acesso com o menor privilegio?

A) Conceder s3:GetObject na conta dona do bucket e uma IAM policy de leitura ampla na conta que acessa
B) Deixar o bucket com leitura publica e compensar com uma lista de IPs no firewall da aplicacao
C) Copiar os objetos para uma conta intermediaria e compartilhar o login dela com o time de dados
D) Conceder GetObject por prefixo e ListBucket limitado no bucket, com policy de leitura no role da conta de dados

**Resposta: D**
**Explicacao:** O padrao de acesso entre contas exige permissao na conta do recurso e permissao no role da conta que chama, e o prefixo estreito entrega o menor privilegio. (A) concede acesso a todos os objetos, o oposto do requisito de restricao por area. (B) expoe os dados na internet e depende de um controle fora da AWS. (C) duplica 40 TB e cria um novo segredo compartilhado, sem qualquer controle de acesso fino.

---

### Questao 05
Uma empresa quer que um time central de plataforma crie roles IAM padronizadas em 300 contas membro, sem poder conceder privileges como iam:PassRole para perfil administrativo, criar policy de permissao total ou editar a boundary ja existente. Qual recurso do IAM resolve isso mantendo as policies versionadas no Git?

A) Anexar uma permissions boundary as roles criadas e um SCP de negacao de acoes sensiveis na OU
B) Conceder AdministratorAccess em cada conta membro e compensar com auditoria continua de uso
C) Criar uma role de administracao com MFA e aprovacao manual em cada criacao de role solicitada
D) Distribuir uma IAM policy de identidade com Allow e Deny fixos nas 300 contas membro

**Resposta: A**
**Explicacao:** A boundary define o teto de permissao do role, e o SCP fecha as acoes sensiveis mesmo quando um admin local erra, cobrindo as duas metades da politica. (B) mantem o poder total em cada conta e depende de deteccao. (C) resolve criacao, mas nao limita o que ja foi criado em outro momento. (D) a policy de identidade nao impede a conta de criar role nova com permissao ampla.

---

### Questao 06
Uma empresa com 14 contas e 870 usuarios IAM precisa migrar para acesso federado, mantendo o IdP corporativo atual, com tres perfis de acesso e MFA obrigatorio em toda sessao administrativa. Qual desenho entrega isso com menor effort operacional?

A) Manter os 870 IAM users e exigir MFA no console de cada conta, com uma policy por perfil de acesso
B) Apagar os IAM users e distribuir access keys por perfil, com rotacao mensal e cofre de senhas
C) Habilitar o IAM Identity Center com IdP externo, permission sets por perfil e acesso por atributo
D) Criar um role assumido por usuario e um portal no CloudFront para centralizar o ponto de login

**Resposta: C**
**Explicacao:** O Identity Center cria e gerencia os roles nas contas de destino a partir do IdP corporativo, com sessao temporaria e MFA no provedor. (A) mantem o volume de 870 contas e nao federacao. (B) reintroduz credencial de longa duracao exatamente onde a migracao queria remove-la. (D) o portal resolve apresentacao, nao emissao de credencial nem perfil por conta.

---

### Questao 07
Um fornecedor de antifraude, dono da conta 444455556666, precisa ler um bucket da conta 111122223333 durante um contrato de 24 meses. A politica exige que a AWS aceite o acesso apenas quando o fornecedor provar que foi ele a iniciar a sessao, e o identificador nao pode ficar em texto puro no codigo. Qual desenho atende?

A) Criar um IAM user na conta dona do bucket e entregar as access keys ao fornecedor em um cofre
B) Criar uma role com trust policy por conta e ExternalId, com o valor guardado no Secrets Manager do fornecedor
C) Colocar o ID da conta em um Allow no role do fornecedor e pedir confianca a conta dona do bucket
D) Publicar o bucket com Block Public Access desativado e um Condition de IP do fornecedor no recurso

**Resposta: B**
**Explicacao:** O ExternalId e a defesa contra o ataque do delegado confuso: a trust policy so aceita a sessao se o fornecedor apresentar o valor, e o valor fica no Secrets Manager dele. (A) credencial permanente nao prova a intencao de quem chamou. (C) quando um principal externo assume um role, a conta dona do role e tratada como o recurso, entao o ID do fornecedor ali nao prova nada. (D) abre o bucket para a internet e IP nao e prova de intencao.

---

### Questao 08
A organizacao tem 260 contas e uma politica que exige MFA na conta root, proibe criar recursos fora de duas regioes e proibe apagar trilhas do CloudTrail. A excecao e a conta de quebra de vidro, que precisa manter esses recursos. Qual controle atende a politica?

A) Um script diario que detecta as tres infracoes, abre chamado e mantem MFA ativo na conta root
B) Uma IAM policy de identidade com Deny aplicada a todos os usuarios das contas membro da organizacao
C) Um AWS Config rule por regiao que corrige a conta quando um recurso surge fora da lista aprovada
D) Um SCP anexado a OU com Deny dessas acoes, com a conta de quebra de vidro fora do escopo

**Resposta: D**
**Explicacao:** O SCP e avaliado antes de qualquer policy de identidade e tambem vale para a conta root de cada conta membro, e a conta de excecao fica em outra OU. (A) e (C) detectam e reagem depois que o recurso indevido ja foi criado. (B) uma policy de identidade nao alcanca a conta root e nao cobre acoes feitas por service-linked roles. Um Deny do SCP nao pode ser contornado por admin local.

---

### Questao 09
Um CMK gerenciado pela empresa protege RDS e S3, e um desenvolvedor recebeu AdministratorAccess por 30 minutos durante um incidente. A politica exige que ninguem desabilite a chave, edite a key policy ou agende a delecao, exceto duas roles de quebra de vidro da conta de seguranca. Onde essa restricao deve ser escrita?

A) Na key policy do CMK, com Deny explicito e um Allow apenas para as duas roles de quebra de vidro
B) Em uma IAM policy de identidade com Deny, anexada aos grupos de desenvolvedores de cada conta
C) Em um AWS Config rule que monitora o estado da chave e a religa quando Finds desabilitacao
D) Em um KMS grant temporaneo criado pelo administrador durante cada janela de acesso emergencial

**Resposta: A**
**Explicacao:** Um Deny explicito na key policy nao pode ser contornado por nenhuma identidade, nem por admin nem pela conta root da organizacao. (B) so alcanca as identidades que recebem a policy e deixa de fora quem usa outro caminho. (C) a reacao acontece depois da acao, e uma chave desabilitada derruba o acesso nesse intervalo. (D) grant concede acesso temporario, e nao e um mecanismo de proibicao permanente.

---

### Questao 10
Um servico de pagamentos grava 1.200.000 objetos pequenos por mes no S3 com SSE-KMS, e a fatura do KMS ja representa 38% do custo de armazenamento da empresa. A chave precisa continuar gerenciada pela empresa, com rotacao anual e trilha de auditoria. Qual mudanca reduz esse custo sem perder controle?

A) Trocar a criptografia do servidor para SSE-S3 e manter a chave de negocio em um bucket separado da aplicacao
B) Habilitar o S3 Bucket Keys no bucket, mantendo SSE-KMS e a mesma CMK gerenciada pela empresa
C) Substituir a CMK por um alias que aponte para a chave gerenciada pela AWS, reduzindo chamadas de API
D) Criptografar cada objeto com envelope encryption e gravar a chave de dados no mesmo prefixo

**Resposta: B**
**Explicacao:** O Bucket Key faz o S3 gerar uma chave de dados com a CMK uma unica vez e reutiliza-la, o que derruba o numero de chamadas ao KMS no workload de muitos objetos pequenos. (A) troca a chave da empresa por chave gerenciada pela AWS, contrariando o requisito de controle. (C) o alias aponta para a mesma chave e nao reduz chamadas. (D) gravar a chave de dados junto do objeto destroi a criptografia.

---

### Questao 11
A empresa guarda dados de producao e de homologacao no mesmo servico, e a auditoria exige que um objeto de producao nunca possa ser lido por uma funcao de homologacao, mesmo com kms:Decrypt na IAM policy. Alem disso, os logs de auditoria precisam de chave distinta da chave de dados. Qual desenho atende?

A) Criar uma CMK por conta e uma IAM policy de identidade em cada conta, sem condicao adicional
B) Usar a mesma CMK com duas aliases diferentes e uma bucket policy separando os prefixos de cada ambiente
C) Criptografar com Encryption Context app=prod e app=homologacao, com CMK separada para o CloudTrail
D) Criar duas CMKs na mesma regiao e um KMS grant por aplicacao, com o ID do grant dentro da key policy

**Resposta: C**
**Explicacao:** O Encryption Context entra no calculo da criptografia, entao o mesmo texto claro com app=homologacao nao decifra o objeto gravado com app=prod, mesmo com a mesma permissao. (A) sem condicao, quem tem kms:Decrypt decifra os dois ambientes. (B) alias e bucket policy nao separam contexto de criptografia. (D) o grant da permissao por operacao, e nao vincula o dado a um ambiente; seu ID nao pertence a key policy.

---

### Questao 12
Uma aplicacao de e-commerce opera em seis regioes e o mesmo conjunto de dados precisa ser lido e gravado em todas, com administracao de chave centralizada e trilha de auditoria unica. A chave esta hoje em us-east-1 e o time proibiu exportar material de chave para fora da AWS. Qual desenho atende?

A) Criar seis CMKs e um alias com o mesmo nome apontando para cada chave regional correspondente
B) Manter uma unica CMK em us-east-1 e conceder kms:Decrypt cross-region para as contas consumidoras
C) Exportar o material da chave e importar uma CMK em cada regiao com o KMS ImportKey
D) Criar uma multi-region key com chaves relacionadas em cada regiao e a mesma key policy

**Resposta: D**
**Explicacao:** A multi-region key tem uma chave primaria e chaves replica relacionadas nas outras regioes, com o mesmo material e administracao unica, que e o que o cenario pede. (A) alias e um atalho local e nao atravessa regiao. (B) a CMK e regional, e nao ha chamada cross-region para decifrar com ela. (C) o KMS nao exporta material de chave gerenciada pelo cliente, o que torna essa opcao inexistente.

---

### Questao 13
Uma organizacao com 420 contas descobriu tres buckets com leitura publica, e a politica de seguranca proibe que qualquer objeto fique acessivel pela internet. O requisito e prevenir o evento, e nao apenas detectalo depois. Qual combinacao atende a politica?

A) Habilitar o S3 Block Public Access no nivel de conta em todas as contas e no nivel da organizacao, apos remover as ACLs publicas
B) Criar uma bucket policy em cada um dos tres buckets afetados, negando o wildcard do principal e monitorando os novos
C) Rodar o Macie em todas as contas e abrir chamado automatico quando um bucket novo se tornar publico
D) Aplicar uma SCP que negue PutBucketAcl e PutBucketPolicy em todas as contas da organizacao

**Resposta: A**
**Explicacao:** O Block Public Access no nivel de conta trava os quatro caminhos de exposicao, e o nivel de organizacao garante o mesmo nas contas novas. (B) a bucket policy e recusada quando o Block Public Access esta ativo, alem de nao cobrir a conta nova. (C) o Macie detecta dado sensivel e avisa, mas nao impede a publicacao. (D) a SCP quebra quem precisa de bucket policy e nao protege o ARN. Antes de ativar, as ACLs publicas precisam sair.

---

### Questao 14
Um bucket legado com 1.900 objetos concede public-read por ACL em dois prefixos, e a aplicacao que o consome sera migrada no proximo trimestre. A empresa quer eliminar o uso de ACL sem interromper o acesso autorizado dos dois sistemas internos. Qual caminho atende?

A) Converter cada concessao de ACL em uma IAM policy de identidade e depois remover a ACL do bucket
B) Ativar Object Ownership como Bucket owner enforced e mover as permissoes para a bucket policy
C) Executar um script que remova os grants public-read e manter as ACLs habilitadas no bucket
D) Copiar os objetos para um bucket novo sem ACL, trocar a aplicacao e aposentar o bucket legado

**Resposta: B**
**Explicacao:** Com Bucket owner enforced as ACLs sao desabilitadas de vez, os objetos passam a pertencer a conta dona e toda a autorizacao passa a estar na bucket policy, sem interromper os dois sistemas. (A) ACL e uma concessao no recurso e nao vira policy de identidade sozinha. (C) o requirement era eliminar o uso de ACL, e o script mantem a dependencia. (D) resolveria, mas impoe migracao de dados e de codigo, contra o prazo do trimestre.

---

### Questao 15
Um aplicativo movel envia fotos de 1,5 GB direto para o S3, e o time nao pode distribuir credenciais AWS dentro do aplicativo. O link precisa valer 10 minutos, permitir apenas operacao de escrita, e toda emissao tem de aparecer no CloudTrail. Qual desenho atende?

A) Entregar ao aplicativo credenciais temporarias do STS com sessao de 1 hora para assinar cada requisicao
B) Deixar o prefixo de upload publico para escrita e validar o content type esperado no proprio S3
C) Habilitar o S3 Transfer Acceleration e distribuir as access keys do backend no aplicativo
D) Gerar a presigned URL com SigV4 no backend, valida por 10 minutos, com um role de IAM por usuario

**Resposta: D**
**Explicacao:** A URL assinada e emitida pelo backend com o role dele, expira em 10 minutos e so autoriza PUT, e a chamada que a gera fica registrada no CloudTrail da conta. (A) entrega credencial ao dispositivo, que a politica proibe, e o STS nao e a solucao de upload direto. (B) prefixo publico viola a politica mesmo com validacao de tipo. (C) Transfer Acceleration melhora throughput e nao resolve autenticacao, e levar key para o app e o oposto do pedido.

---

### Questao 16
Um cluster ECS roda 40 tasks em subnets privadas, sem rota para internet, e cada task le a senha do banco no Secrets Manager e grava arquivos no S3. O security group libera apenas 443 de saida, e a empresa quer tirar o NAT gateway do desenho. Qual arquitetura atende?

A) Criar um interface VPC endpoint para o Secrets Manager com private DNS e um gateway endpoint para o S3
B) Liberar rota para o internet gateway e compensar com uma condition de origem IP no Secrets Manager
C) Trocar o Secrets Manager por variaveis de ambiente na task definition e manter o NAT gateway existente
D) Criar um gateway endpoint para o Secrets Manager e um interface endpoint para o S3

**Resposta: A**
**Explicacao:** Endpoint de interface resolve o Secrets Manager com private DNS e stays dentro da VPC, e o gateway endpoint do S3 e gratis e nao usa NAT, entao o trafego nao sai da AWS. (B) internet gateway expoe a saida e a condition de IP nao substitui a segmentacao. (C) manter o NAT contraria o objetivo de custo e de superficie. (D) os tipos estao trocados: gateway endpoint so existe para S3 e DynamoDB.

---

### Questao 17
Um ALB recebe trafego da internet nas subnets publicas e envia para tasks ECS em subnets privadas na porta 8080. O time de redes exige que o filtro por origem IP seja aplicado no nivel de subnet, com regras de entrada e saida independentes, barrando o bloco 203.0.113.0/24 da porta 5432. Qual controle resolve?

A) Um security group por subnet que nega a origem e libera a resposta, replicado nas tres subnets do banco
B) Um AWS Network Firewall na VPC com regra de bloqueio por IP e outra para o trafego das tasks
C) Uma network ACL nas subnets do banco, com entrada do ALB e retorno explicito para as portas 1024-65535
D) Um egress-only internet gateway com regra de origem na route table, mantendo a NACL no padrao accept

**Resposta: C**
**Explicacao:** A NACL e stateless e por isso precisa da regra de retorno para as portas efemeras 1024-65535, senao as respostas do Postgres sao descartadas mesmo com a entrada liberada. (A) security group e stateful e nao existe como unidade de subnet. (B) Network Firewall inspeciona trafego em VPC, e nao entrega o filtro stateless exigido pela regra de redes. (D) egress-only governa rota de saida para internet e nao bloqueia origem na entrada.

---

### Questao 18
Um portal B2B roda atras de um ALB com certificado publico do ACM, recebe 4.000 requisicoes por segundo e sofreu injecao SQL alem de um pico de 2 Tbps no trimestre. A empresa quer WAF em camada 7 e protecao DDoS com SLA de resposta em 15 minutos. Qual combinacao atende?

A) Shield Advanced sozinho, com o WAF criado apenas no CloudFront para proteger a origem dos ataques
B) WAF no ALB com regra de IP e a protecao padrao do CloudFront, sem custo adicional de assinatura
C) Network Firewall na VPC do ALB com assinatura de ataque e o WAF bloqueando requisicao por host
D) WAF no ALB com regras gerenciadas e Shield Advanced, com o certificado emitido pelo ACM

**Resposta: D**
**Explicacao:** O WAF age em camada 7 onde a injecao SQL acontece e o ALB aceita WAF, e o Shield Advanced entrega a protecao DDoS avancada com SLA de resposta e suporte 24x7. (A) Shield Advanced cobre volumetria, e nao bloqueia injecao SQL. (B) a protecao padrao existe em toda conta, mas nao traz SLA nem deteccacao de ataque em camada de aplicacao. (C) Network Firewall e stateful e nao assina camada 7 do ALB.

---

### Questao 19
A security team precisa montar a linha do tempo de um acesso indevido em contas filhas, descobrir quem desabilitou um log de auditoria, avaliar se 40 recursos seguem um padrao da empresa e transformar o achado em correcao automatica. Qual conjunto cobre as quatro necessidades?

A) CloudTrail, Macie, Inspector e WAF, configurados em cada conta filha com envio ao bucket central
B) GuardDuty, Organizations, Trusted Advisor e Inspector, com os findings enviados ao Security Hub
C) CloudTrail para o registro, Detective para a correlacao, Config com correcao e Security Hub no painel
D) WAF, Firewall Manager, Control Tower e Organizations, com relatorio semanal enviado por SNS

**Resposta: C**
**Explicacao:** CloudTrail registra quem chamou a API, Detective correlaciona CloudTrail, Flow Logs e DNS em um grafo, e Config corrige o desvio do padrao, tudo orquestrado pelo Security Hub. (A) Macie acha dado sensivel e Inspector acha CVE, nenhum monta linha do tempo. (B) GuardDuty e deteccao de ameaca e o Trusted Advisor nao corrige recurso. (D) WAF e Firewall Manager sao controle de borda.

---

## DOMINIO 2: Design Resilient Architectures (26%)

### Questao 20
Um portal stateless roda em 6 instancias t3.large em uma VPC de 3 AZs atras de um ALB. O requisito e continuar atendendo quando uma AZ inteira for perdida, sem mudanca de codigo e sem duplicar custo de banco de dados. Qual configuracao atende?

A) Espelhar as 6 instancias em uma subnet publica e usar um NLB com IP estatico por Availability Zone
B) Promover as 6 maquinas para a familia m6i.2xlarge e mantelas todas na mesma Availability Zone
C) Fazer backup nightly das 6 instancias e restaurar na regiao secundaria quando o ALB falhar
D) Distribuir as instancias em subnets de 3 AZs, com Auto Scaling e health check do ALB

**Resposta: D**
**Explicacao:** Com as 6 instancias espalhadas em 3 AZs o ALB continua recebendo nas duas sobreviventes, e o Auto Scaling repoe a capacidade perdida usando o health check do proprio ALB. (A) NLB e camada 4 e todas as maquinas continuam na mesma regiao, sem ganho de zona. (B) trocar de familia nao protege contra a perda de AZ, e a familia m6i esta no mesmo padrao de preco aqui. (C) backup e restauracao nao sao disponibilidade: o RTO vira horas.

---

### Questao 21
Um banco relacional de pedidos tem RPO de 1 minuto e RTO de 3 minutos para falha de instancia, e o time de suporte exige que o endereco de conexao da aplicacao nao mude. Qual opcao do RDS atende os dois requisitos?

A) Uma read replica na mesma regiao, com o aplicativo conectado no endpoint da replica de leitura
B) Uma instancia com Multi-AZ habilitado e o endpoint da instancia, que faz failover automatico
C) Uma replica de leitura em outra regiao, com o aplicativo resolvendo o endereco por DNS dinamico
D) Snapshots diarios restaurados manualmente em uma instancia nova assim que a falha e detectada

**Resposta: B**
**Explicacao:** Multi-AZ replica os logs de transacao de forma sincrona para a standby e a AWS promove a standby mantendo o mesmo endpoint, o que entrega RPO proximo de zero e RTO em minutos. (A) replica de leitura tem lag e nao promove a escrita automaticamente. (C) DNS dinamico nao troca o endpoint primario nem garante promocao. (D) restauracao manual quebra o RTO de 3 minutos.

---

### Questao 22
Um cluster Aurora PostgreSQL com 3 replicas de leitura alimenta um painel que sofre com latencia. O padrao exige que o painel leia de uma replica e que o failover da writer mantenha o mesmo endereco para as escritas. Qual endpoint a aplicacao deve usar?

A) O endpoint do cluster, que roteia leituras para o reader endpoint e aponta para a nova writer apos o failover
B) O writer endpoint, com todas as consultas indo para a writer e o painel marcado como somente leitura
C) O reader endpoint apontado para o IP fixo de uma replica, trocado manualmente a cada manutencao
D) A string de conexao da writer com o parametro read preference desativado no cluster inteiro

**Resposta: A**
**Explicacao:** O cluster endpoint absorve as duas funcoes: ele faz load balancing no reader endpoint e, apos o failover, passa a apontar para a writer promovida, sem mudar a string de conexao. (B) manda as leituras do painel para a writer, o oposto do objetivo de relieving carga. (C) amarrar em IP de uma replica reintroduz ponto unico e manutencao manual. (D) desativar read preference concentra tudo na writer.

---

### Questao 23
Uma empresa com clientes na Europa e nos EUA roda Aurora PostgreSQL como banco principal em sa-east-1 e exige que uma regiao inteira vire primaria em menos de 1 minuto, com RPO inferior a 1 segundo e sem intervencao humana. Qual recurso atende?

A) Uma read replica Aurora na segunda regiao, consultada pelo aplicativo quando a regiao principal cair
B) Um snapshot diario da Aurora com restauracao manual na regiao secundaria, executada pelo plantao
C) Uma Aurora Global Database, cuja regiao secundaria recebe a promocao de leitura em segundos
D) Uma replica entre regioes com lag reduzido e leitura liberada diretamente para a aplicacao

**Resposta: C**
**Explicacao:** A Aurora Global Database mantem a secundaria em log shipping continuo, com RPO normalmente abaixo de 1 segundo, e a promocao de leitura leva a regiao secundaria a writer em poucos segundos. (A) e (D) sao replica de leitura: ha lag, e a promocao manual consome tempo do time. (B) restauracao de snapshot depende de acao humana e entrega RTO de horas. Com Global Database, o plano de DR vira uma promocao.

---

### Questao 24
Um RDS PostgreSQL de 2 TB exige restauracao para um ponto arbitrario das 14h de ontem, com perda maxima de 5 minutos, e o custo de armazenamento de backup nao pode passar de USD 900 por mes. Qual configuracao atende?

A) Snapshots manuais diarios, mantidos por 30 dias, com restauracao completa a partir do ultimo snapshot
B) Backup automatico com janela de 7 dias e retencao maxima de 35 dias, usando PITR para o horario desejado
C) Backup automatico com retencao de 7 dias, ampliado com uma copia manual diaria do snapshot
D) Replicacao assincrona para uma instancia de leitura, usada como copia para qualquer ponto no tempo

**Resposta: B**
**Explicacao:** O backup automatico alimenta o PITR dentro da janela e a retencao maxima de 35 dias cobre o dia anterior, com custo previsivel dentro do orcamento. (A) o snapshot manual restaura o estado do snapshot, nao um horario arbitrario. (C) a retencao de 7 dias com copias manuais nao forma um historico continuo consultavel. (D) replica de leitura nao e backup versionado do banco.

---

### Questao 25
Um cluster Oracle RAC em 4 instancias EC2, em subnets distintas de uma regiao, precisa compartilhar o mesmo volume de 4 TB com leitura e escrita simultaneas. O padrao exige que o banco nao fique indisponivel quando a AZ do volume falhar. Qual desenho atende?

A) Um volume EBS gp3 por instancia, com copia de dados entre as 4 instancias pelo proprio protocolo do RAC
B) Um volume io2 com Multi-Attach, anexado as 4 instancias dentro da mesma Availability Zone
C) Um snapshot EBS diario restaurado em um volume novo e anexado manualmente a cada instancia
D) Um volume EBS em cada Availability Zone, com replicacao artesanal dos blocos entre as instancias ativas

**Resposta: B**
**Explicacao:** O Multi-Attach permite anexar o mesmo volume io2 em varias instancias da mesma AZ, o que e o que o Oracle RAC espera. (A) quatro volumes exigem aplicacao de replicacao e nao entregam o disco compartilhado. (C) restaurar e reanexar manualmente quebra a disponibilidade. (D) o padrao multi-AZ do RDS e o que garante o disco compartilhado com failover, nao EBS com replicacao artesanal.

---

### Questao 26
Um bucket de documentos contratuais guarda 9 TB e, ha 3 semanas, um processo de ETL apagou 1.200 objetos que o negocio precisa recuperar. A empresa quer impedir exclusao acidental e erro de codigo nos proximos 7 anos. Qual combinacao aplica?

A) Habilitar o Object Lock em modo de governanca e replicar o bucket para outra conta da organizacao
B) Manter a replicacao entre regioes ativa e usar o CloudTrail para recuperar os objetos apagados
C) Habilitar o versionamento e configurar o Lifecycle para mover versoes antigas para o Glacier
D) Habilitar o versionamento com MFA Delete e um Object Lock em compliance no bucket

**Resposta: D**
**Explicacao:** O Object Lock em compliance impede a exclusao ate de um admin durante o prazo, e o versionamento com MFA Delete evita que o processo de ETL apague versoes por acidente. (A) governanca permite ao dono do bucket remover o lock, o que nao protege a regra de 7 anos. (B) CloudTrail registra a chamada, mas nao devolve o objeto. (C) mover versoes para o Glacier reduz custo, mas nao impede a exclusao.

---

### Questao 27
Uma lei exige que a copia dos dados de clientes europeus resida em regioes europeias, e o time de DR exige que uma versao atualizada esteja disponivel em uma segunda regiao em ate 15 minutos. Qual combinacao de replicacao do S3 atende aos dois requisitos?

A) Same-Region Replication com uma replica de leitura do KMS ativa nas duas contas e nenhuma copia internacional
B) Cross-Region Replication com filtro por tag de dados e um bucket de origem na regiao eu-west-1
C) Replicacao entre contas com Same-Region Replication e Cross-Region Replication combinadas
D) Cross-Region Replication com o filtro por tag, do bucket de origem para um bucket em eu-central-1

**Resposta: C**
**Explicacao:** A mesma regiao atende a residencia de dados em conta e regiao europeias com latencia baixa, e a CRR leva a versao para outra regiao dentro da janela de 15 minutos. (A) e (B) nao entregam a segunda regiao ou a residencia desejada. (D) a CRR resolve o DR, mas o destino fica na mesma regiao de origem do bucket, o que colide com a exigencia europea quando a origem nao e europeia.

---

### Questao 28
Uma plataforma de RH tem 40 TB de dados e o negocio aceita ficar 12 horas fora do ar em caso de desastre regional, com perda maxima de 24 horas de dados. O orcamento de DR e de USD 3.000 por mes. Qual padrao de DR atende?

A) Backup-and-restore com backups incrementais e um runbook versionado de criacao da infraestrutura
B) Warm standby rodando a aplicacao completa, em escala reduzida, na regiao secundaria o tempo todo
C) Active-active com as duas regioes recebendo trafego e dados replicados de forma bidirecional
D) Pilot light com o banco em replicacao continua e a camada de aplicacao sob demanda

**Resposta: A**
**Explicacao:** Backup-and-restore e o unico dos quatro cujo custo cabe em USD 3.000 e cujo RTO de algumas horas e compativel com as 12 horas aceitas pelo negocio. (B) warm standby entrega RTO de minutos e cobra infraestrutura ativa na regiao secundaria. (C) active-active e o mais caro dos quatro e entrega RTO de segundos, o que aqui e desperdicio. (D) pilot light e o intermediario, com custo acima do orcamento informado.

---

### Questao 29
Uma corretora tem 900 usuarios simultaneos e exige RTO de 10 minutos e RPO de 30 segundos, sem perder sessao nem transferencia em andamento. O custo de DR pode chegar a USD 40.000 por mes. Qual padrao atende?

A) Backup-and-restore com snapshots a cada 15 minutos e um CloudFormation pronto na regiao secundaria
B) Active-active com as duas regioes ativas, replicacao bidirecional e Route 53 roteando por latencia
C) Pilot light com o banco em replica continua e um Auto Scaling minimo de duas tasks na secundaria
D) Warm standby com a regiao secundaria em tamanho minimo e replica de leitura Aurora sincrona

**Resposta: B**
**Explicacao:** RTO de 10 minutos com RPO de 30 segundos so e possivel com as duas regioes recebendo trafego e escrita, e o roteamento por latencia do Route 53 leva o cliente para a regiao saudavel. (A) snapshot e restauracao nao entregam RPO de 30 segundos. (C) o pilot light deixa a aplicacao parada ate o evento, o que estoura o RTO. (D) o warm standby em tamanho minimo tem RTO de dezenas de minutos.

---

### Questao 30
Uma loja varejista tem RDS MySQL e um bucket S3, com exigencia de RTO de 1 hora para o banco e de 15 minutos para o catalogo, e 6 contas na organizacao. Qual definicao de RPO e RTO nesses recursos atende o menor downtime contratavel?

A) RPO de 1 hora e RTO de 1 hora para o banco, com PITR de 35 dias em um cluster Aurora
B) RPO de 1 minuto e RTO de 6 horas para o catalogo, com replicacao assincrona entre regioes
C) RPO de 15 minutos e RTO de 1 hora no banco, com Aurora entre regioes e snapshot diario no S3
D) RPO de 1 hora e RTO de 15 minutos no catalogo, com o CloudFront servindo a versao antiga em cache

**Resposta: C**
**Explicacao:** RTO e 1 hora no banco e RPO de 15 minutos sao o par que a Aurora entre regioes entrega com folga, e o snapshot diario do S3 respeita o RTO de 15 minutos do catalogo, com todo o RTO abaixo do limite contratavel. (A) e (B) misturam os valores e burlam o requisito do catalogo. (D) inverter os dois numeros faz o catalogo falhar o RTO de 15 minutos.

---

### Questao 31
Um ALB em sa-east-1 atende o portal principal e um ALB de reserva existe em us-east-1. O failover precisa ser automatico em menos de 2 minutos, e 8% dos clientes usam resolvedores que ignoram TTL abaixo de 300 segundos. Qual desenho atende?

A) Um registro CNAME para o ALB primario, com failover manual quando o time detectar a queda do portal
B) Um alias com failover do Route 53, health check no ALB, TTL de 60 e o cache do cliente ate expirar
C) Um registro A com a lista dos IPs das duas regioes e um health check por regiao, com TTL de 300
D) Um alias com roteamento por latencia apontando para as duas regioes, com TTL de 60 e sem health check

**Resposta: B**
**Explicacao:** O alias com failover so envia trafego para a regiao secundaria quando o health check do ALB principal falha, e o TTL de 60 faz a mudanca valer rapido para quem respeita cache. (A) failover manual nao atende 2 minutos. (C) o registro A nao tem failover nativo e o TTL de 300 piora o tempo de corte. (D) latencia sozinha nao detecta o ALB fora do ar, so mede desempenho.

---

### Questao 32
O carrinho de compras de um e-commerce depende de um cache Redis que roda em um no unico, e o pico da Black Friday nao pode derrubar as vendas. Perda de dado no cache e aceitavel se ele se recuperar vazio. Qual configuracao atende?

A) Redis em Replication Group, com automatic failover e cluster mode, expondo o endpoint do cluster
B) Um no Memcached de 8 GB em subnets privadas e um health check do ALB a cada 30 segundos
C) Um no Redis r5.xlarge com snapshot diario e restauracao automatica pelo cache manager
D) RDS for ElastiCache com leitura a partir da replica do Aurora e um unico endpoint de escrita

**Resposta: A**
**Explicacao:** Replication Group com automatic failover promove a replica em poucos segundos quando o primary cai, e o cluster mode distribui os dados entre shards, entao a Black Friday nao depende de um unico no. (B) e (C) seguem com um no so: o health check ou o snapshot nao devolvem o servico durante a falha. (D) RDS for ElastiCache depende de Aurora e nao substitui o cluster Redis.

---

### Questao 33
Um cluster EKS se estende por 3 AZs, mas usa um node group unico com 3 nodes e todos os pods de um deployment acabaram no mesmo node. A perda desse node derruba o servico, e o requisito e manter o workload em qualquer zona. Qual ajuste atende?

A) Migrar o cluster para ECS Fargate e deixar o scheduler distribuir as tasks pelas 3 subnets
B) Aumentar o node group unico para 9 nodes spot em uma unica Availability Zone
C) Criar um node group por Availability Zone, com topology spread constraints e um ASG por zona
D) Substituir os nodes por um node group spot unico, com capacidade maxima de 20 pods por node

**Resposta: C**
**Explicacao:** Com um node group por AZ e restricao de topologia, o scheduler do EKS espalha os pods pelas 3 zonas e a perda de um node deixa o servico em duas. (A) a distribuicao fica por conta do scheduler do Fargate, sem o controle fino que o padrao pede. (B) e (D) mantem os pods concentrados em um unico node ou em uma unica zona, o que e o problema original.

---

### Questao 34
Antes do go-live, o time quer comprovar que a aplicacao sobrevive a queda de uma AZ, a indisponibilidade do cache e a falha de uma instancia, medindo o impacto em cada etapa e revertendo o ensaio ao final. Qual servico automatiza esse teste com seguranca?

A) O Resilience Hub, que executa o ensaio no ambiente de producao e aplica as correcoes sugeridas
B) O Fault Injection Simulator, executado manualmente pelo plantao durante a janela de DR
C) O Systems Manager com um runbook de automacao disparado por um alarme do CloudWatch
D) O AWS Fault Injection Service, com conta de teste, limites de caos e rollback configurado

**Resposta: D**
**Explicacao:** O Fault Injection Service injeta falhas por etapa, mede a queda de SLO e desfaz o experimento, com os limites de caos impedindo que o ensaio escape do escopo. (A) o Resilience Hub mede e recomenda, nao executa falha controlada. (B) o Fault Injection Simulator e um simulador offline, que nao testa a aplicacao real. (C) um runbook reativo depende de o alerta chegar, o que anula o ensaio.

---

### Questao 35
A organizacao tem 180 workloads e nao sabe quais sao resilientes. O programa de DR exige um relatorio trimestral com o RTO e o RPO declarados, o estado de cada recurso e as acoes recomendadas para elevar a resiliencia. Qual servico entrega esse painel?

A) O Resilience Hub, que compara o ambiente com o RTO e o RPO definidos e lista acoes sugeridas
B) O AWS Config, que avalia regras de conformidade e envia o resultado semanal por e-mail
C) O Trusted Advisor, que lista recomendacoes de custo, seguranca e limites de servico por conta
D) O Systems Manager, que executa os runbooks de recovery e mede o tempo de execucao de cada

**Resposta: A**
**Explicacao:** O Resilience Hub agrupa os recursos por workload, compara o estado real com os objetivos de RTO e RPO do cliente e gera o plano de acoes e o relatorio exigido. (B) o Config verifica conformidade de recurso, sem semantica de desastre. (C) o Trusted Advisor da Recommendations gerais, sem objetivo de RTO ou RPO. (D) o Systems Manager executa runbook, mas nao mede a resiliencia do workload.

---

### Questao 36
Um produtor envia pedidos para uma fila SQS standard e, quando o consumidor falha, ele reinicia e reprocessa a mesma mensagem, gerando cobrancas duplicadas. O requisito e suportar retry com backoff exponencial, fila de mensagens mortas e entrega sem duplicidade do lado do consumidor. Qual desenho atende?

A) Trocar a fila para SQS FIFO com ContentBasedDeduplication e manter o consumidor sem alteracao
B) Gravar o ID do pedido no DynamoDB com condicao de atributo e ignorar a mensagem quando ele ja existir
C) Aumentar a visibilidade da mensagem para 12 horas e pedir ao consumidor que processe em lote
D) Usar SQS FIFO com MessageDeduplicationId e gravar o ID do pedido no DynamoDB antes do efeito

**Resposta: D**
**Explicacao:** FIFO entrega uma vez por MessageDeduplicationId dentro da janela de 5 minutos, a DLQ com redrive retem o que falhou, e o registro condicional no DynamoDB torna o efeito idempotente. (A) o dedupe do FIFO tem janela limitada, entao o consumidor volta a duplicar depois. (B) so no DynamoDB, sem FIFO e sem a DLQ exigida. (C) visibilidade longa apenas posterga o reprocessamento e nao evita a duplicidade.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**

## DOMINIO 3: Design High-Performing Architectures (24%)

### Questao 37
Um cache em memoria de um portal de noticias atende 3.800 requisicoes por segundo com 12 GB de dados que precisam ficar residentemente em RAM, e o uso de CPU medido e de 18%. A equipe suspeita que as instancias de uso geral estao pagando caro por vCPU que nunca usam. Qual familia de instancia EC2 resolve o caso com o menor custo por requisicao?

A) C6i, que entrega mais vCPU por dolares do que as demais familias
B) M6i, o equilibrio entre CPU e memoria para workloads mistos
C) R6i, que entrega memoria proporcional a CPU em uma instancia
D) I3, que combina RAM com cache local em NVMe

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque cache em memoria e limitado por RAM e a familia R6i entrega memoria bem maior por vCPU que C6i e M6i, entao as 12 GB residentes cabem em menos nos. (A) aumenta vCPU, que esta em 18% e nao limita o caso. (B) e o meio-termo que parece seguro e deixa metade da RAM ociosa. (D) I3 tem RAM decente, mas seu diferencial e o instance store NVMe, que nao serve para guardar dados de cache.

---

### Questao 38
Um servidor de API interno tem media de 12% de CPU, mas dispara para 100% durante 4 minutos a cada hora. Hoje roda em t3.medium e o time recebe alertas de throttling de credito toda semana. A empresa quer manter o custo proximo do atual sem deixar a API degradar. Qual configuracao atende ao workload?

A) t3.medium em modo Unlimited, com o baseline elevado para 40%
B) t3.medium em modo standard, com o numero de vCPU duplicado
C) c5.large em On-Demand, pagando a hora cheia todos os dias
D) t3.large em modo standard, com baseline de 150% por instancia

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque em t3 a CPU extra e paga com creditos: quando eles acabam, a instancia fica limitada ao baseline ou a 5%. O modo Unlimited compra creditos conforme a demanda e remove o throttling, e subir o baseline evita a taxa de CPU ociosa. (B) duplicar vCPU nao devolve credito nenhum. (C) paga o pico inteiro sem necessidade. (D) t3.large tem mais vCPU, mas a origem do alerta e o limite de credito, nao a capacidade.

---

### Questao 39
Uma fintech roda 12 microservicos em Java 17 dentro de imagens Docker, todos sem codigo nativo, e a meta e cortar 30% da fatura de EC2. O time financeiro proibe contrato de 3 anos e o pipeline de build ja suporta imagens multi-arch. Qual caminho entrega o ganho com menor risco?

A) Assinar Savings Plans de 3 anos nas familias M6i que a empresa usa hoje
B) Migrar para familias Graviton C7g, com imagens multi-arch e teste de carga
C) Migrar a aplicacao para o Aurora, reduzindo a latencia das consultas ao banco
D) Trocar o balanceador de camada 7 por um de camada 4 na entrada da plataforma

**Resposta: B**
**Explicacao:** A opcao (B) resolve porque os processadores AWS Graviton entregam de 30% a 40% mais preco por performance em workloads compativeis, sem mudanca de codigo, e o risco fica na arquitetura da imagem e no teste de carga. (A) desconto sobre a mesma arquitetura nao muda a relacao preco por desempenho. (C) Aurora afeta o banco, nao as 12 instancias de aplicacao. (D) trocar a camada do balanceador nao muda o custo de compute.

---

### Questao 40
Um volume de 4 TB em MySQL 8 sustenta 5.000 escritas por segundo no pico, mas a latencia de escrita sobe para 80 ms. O volume foi criado como gp2 sem definir tipo nem IOPS. A empresa quer reduzir a latencia sem trocar de familia e sem reescrever o banco. Qual alteracao resolve?

A) Aumentar o volume de 4 TB para 8 TB, mantendo gp2 e sem ajustes
B) Converter o volume para io2 Block Express, com 64.000 IOPS
C) Migrar o diretorio de dados do MySQL para instance store i3nvme
D) Converter o volume para gp3, com 8.000 IOPS e 500 MB/s

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque gp2 entrega 3.000 IOPS e 125 MB/s de base, e o excedente entra em creditos de burst que drenam quando a fila de I/O enche, o que produz esses 80 ms. gp3 permite provisionar 8.000 IOPS e 500 MB/s pagando so pelo excedente. (A) mais volume em gp2 nao aumenta o teto de throughput. (C) instance store e efemero e some com a parada. (B) io2 seria a resposta se os 64.000 IOPS fossem necessarios, o que o cenario nao mostra.

---

### Questao 41
Um banco Oracle de hospital precisa de 220.000 IOPS de leitura aleatoria, latencia p99 de 300 microssegundos e durabilidade de 99,999%, sem degradar quando a AWS fizer manutencao corretiva. Qual volume atende a esses tres requisitos ao mesmo tempo?

A) io2 Block Express, com 256.000 IOPS e criptografia com KMS
B) gp3, com 256.000 IOPS e 4.000 MB/s de throughput
C) st1, com 256 TB de capacidade e 500 MB/s de throughput
D) sc1, com 256.000 IOPS e 125 MB/s de throughput

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque io2 Block Express entrega ate 256.000 IOPS por volume com durabilidade de 99,999%, feita para banco que nao pode perder desempenho nem dado em manutencao corretiva. (B) gp3 para em 16.000 IOPS por volume, mesmo pagando pelo excedente. (C) st1 e HDD otimizado para throughput sequencial e nao promete IOPS nem latencia. (D) sc1 e a classe fria de arquivamento, sem promessa de IOPS.

---

### Questao 42
Um pipeline de ETL le 140 TB por noite de arquivos sequenciais do data lake e grava 40 TB de particoes por dia. A instancia atual entrega 250 MB/s e o job termina 6 horas depois do inicio. A empresa quer reduzir o tempo e a conta ao mesmo tempo. Qual tipo de volume atende aos dois?

A) gp3, com 350 MB/s de throughput e 3.000 IOPS de base
B) st1, com 350 MB/s de throughput provisionado
C) io2 Block Express, com 64.000 IOPS provisionados
D) sc1, com 500 MB/s de throughput provisionado

**Resposta: B**
**Explicacao:** A opcao (B) resolve porque st1 e HDD otimizado para throughput sequencial, chega a 500 MB/s e e o mais barato por TB para leitura e escrita em massa; as 6 horas de atraso vem de 250 MB/s, nao de falta de IOPS. (A) gp3 entrega os 350 MB/s, mas a 180 TB o custo por GB domina a fatura. (C) IOPS alto nao ajuda leitura sequencial e encarece. (D) sc1 e a classe fria, com throughput maximo menor.

---

### Questao 43
Um pipeline de transcricao de video cria ate 6 TB de arquivos intermediarios por hora, que sao lidos e descartados no mesmo dia. A empresa mantem 9 TB em EBS gp3 e pagou USD 1.900 so de espaco e IOPS no mes. Qual alteracao entrega mais desempenho com menos custo?

A) Aumentar o volume gp3 existente de 9 TB para 12 TB
B) Criar snapshots EBS diarios e restaurar o mais antigo a cada semana
C) Migrar o diretorio de trabalho para volumes i3nvme com instance store
D) Criar um EFS com throughput provisionado e Lifecycle Policy

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque arquivo temporario nao precisa sobreviver a parada, entao o instance store NVMe do i3nvme entrega dezenas de milhares de IOPS e latencia de microssegundos sem pagar por espaco. (A) mais espaco gp3 encarece de forma linear e nao muda a latencia. (B) snapshot cobra por GB guardado e restaurar leva tempo. (D) EFS e o servico certo para arquivo compartilhado, mas custa por GB e nao substitui cache local de bloco.

---

### Questao 44
Um cluster de 6 nos de inferencia de ML precisa ler 1,5 GB por segundo do volume EBS e mover 2,5 GB por segundo entre os nos, mas cada instancia para em 10 Gbps de rede agregada mesmo com 16 vCPU. Qual opcao libera a largura de banda necessaria?

A) Ativar EBS optimization na instancia atual m5.8xlarge
B) Aumentar o volume EBS de 1 TB para 4 TB mantendo a instancia
C) Criar uma subnet dedicada com faixa de CIDR maior e mais enderecos
D) Migrar os nos para c5n.9xlarge, que tem EBS optimization ativa e 25 Gbps

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque instancias M5 acima de m5.4xlarge nao vem com EBS optimization e a rede agregada para em 10 Gbps, o que corta os dois cenarios do cluster; a c5n.9xlarge e network-optimized, tem 25 Gbps e EBS optimization habilitada. (A) EBS optimization resolve so o lado do volume, nao o teto de rede. (B) mais volume nao aumenta banda. (C) mais enderecos IP nao ampliam throughput.

---

### Questao 45
Um solver de elementos finitos roda 12 nos em MPI que trocam 900 mensagens por segundo entre processos. O time mediu 240 microssegundos entre nos colocados em subnets diferentes e precisa chegar abaixo de 20. Qual placement group atende a esse requisito?

A) spread, distribuindo os 12 nos em 3 AZs
B) cluster, com os 12 nos na mesma AZ e no mesmo host quando possivel
C) partition, com 4 particoes de 3 nos cada
D) nenhuma, o gargalo esta no dimensionamento de CPU de cada no

**Resposta: B**
**Explicacao:** A opcao (B) acerta porque cluster placement group junta os membros no mesmo rack ou host e mantem o trafego dentro de uma AZ, que e o que derruba a comunicacao entre processos para microssegundos. (A) spread existe para distribuir e aumentar resiliencia, e piora a latencia. (C) partition so permite centenas de grupos, sem ganho de latencia. (D) CPU sobrando nao muda limite de rede. A contrapartida e depender de uma AZ.

---

### Questao 46
Uma aplicacao web precisa crescer de 4 para 8 instancias mantendo enderecamento estatico. A VPC foi desenhada com um /24 por AZ, mas so o primeiro /26 virou subnet publica, um em cada uma das 3 AZs. Cada instancia c5.9xlarge aceita ate 15 ENIs e cada ENI ocupa uma subnet. Qual plano cobre o desenho sem alterar o CIDR da VPC?

A) Estender o CIDR da VPC de /16 para /12 e criar subnets maiores
B) Adicionar um ENI de cada subnet publica para cada instancia, sem criar subnets
C) Dividir cada /24 em 4 subnets /26 e manter as instancias em uma subnet por AZ
D) Mover as subnets de aplicacao para a rota 0.0.0.0/0 do internet gateway

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque um ENI so existe dentro de uma subnet, e cada /24 comporta 4 blocos /26, o que da 12 subnets e 12 faixas para as 8 instancias, dentro do limite de 15 interfaces. (A) mudar o CIDR da VPC e operacao invasiva e nao cria faixas uteis. (B) com so 3 subnets /26, cada instancia fica limitada a 3 interfaces. (D) apontar a rota para o IGW expoe as instancias, nao cria endereco.

---

### Questao 47
Um cluster HPC de 32 nos roda MPI com 100 Gbps por instancia e frames de 9001 bytes. Hoje os nos estao espalhados por 3 AZs e a comunicacao com quadro grande falha justamente quando o trafego atravessa a fronteira de AZ. Qual acao corrige o problema sem trocar o tipo de instancia?

A) Ativar SR-ENA e limitar o MTU 9001 aos nos que estao dentro da mesma AZ
B) Manter MTU 9001 em todas as subnets e aumentar a MTU do internet gateway
C) Ativar Enhanced Networking com ENA e padronizar MTU 1500 em todas as subnets
D) Habilitar jumbo frames em uma subnet por AZ e replicar o trafego entre elas

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque MTU 9001 so funciona entre recursos que se enxergam dentro da mesma AZ, porque atravessar equipamento sem suporte a jumbo frame faz o quadro ser descartado ou fragmentado, e SR-ENA e o modo de rede com criptografia que entrega 100 Gbps em HPC. (B) MTU nao se propaga pelo gateway. (C) ENA padrao nao chega a 100 Gbps. (D) replicar entre subnets de AZs diferentes mantem o mesmo problema.

---

### Questao 48
Uma loja virtual tem pico previsivel de 7x entre 0h e 2h de sexta, na Black Friday, e alem disso variacao diaria entre 60% e 100% do volume normal que so aparece em tempo real. A latencia de resposta precisa cair antes do pico. Qual politica cobre os dois casos?

A) Step scaling disparado por alarmes de CPU acima de 80%
B) Target tracking em 40% de CPU, como unica politica do grupo
C) Scheduled scaling com 4 instancias fixas apenas na janela de 0h a 2h
D) Scheduled scaling com min 4 e max 20, junto de target tracking em 55% de CPU

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque scheduled scaling sobe o minimo antes do pico conhecido, sem esperar sinal do monitoramento, e o target tracking em 55% reage a variacao diaria que ninguem consegue prever. (A) step scaling depende de alarme, que em pico de 7x chega sempre tarde. (B) so target tracking deixa a sexta com 4 instancias. (C) mantem capacidade fixa e parada fora da janela, sem reagir a variacao.

---

### Questao 49
Um job de reprocessamento de imagens roda 6 vezes por dia, cada execucao de 2 horas, com checkpoint a cada 90 segundos e prazo as 6h. A empresa roda 10 instancias On-Demand o dia inteiro e precisa absorver as 30 instancias exigidas no pico das 4h sem perder mais de 2 minutos de trabalho. Qual desenho entrega isso?

A) Instancias Spot de uma unica familia, a mais barata do mercado, com checkpoint
B) Instancias On-Demand com minimo 20 e maximo 40, sem uso de Spot
C) Auto Scaling com base On-Demand de 10 e capacidade Spot adicional, com checkpoint
D) Instancias reservadas de 1 ano em 3 AZs, com capacidade reservada de 100%

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque o limite de 2 minutos de retrabalho impede Spot puro, entao a base On-Demand garante o que ja comecou e o Spot cobre o excedente, com o checkpoint limitando a perda em cada interrupcao. (A) uma familia so faz a interrupcao simultanea ser quase certa. (B) custa de 5 a 10 vezes mais e ignora o perfil tolerante do job. (D) Spot nao pode ser coberto por reserva, sao modelos exclusivos.

---

### Questao 50
Um servidor de jogos hospeda partidas para 400 mil conexoes simultaneas, exige que cada jogador veja o mesmo IP publico em qualquer regiao e usa um protocolo com versao UDP que muda a cada trimestre. Qual desenho atende a isso?

A) ALB com IP estatico, listener UDP e WAF Full na frente
B) NLB com IP estatico por instancia alvo e health check customizado
C) Classic Load Balancer com listener TCP e elastic IP em cada alvo
D) NLB com IP estatico, roteamento por caminho e associacao com WAF

**Resposta: B**
**Explicacao:** A opcao (B) acerta porque NLB opera na camada 4, suporta UDP, mantem o IP de origem, aceita IP estatico por instancia alvo e escala para milhoes de conexoes sem custo de TLS. (A) ALB e camada 7 e nao fala UDP. (C) CLB e a geracao anterior, com menor performance e sem suporte a UDP. (D) NLB nao faz roteamento por caminho nem aceita WAF, que so integra com ALB.

---

### Questao 51
Uma equipe de 12 desenvolvedores implanta um monolito em Java empacotado em Docker, com banco gerenciado, e precisa de ALB, rolling deploy, auto scaling e certificado SSL sem manter infraestrutura. Qual servico cobre o caso com menos trabalho de operacao?

A) ECS com EC2, gerenciado por um cluster de 6 nos com Windows Server
B) Lambda, empacotando a aplicacao como imagem de container e alias
C) EC2 com User Data e AMI customizada, mantendo o ALB na frente
D) Elastic Beanstalk, com environment apoiado em ALB e SQS

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque Elastic Beanstalk sobe a aplicacao em container, cria ALB, certificado, rolling deploy e auto scaling gerenciado, que e exatamente o escopo de uma aplicacao web de um time sem plataforma. (A) ECS com EC2 transfere ao cliente a administracao do cluster, trabalho que o time quer eliminar. (B) Lambda tem timeout e cold start, que nao combinam com um monolito com sessao. (C) e o caminho manual, sem ganho de operacao.

---

### Questao 52
Cada criacao de objeto no S3 dispara um job de 8 segundos de CPU que depois e descartado, com 6.000 uploads nos picos de lancamento e nenhum trafego entre 1h e 6h. Hoje sao 12 instancias EC2 ligadas o dia inteiro. Em 512 MB o job leva 20 s e em 1.792 MB leva 7 s. Qual opcao tem o menor custo total no mes?

A) Lambda acionado por evento de criacao de objeto no S3, com memoria de 1.792 MB
B) Fargate com service autoscaling entre 0 e 12 tasks e minimo de 4 tasks
C) EC2 Spot com 8 instancias e Auto Scaling agendado por horario
D) SQS com 4 instancias EC2 On-Demand ativas dia e noite, em polling

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque Lambda cobra GB-segundo, e memoria vezes duracao fica proximo nos dois testes, 10,2 contra 12,5, entao o que derruba a fatura e parar de pagar 12 instancias o dia inteiro. (B) Fargate cobra por vCPU e memoria enquanto a task roda, e o minimo de 4 paga a noite inteira. (C) Spot exige checkpoint, que o cenario nao tem. (D) manter 4 instancias ligadas custa o mes inteiro.

---

## DOMINIO 4: Design Cost-Optimized Architectures (20%)

### Questao 53
Um banco relacional interno roda 24x7 ha dois anos em 6 instancias r6i.2xlarge, com curva de uso estavel. A empresa quer o maior desconto possivel, mas a plataforma pode migrar de familia em 6 meses, quando a licenca do sistema de calculo for renovada. Qual opcao de compra atende as duas coisas?

A) Reserved Instances de 3 anos com pagamento antecipado total, na familia r6i atual
B) Reserved Instances Convertible de 3 anos, com pagamento parcial antecipado
C) Reserved Instances de 1 ano com pagamento antecipado total
D) Savings Plans de 1 ano, em vez de Reserved Instances

**Resposta: B**
**Explicacao:** A opcao (B) acerta porque o desconto maximo vem do prazo de 3 anos, e Convertible mantem esse prazo permitindo trocar a familia ou o tamanho por instancias On-Demand equivalentes, o que importa se a plataforma migrar em 6 meses. (A) tem o desconto de 3 anos mas trava na familia r6i. (C) 1 ano entrega cerca da metade do desconto. (D) e mais flexivel, mas o prazo curto derruba o desconto.

---

### Questao 54
Uma loja de varejo passou o ano migrando entre familias: m6i no backoffice, c6i no checkout, c7g no catalogo, e abriu uma nova regiao em sao paulo. A empresa quer um unico compromisso que cubra tudo, mesmo com o mix entre as familias mudando a cada trimestre. Qual plano atende?

A) Compute Savings Plan, que cobre qualquer familia e regiao, alem de Fargate e Lambda
B) EC2 Instance Savings Plan da familia m6i, cobrindo qualquer tamanho dela
C) Reserved Instances Convertible de 3 anos em c6i, trocadas a cada trimestre
D) EC2 Instance Savings Plan da regiao atual, sem cobrir a nova regiao de sao paulo

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque Compute Savings Plan cobra por hora de uso em uma unica moeda e vale para qualquer instancia EC2 em qualquer familia, tamanho e regiao, alem de Fargate e Lambda, entao o mix e a abertura nao interrompem o compromisso. (B) e (D) sao EC2 Instance Savings Plans, que travam em familia, tamanho e regiao. (C) Convertible permite trocar, mas exige comprar e trocar por etapas.

---

### Questao 55
A area de dados precisa de 120 vCPU em horario comercial, porem a fila noturna de reprocessamento cresce ate 600 e nenhuma execucao pode perder mais de 5 minutos de trabalho. Qual combinacao cobre a fila por inteiro e reduz o custo sem ponto unico de falha de capacidade?

A) EC2 Fleet 100% Spot, com strategy lowest-price e sem capacidade On-Demand
B) 600 vCPU On-Demand com Savings Plan Compute de 3 anos e nenhum uso de Spot
C) EC2 Fleet com 120 vCPU On-Demand de base, 480 vCPU Spot e capacity-optimized
D) 600 vCPU Spot em uma unica familia, com capacity-optimized e sem Discount

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque o limite de 5 minutos de retrabalho impede 100% Spot, porque a fila noturna herda a interrupcao; a base On-Demand garante o minimo e o Spot cobre o excedente tolerante, com Discount de 10% a 20% sobre a parte garantida. (A) e (D) colocam tudo em capacidade interrompivel e lowest-price em uma familia so concentra o risco. (B) paga o pico como se fosse a media.

---

### Questao 56
Uma montadora tem licenca de banco Oracle vendida por socket, com 2 licencas para 4 sockets, e o contrato de suporte exige que a alocacao de nucleos da maquina virtual nao mude de socket. O hardware dedicado custa USD 1.100 por mes. Qual opcao mantem a licenca valida?

A) Reserved Instances padrao, com licenca trazida pelo cliente e sem host dedicado
B) Savings Plans Compute, que cobre o custo da licenca de banco gerenciado
C) Instancias em hardware compartilhado, com licenca vendida por vCPU
D) Dedicated Hosts, com o socket fixado e a licenca do cliente em BYOL

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque licenca por socket so vale se a maquina virtual inteira cair num unico socket fisico, e Dedicated Host e a unica forma de reservar esse socket; a AWS nao licencia Oracle de graca, entao a economia continua sendo trazer a propria licenca. (A) e (B) deixam a VM migrar entre sockets e invalidam o contrato. (C) licenca por vCPU nao equivale a socket para fins contratuais.

---

### Questao 57
A diretoria aprovou compromisso de 3 anos para 24 instancias c6i.xlarge, mas o caixa libera apenas 40% do valor do contrato e a area financeira nao tolera imobilizar o restante. Qual Opcao de Compra entrega o desconto de 3 anos com o menor desembolso inicial?

A) Partial Upfront, com parte do valor adiantado e o restante em 12 parcelas mensais
B) All Upfront de 3 anos, com 100% do valor do contrato no primeiro dia
C) No Upfront de 3 anos, com 100% do valor dividido em 36 parcelas mensais
D) All Upfront de 1 ano, renovando o compromisso de 12 em 12 meses

**Resposta: A**
**Explicacao:** Com 3 anos, a opcao (A) entrega praticamente o mesmo desconto de All Upfront antecipando cerca de metade do valor, e (C) e o unico modo sem desembolso inicial, por isso e a isca do enunciado: tem o menor desconto e o maior total pago no periodo. (B) imobiliza 100% do valor e viola a restricao de caixa. (D) trocar 1 ano por 3 corta o desconto pela metade.

---

### Questao 58
O Compute Optimizer apontou 18 instancias m5.2xlarge com 12% de CPU media e 3 com 6%, ao longo de 90 dias. A empresa ia assinar Savings Plans Compute de 3 anos para as 21. Qual sequencia reduz o custo total dos 3 anos?

A) Assinar o plano de 3 anos nas 21 instancias atuais e redimensionar depois
B) Redimensionar para m5.large e m5.xlarge, medir 2 semanas e so entao assinar
C) Assinar Reserved Instances de 1 ano para as 3 ociosas e manter as 18 demais
D) Migrar as 21 para Spot, com checkpoint horario e sem compromisso

**Resposta: B**
**Explicacao:** A opcao (B) acerta porque compromisso de 3 anos sobre capacidade ociosa paga por anos o que nao e usado, e o Compute Optimizer usa dados de 14 dias para recomendar; redimensionar primeiro define o tamanho real e o compromisso vem depois com desconto integral. (A) e o erro classico: o plano cobre a capacidade comprada, nao a usada, e por 3 anos. (C) trata 3 de 21 unidades. (D) o cenario fala de uso estavel, nao interrompivel.

---

### Questao 59
A empresa contracted um Compute Savings Plan para 60 instancias EC2 em 3 familias e 2 regioes, 8 tasks Fargate e 30 milhoes de invocacoes de Lambda por mes. O relatorio mostra 12% das horas ainda cobrando On-Demand. Qual leitura do alcance do plano esta correta?

A) O plano cobre as instancias EC2 das familias e regioes declaradas no compromisso
B) O plano cobre qualquer servico com uso horario, inclusive RDS e transferencia
C) O plano cobre EC2, Fargate e Lambda nas 3 familias e 2 regioes, mas nao RDS nem transferencia
D) O plano cobre EC2 e Fargate, e o Lambda precisa ser coberto por Reserved Instances

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque Compute Savings Plan vale para EC2, Fargate, Lambda e SageMaker em qualquer familia, tamanho e regiao, e o que sobra em On-Demand e o uso acima do compromisso, como esses 12%. (A) descreve EC2 Instance Savings Plan, que trava em familia, tamanho e regiao e nao cobre Fargate nem Lambda. (B) e falso: RDS, DynamoDB, S3 e transferencia tem outros modelos. (D) Reserved Instances sao exclusivas de EC2.

---

### Questao 60
Dois microservicos conversam 400 MB por segundo em horario de pico, o frontend fala com o S3 e o painel consulta o DynamoDB, tudo em 3 AZs da VPC principal. A fatura de transferencia chegou a USD 1.800 e o time quer reduzir esse valor. Qual acao age na causa do custo?

A) Migrar os tres servicos para uma unica AZ, mantendo as subnets separadas por NACL
B) Trocar o trafego interservico por chamadas SQS com filtro de conteudo
C) Reduzir o volume de 400 MB por segundo com compressao gzip no proxy
D) Recolocar as subnets de aplicacao e de banco em faixas correspondentes, por AZ

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque transferencia dentro da mesma AZ e gratis e entre AZs e cobrada nos dois sentidos, entao o custo vem do fala-fala cruzando as tres AZs; alinhar as faixas faz o roteamento resolver na mesma AZ. (A) reduz o custo e destroi a alta disponibilidade que sustenta a operacao. (B) SQS desacopla os servicos, mas o dado continua atravessando as AZs. (C) comprimir reduz bytes, e nao muda a tarifa por transferencia entre AZs.

---

### Questao 61
Um pipeline de deteccao de fraude grava 1,2 TB por mes em 60 milhoes de objetos pequenos e consulta cada um 3 vezes. O custo de requisicoes passou de USD 2.400, enquanto o de armazenamento ficou abaixo de USD 60. Qual mudanca reduz a fatura?

A) Reduzir as chamadas de GET com cache e consolidar os objetos em arquivos maiores
B) Comprar Reserved Instances para o EC2 que faz as leituras do bucket
C) Mover todos os objetos para o S3 Glacier Flexible Retrieval
D) Ativar versioning no bucket e compactar manualmente as versoes antigas

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque o S3 cobra por requisicao, e 180 milhoes de GET de objetos pequenos pesam muito mais que os 1,2 TB armazenados, entao so reduzir o numero de chamadas derruba a conta. (B) Reserved Instances afetam apenas a maquina que le, e a fatura aqui e do S3. (C) Glacier Flexible Retrieval tem taxa por retrieve e por minuto de restore, piorando leitura frequente. (D) versioning multiplica objetos e bytes, sem cortar uma requisicao.

---

### Questao 62
Uma funcao Lambda de transformacao roda 400.000 invocacoes por mes a 512 MB, com duracao media de 20 segundos cada. O time experimentou 1.792 MB e a duracao caiu para 7 segundos, mas a fatura subiu cerca de 20%. Qual leitura correta do modelo de preco?

A) Lambda cobra por vCPU segundo, e por isso a fatura subiu com a memoria maior
B) Lambda cobra por invocacao e pela memoria configurada, ignorando a duracao real
C) Lambda cobra GB-segundo, entao memoria maior e tempo menor precisam ser recalculados juntos
D) Lambda cobra apenas pelo tempo de execucao, e a memoria nao altera o custo

**Resposta: C**
**Explicacao:** A opcao (C) acerta porque o GB-segundo e o produto de memoria por duracao: 0,512 GB por 20 s e 1,792 GB por 7 s, ou seja 10,2 contra 12,5 GB-segundo por invocacao, alta de cerca de 20%, mais a taxa por requisicao. (A) nao existe cobranca por vCPU, memoria e tempo sao os dois fatores. (B) ignora a duracao, que e justamente o que mudou. (D) e a mesma inversao, so que ignorando a memoria.

---

### Questao 63
As subnets privadas de um ambiente de homologacao saem para a internet por dois NAT Gateways, um por AZ, com consumo medio de 7 TB por mes e USD 1.100 na fatura de rede. O orcamento foi cortado em 30%. Qual acao entrega o corte sem criar ponto unico de falha de saida?

A) Rotear S3 e DynamoDB por VPC endpoints de gateway, que nao passam pelo NAT Gateway
B) Desligar um dos NAT Gateways e aceitar que 50% do trafego falhe em caso de falha
C) Trocar o NAT Gateway por uma instancia T3.micro com a mesma faixa de enderecos
D) Mover as subnets privadas para a rota direta do internet gateway

**Resposta: A**
**Explicacao:** A opcao (A) acerta porque o NAT Gateway cobra por hora e por GB processado, e boa parte dos 7 TB vai para S3 e DynamoDB, alcancaveis por VPC endpoint do tipo gateway, que e gratis e nao passa pelo NAT. (B) economiza uma hora de Gateway e cria ponto unico de falha. (C) instancia T3.micro e mais barata, mas a performance e a disponibilidade ficam a cargo do cliente. (D) remover o NAT tira o masquerade das subnets privadas e nao reduz tarifa.

---

### Questao 64
Um ALB distribui 900 requisicoes por segundo com 12 regras de listener, respondendo com arquivos de 2 KB, e custa USD 460 por mes. A aplicacao tem 3 dominios e a regra /assets responde bem menos que a /api. Qual acao reduz o custo do balanceador?

A) Mover o trafego estatico de /assets para o CloudFront e reduzir o numero de regras
B) Migrar o ALB para NLB, mantendo as 12 regras de listener
C) Criar mais um ALB em cada uma das 3 AZs para dividir o trafego
D) Aumentar o keep-alive do grupo de destino, reduzindo novas conexoes por segundo

**Resposta: B**
**Explicacao:** (B) e a que corta a despesa do balanceador: o ALB cobra hora de uso mais LCU, e o LCU soma o maximo entre novas conexoes, bytes processados, avaliacoes de regra e conexoes ativas; NLB e camada 4, cobra menos por LCU e nao avalia caminho nem host, o que elimina as 12 avaliacoes. (A) e a solucao de arquitetura para conteudo estatico, mas nao responde a pergunta, que e o custo do balanceador. (C) soma hora de uso. (D) afeta so uma dimensao do LCU.

---

### Questao 65
Um ERP financeiro roda em Aurora PostgreSQL com 1 instancia de escrita e 2 de leitura, uma em cada uma de 3 AZs, com 80 GB de Provisioned IOPS e 400 GB de storage, gastando USD 3.100 por mes. O contrato exige que a leitura nunca falhe. Onde esta o custo que o preco da instancia nao explica?

A) nos snapshots diarios e nos logs de aceleracao do cluster Aurora
B) apenas no trafego do balanceador, que fica em outra conta de custo
C) no trafego de entrada e saida entre a aplicacao e o banco na mesma regiao
D) nas 3 copias de storage, nas 2 replicas de leitura e nos IOs por chamada de API

**Resposta: D**
**Explicacao:** A opcao (D) acerta porque o Aurora distribui cada escrita em 3 AZs, entao o storage e multiplicado por 3, cada replica de leitura custa uma instancia, e a camada de armazenamento cobra por volume e por chamada de API, o que domina quando o ERP roda muitas consultas pequenas. (A) e (B) redirecionam o custo para outro lugar. (C) trafego entre recursos da mesma conta, dentro ou entre AZs, nao gera tarifa de internet.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**
