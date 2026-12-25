# AWS Certified Solutions Architect - Simulado 01 (SAA-C03)
## Total: 65 Questões | Tempo Recomendado: 130 minutos

---

## DOMÍNIO 1: Design Secure Architectures (30%)

### Questão 01
Uma rede com 1.200 instâncias EC2 em três contas AWS passou por uma auditoria que encontrou chaves de acesso do IAM registradas em dois repositórios Git. A política interna proíbe credenciais de longa duração, e a aplicação será implantada nas 1.200 instâncias sem alteração de código. Qual opção atende à política com o menor número de intervenções?

A) Anexar uma função do IAM às instâncias por meio de um instance profile e remover as access keys dos usuários do IAM
B) Guardar as access keys no Secrets Manager e injetá-las na inicialização de cada instância com um script
C) Manter as access keys e reduzir o período de rotação de 90 para 30 dias em todas as contas
D) Habilitar a criptografia padrão do EBS e restringir as access keys às contas de homologação

**Resposta: A**
**Explicação:** O instance profile entrega credenciais temporárias pelo serviço de metadados a partir da função da instância, sem segredo no código nem no disco. (B) encurta a janela de exposição, mas continua embutindo credencial de longa duração na máquina, o que a política veda. (C) apenas aperta o intervalo de rotação e mantém a credencial persistente. (D) criptografar o EBS protege dado em repouso e não encosta nas keys achadas no Git.

---

### Questão 02
Na conta 111122223333, um bucket S3 de pedidos concede leitura à role PedidosLeitura da conta 444455556666, e a empresa parceira criou esse role com uma política que permite apenas S3:ListBucket. Na hora de abrir um objeto vem AccessDenied. Qual leitura explica o resultado observado?

A) A bucket policy tem precedência sobre a IAM policy, então a leitura do objeto deveria funcionar
B) O erro ocorre porque o s3:ListBucket exige assinatura SigV4 versão 2.0 configurada no bucket
C) Ambas as permissões precisam autorizar a ação, e um Deny explícito presente em qualquer delas prevalece
D) A conta parceira deve assumir a role por federação SAML em vez de usar uma policy de identidade

**Resposta: C**
**Explicação:** Em acesso entre contas as duas políticas são avaliadas juntas, e ListBucket autoriza listar o bucket, não abrir o objeto. (A) está errado porque bucket policy não substitui a IAM policy no acesso entre contas. (B) A versão da assinatura não muda o resultado de autorização, e o sintoma e autorização. (D) A forma de obtenção da role muda nada na avaliação das duas políticas. O par GetObject na policy da role resolve o caso.

---

### Questão 03
Uma organização tem 240 contas e 3.100 contratadas. O acesso delas precisa ficar restrito a recursos marcados com a tag TimeSheet=Ativo, vir do IP corporativo ou da VPN, e ser revogado em até 4 horas quando o contrato termina. Qual arquitetura entrega isso sem uma IAM policy por conta e sem usuários do IAM?

A) Criar um usuário do IAM por contratada com senha própria e forçar rotação de senha a cada 4 horas
B) Usar o IAM Identity Center com permission sets, acesso por atributo e sessão de no máximo 4 horas
C) Assumir uma role compartilhada com a conta de origem livre e revogar a chave manualmente no fim
D) Distribuir SCP com Deny em ec2:RunInstances para qualquer conta sem a tag TimeSheet=Ativo

**Resposta: B**
**Explicação:** O Identity Center resolve os quatro pontos de uma vez: identidade federada, permission set por perfil, acesso por atributo e sessão de duração curta. (A) recria o problema do usuário do IAM e da distribuição em massa de credenciais. (C) deixa o acesso dependente de revogação manual, o oposto do prazo de 4 horas. (D) A SCP filtra ações, e não rotula recursos, então não consegue negar por atributo.

---

### Questão 04
A conta 111122223333 é dona de um bucket com 40 TB de notas fiscais que o time de dados da conta 444455556666 precisa ler. A regra da empresa proíbe chave de acesso permanente e objeto público, e a aplicação parceira roda em 12 EC2. Qual combinação concede esse acesso com o menor privilégio?

A) Conceder s3:GetObject na conta dona do bucket e uma IAM policy de leitura ampla na conta que acessa
B) Deixar o bucket com leitura pública e compensar com uma lista de IPs no firewall da aplicação
C) Copiar os objetos para uma conta intermediária e compartilhar o login dela com o time de dados
D) Conceder GetObject por prefixo e ListBucket limitado no bucket, com policy de leitura na role da conta de dados

**Resposta: D**
**Explicação:** O padrão de acesso entre contas exige permissão na conta do recurso e permissão na role da conta que chama, e o prefixo estreito entrega o menor privilégio. (A) concede acesso a todos os objetos, o oposto do requisito de restrição por área. (B) expõe os dados na internet e depende de um controle fora da AWS. (C) duplica 40 TB e cria um novo segredo compartilhado, sem qualquer controle de acesso fino.

---

### Questão 05
Uma empresa quer que um time central de plataforma crie roles IAM padronizadas em 300 contas-membro, sem poder conceder privileges como IAM:PassRole para perfil administrativo, criar policy de permissão total ou editar a boundary já existente. Qual recurso do IAM resolve isso mantendo as policies versionadas no Git?

A) Anexar uma permissions boundary às roles criadas e um SCP de negação de ações sensíveis na OU
B) Conceder AdministratorAccess em cada conta-membro e compensar com auditoria continua de uso
C) Criar uma role de administração com MFA e aprovação manual em cada criação de role solicitada
D) Distribuir uma IAM policy de identidade com Allow e Deny fixos nas 300 contas-membro

**Resposta: A**
**Explicação:** A boundary define o teto de permissão da role, e o SCP fecha as ações sensíveis mesmo quando um admin local erra, cobrindo as duas metades da política. (B) mantém o poder total em cada conta e depende de detecção. (C) resolve criação, mas não limita o que já foi criado em outro momento. (D) A policy de identidade não impede a conta de criar role nova com permissão ampla.

---

### Questão 06
Uma empresa com 14 contas e 870 usuários IAM precisa migrar para acesso federado, mantendo o IdP corporativo atual, com três perfis de acesso e MFA obrigatório em toda sessão administrativa. Qual arquitetura entrega isso com menor effort operacional?

A) Manter os 870 usuários do IAM e exigir MFA no console de cada conta, com uma policy por perfil de acesso
B) Apagar os usuários do IAM e distribuir access keys por perfil, com rotação mensal e cofre de senhas
C) Habilitar o IAM Identity Center com IdP externo, permission sets por perfil e acesso por atributo
D) Criar uma role assumida por usuário e um portal no CloudFront para centralizar o ponto de login

**Resposta: C**
**Explicação:** O Identity Center cria e gerencia as funções nas contas de destino a partir do IdP corporativo, com sessão temporária e MFA no provedor. (A) mantém o volume de 870 contas e não federação. (B) reintroduz credencial de longa duração exatamente onde a migração queria removê-la. (D) O portal resolve apresentação, não emissão de credencial nem perfil por conta.

---

### Questão 07
Um fornecedor de antifraude, dono da conta 444455556666, precisa ler um bucket da conta 111122223333 durante um contrato de 24 meses. A política exige que a AWS aceite o acesso apenas quando o fornecedor provar que foi ele a iniciar a sessão, e o identificador não pode ficar em texto puro no código. Qual arquitetura atende?

A) Criar um usuário do IAM na conta dona do bucket e entregar as access keys ao fornecedor em um cofre
B) Criar uma role com trust policy por conta e ExternalId, com o valor guardado no Secrets Manager do fornecedor
C) Colocar o ID da conta em um Allow na role do fornecedor e pedir confiança a conta dona do bucket
D) Publicar o bucket com Block Public Access desativado e uma condição de IP do fornecedor no recurso

**Resposta: B**
**Explicação:** O ExternalId é a defesa contra o ataque do delegado confuso: a trust policy só aceita a sessão se o fornecedor apresentar o valor, e o valor fica no Secrets Manager dele. (A) credencial permanente não prova a intenção de quem chamou. (C) quando um principal externo assume um role, a conta dona da role é tratada como o recurso, então o ID do fornecedor ali não prova nada. (D) abre o bucket para a internet e IP não é prova de intenção.

---

### Questão 08
A organização tem 260 contas e uma política que exige MFA na conta root, proíbe criar recursos fora de duas regiões e proíbe apagar trilhas do CloudTrail. A exceção é a conta de quebra de vidro, que precisa manter esses recursos. Qual controle atende à política?

A) Um script diário que detecta as três infrações, abre chamado e mantém MFA ativo na conta root
B) Uma IAM policy de identidade com Deny aplicada a todos os usuários das contas-membro da organização
C) Um AWS Config rule por região que corrige a conta quando um recurso surge fora da lista aprovada
D) Um SCP anexado à OU com Deny dessas ações, com a conta de quebra de vidro fora do escopo

**Resposta: D**
**Explicação:** O SCP é avaliado antes de qualquer policy de identidade e também vale para a conta root de cada conta-membro, e a conta de exceção fica em outra OU. (A) e (C) detectam e reagem depois que o recurso indevido já foi criado. (B) Uma policy de identidade não alcança a conta root e não cobre ações feitas por service-linked roles. Um Deny do SCP não pode ser contornado por admin local.

---

### Questão 09
Um CMK gerenciado pela empresa protege RDS e S3, e um desenvolvedor recebeu AdministratorAccess por 30 minutos durante um incidente. A política exige que ninguém desabilite a chave, edite a key policy ou agende a deleção, exceto duas roles de quebra de vidro da conta de segurança. Onde essa restrição deve ser escrita?

A) Na key policy da CMK, com Deny explícito e um Allow apenas para as duas roles de quebra de vidro
B) Em uma IAM policy de identidade com Deny, anexada aos grupos de desenvolvedores de cada conta
C) Em um AWS Config rule que monitora o estado da chave e a religa quando Finds desabilitação
D) Em um KMS grant temporâneo criado pelo administrador durante cada janela de acesso emergencial

**Resposta: A**
**Explicação:** Um Deny explícito na key policy não pode ser contornado por nenhuma identidade, nem por admin nem pela conta root da organização. (B) só alcança as identidades que recebem a policy e deixa de fora quem usa outro caminho. (C) A reação acontece depois da ação, e uma chave desabilitada derruba o acesso nesse intervalo. (D) grant concede acesso temporário, e não é um mecanismo de proibição permanente.

---

### Questão 10
Um serviço de pagamentos grava 1.200.000 objetos pequenos por mês no S3 com SSE-KMS, e a fatura do KMS já representa 38% do custo de armazenamento da empresa. A chave precisa continuar gerenciada pela empresa, com rotação anual e trilha de auditoria. Qual mudança reduz esse custo sem perder controle?

A) Trocar a criptografia do servidor para SSE-S3 e manter a chave de negócio em um bucket separado da aplicação
B) Habilitar o S3 Bucket Keys no bucket, mantendo SSE-KMS e a mesma CMK gerenciada pela empresa
C) Substituir a CMK por um alias que aponte para a chave gerenciada pela AWS, reduzindo chamadas de API
D) Criptografar cada objeto com envelope encryption e gravar a chave de dados no mesmo prefixo

**Resposta: B**
**Explicação:** O Bucket Key faz o S3 gerar uma chave de dados com a CMK uma única vez e reutilizá-la, o que derruba o número de chamadas ao KMS no workload de muitos objetos pequenos. (A) troca a chave da empresa por chave gerenciada pela AWS, contrariando o requisito de controle. (C) O alias aponta para a mesma chave e não reduz chamadas. (D) gravar a chave de dados junto do objeto destrói a criptografia.

---

### Questão 11
A empresa guarda dados de produção e de homologação no mesmo serviço, e a auditoria exige que um objeto de produção nunca possa ser lido por uma função de homologação, mesmo com kms:Decrypt na IAM policy. Além disso, os logs de auditoria precisam de chave distinta da chave de dados. Qual arquitetura atende?

A) Criar uma CMK por conta e uma IAM policy de identidade em cada conta, sem condição adicional
B) Usar a mesma CMK com duas aliases diferentes e uma bucket policy separando os prefixos de cada ambiente
C) Criptografar com Encryption Context app=prod e app=homologacao, com CMK separada para o CloudTrail
D) Criar duas CMKs na mesma região e um KMS grant por aplicação, com o ID do grant dentro da key policy

**Resposta: C**
**Explicação:** O Encryption Context entra no cálculo da criptografia, então o mesmo texto claro com app=homologacao não decifra o objeto gravado com app=prod, mesmo com a mesma permissão. (A) sem condição, quem tem kms:Decrypt decifra os dois ambientes. (B) alias e bucket policy não separam contexto de criptografia. (D) O grant dá permissão por operação, e não vincula o dado a um ambiente; seu ID não pertence a key policy.

---

### Questão 12
Uma aplicação de e-commerce opera em seis regiões e o mesmo conjunto de dados precisa ser lido e gravado em todas, com administração de chave centralizada e trilha de auditoria única. A chave está hoje em us-east-1 e o time proibiu exportar material de chave para fora da AWS. Qual arquitetura atende?

A) Criar seis CMKs e um alias com o mesmo nome apontando para cada chave regional correspondente
B) Manter uma única CMK em us-east-1 e conceder kms:Decrypt cross-region para as contas consumidoras
C) Exportar o material da chave e importar uma CMK em cada região com o KMS ImportKey
D) Criar uma multi-region key com chaves relacionadas em cada região e a mesma key policy

**Resposta: D**
**Explicação:** A multi-region key tem uma chave primária e chaves de réplica relacionadas nas outras regiões, com o mesmo material e administração única, que é o que o cenário exige. (A) alias é um atalho local e não atravessa região. (B) A CMK é regional, e não há chamada cross-region para decifrar com ela. (C) O KMS não exporta material de chave gerenciada pelo cliente, o que torna essa opção inexistente.

---

### Questão 13
Uma organização com 420 contas descobriu três buckets com leitura pública, e a política de segurança proíbe que qualquer objeto fique acessível pela internet. O requisito é prevenir o evento, e não apenas detectá-lo depois. Qual combinação atende à política?

A) Habilitar o S3 Block Public Access no nível de conta em todas as contas e no nível da organização, após remover as ACLs públicas
B) Criar uma bucket policy em cada um dos três buckets afetados, negando o wildcard do principal e monitorando os novos
C) Rodar o Macie em todas as contas e abrir chamado automático quando um bucket novo se tornar público
D) Aplicar uma SCP que negue PutBucketAcl e PutBucketPolicy em todas as contas da organização

**Resposta: A**
**Explicação:** O Block Public Access no nível de conta trava os quatro caminhos de exposição, e o nível de organização garante o mesmo nas contas novas. (B) A bucket policy é recusada quando o Block Public Access está ativo, além de não cobrir a conta nova. (C) O Macie detecta dado sensível e avisa, mas não impede a publicação. (D) A SCP quebra quem precisa de bucket policy e não protege o ARN. Antes de ativar, as ACLs públicas precisam sair.

---

### Questão 14
Um bucket legado com 1.900 objetos concede public-read por ACL em dois prefixos, e a aplicação que o consome será migrada no próximo trimestre. A empresa quer eliminar o uso de ACL sem interromper o acesso autorizado dos dois sistemas internos. Qual caminho atende?

A) Converter cada concessão de ACL em uma IAM policy de identidade e depois remover a ACL do bucket
B) Ativar Object Ownership como Bucket owner enforced e mover as permissões para a bucket policy
C) Executar um script que remova os grants public-read e manter as ACLs habilitadas no bucket
D) Copiar os objetos para um bucket novo sem ACL, trocar a aplicação e aposentar o bucket legado

**Resposta: B**
**Explicação:** Com Bucket owner enforced as ACLs são desabilitadas de vez, os objetos passam a pertencer a conta dona e toda a autorização passa a estar na bucket policy, sem interromper os dois sistemas. (A) ACL é uma concessão no recurso e não vira policy de identidade sozinha. (C) O requisito era eliminar o uso de ACL, e o script mantém a dependência. (D) resolveria, mas impõe migração de dados e de código, contra o prazo do trimestre.

---

### Questão 15
Um aplicativo móvel envia fotos de 1,5 GB direto para o S3, e o time não pode distribuir credenciais AWS dentro do aplicativo. O link precisa valer 10 minutos, permitir apenas operação de escrita, e toda emissão deve aparecer no CloudTrail. Qual arquitetura atende?

A) Entregar ao aplicativo credenciais temporárias do STS com sessão de 1 hora para assinar cada requisição
B) Deixar o prefixo de upload público para escrita e validar o content type esperado no próprio S3
C) Habilitar o S3 Transfer Acceleration e distribuir as access keys do backend no aplicativo
D) Gerar a presigned URL com SigV4 no backend, válida por 10 minutos, com uma role de IAM por usuário

**Resposta: D**
**Explicação:** A URL assinada é emitida pelo backend com a role dele, expira em 10 minutos e só autoriza PUT, e a chamada que a gera fica registrada no CloudTrail da conta. (A) entrega credencial ao dispositivo, que a política proíbe, e o STS não é a solução de upload direto. (B) prefixo público viola a política mesmo com validação de tipo. (C) Transfer Acceleration melhora throughput e não resolve autenticação, e levar key para o app é o oposto do pedido.

---

### Questão 16
Um cluster ECS roda 40 tasks em subnets privadas, sem rota para internet, e cada task lê a senha do banco no Secrets Manager e grava arquivos no S3. O security group libera apenas 443 de saída, e a empresa quer tirar o NAT gateway do desenho. Qual arquitetura atende?

A) Criar uma interface VPC endpoint para o Secrets Manager com private DNS e um gateway endpoint para o S3
B) Liberar rota para o internet gateway e compensar com uma condition de origem IP no Secrets Manager
C) Trocar o Secrets Manager por variáveis de ambiente na task definition e manter o NAT gateway existente
D) Criar um gateway endpoint para o Secrets Manager e um endpoint de interface para o S3

**Resposta: A**
**Explicação:** Endpoint de interface resolve o Secrets Manager com private DNS e permanece dentro da VPC, e o gateway endpoint do S3 é grátis e não usa NAT, então o tráfego não sai da AWS. (B) internet gateway expõe a saída e a condition de IP não substitui a segmentação. (C) manter o NAT contraria o objetivo de custo e de superfície. (D) Os tipos estão trocados: gateway endpoint só existe para S3 e DynamoDB.

---

### Questão 17
Um ALB recebe tráfego da internet nas subnets públicas e envia para tasks ECS em subnets privadas na porta 8080. O time de redes exige que o filtro por origem IP seja aplicado no nível de subnet, com regras de entrada e saída independentes, barrando o bloco 203.0.113.0/24 da porta 5432. Qual controle resolve?

A) Um security group por subnet que nega a origem e libera a resposta, replicado nas três subnets do banco
B) Um AWS Network Firewall na VPC com regra de bloqueio por IP e outra para o tráfego das tasks
C) Uma network ACL nas subnets do banco, com entrada do ALB e retorno explícito para as portas 1024-65535
D) Um egress-only internet gateway com regra de origem na route table, mantendo a NACL no padrão accept

**Resposta: C**
**Explicação:** A NACL é stateless e por isso precisa da regra de retorno para as portas efêmeras 1024-65535, senão as respostas do Postgres são descartadas mesmo com a entrada liberada. (A) security group é stateful e não existe como unidade de subnet. (B) Network Firewall inspeciona tráfego em VPC, e não entrega o filtro stateless exigido pela regra de redes. (D) egress-only governa rota de saída para internet e não bloqueia origem na entrada.

---

### Questão 18
Um portal B2B roda atrás de um ALB com certificado público do ACM, recebe 4.000 requisições por segundo e sofreu injeção SQL além de um pico de 2 Tbps no trimestre. A empresa quer WAF em camada 7 e proteção DDoS com SLA de resposta em 15 minutos. Qual combinação atende?

A) Shield Advanced sozinho, com o WAF criado apenas no CloudFront para proteger a origem dos ataques
B) WAF no ALB com regra de IP e a proteção padrão do CloudFront, sem custo adicional de assinatura
C) Network Firewall na VPC do ALB com assinatura de ataque e o WAF bloqueando requisição por host
D) WAF no ALB com regras gerenciadas e Shield Advanced, com o certificado emitido pelo ACM

**Resposta: D**
**Explicação:** O WAF age em camada 7 onde a injeção SQL acontece e o ALB aceita WAF, e o Shield Advanced entrega a proteção DDoS avançada com SLA de resposta e suporte 24x7. (A) Shield Advanced cobre volumetria, e não bloqueia injeção SQL. (B) A proteção padrão existe em toda conta, mas não traz SLA nem detecção de ataque em camada de aplicação. (C) Network Firewall é stateful e não assina camada 7 do ALB.

---

### Questão 19
A security team precisa montar a linha do tempo de um acesso indevido em contas filhas, descobrir quem desabilitou um log de auditoria, avaliar se 40 recursos seguem um padrão da empresa e transformar o achado em correção automática. Qual conjunto cobre as quatro necessidades?

A) CloudTrail, Macie, Inspector e WAF, configurados em cada conta filha com envio ao bucket central
B) GuardDuty, Organizations, Trusted Advisor e Inspector, com os findings enviados ao Security Hub
C) CloudTrail para o registro, Detective para a correlação, Config com correção e Security Hub no painel
D) WAF, Firewall Manager, Control Tower e Organizations, com relatório semanal enviado por SNS

**Resposta: C**
**Explicação:** CloudTrail registra quem chamou a API, Detective correlaciona CloudTrail, Flow Logs e DNS em um grafo, e Config corrige o desvio do padrão, tudo orquestrado pelo Security Hub. (A) Macie acha dado sensível e Inspector acha CVE, nenhum monta linha do tempo. (B) GuardDuty e detecção de ameaça e o Trusted Advisor não corrige recurso. (D) WAF e Firewall Manager são controle de borda.

---

## DOMÍNIO 2: Design Resilient Architectures (26%)

### Questão 20
Um portal stateless roda em 6 instâncias t3.large em uma VPC de 3 AZs atrás de um ALB. O requisito é continuar atendendo quando uma AZ inteira for perdida, sem mudança de código e sem duplicar custo de banco de dados. Qual configuração atende?

A) Espelhar as 6 instâncias em uma subnet pública e usar um NLB com IP estático por Availability Zone
B) Promover as 6 máquinas para a família m6i.2xlarge e mantê-las todas na mesma Availability Zone
C) Fazer backup nightly das 6 instâncias e restaurar na região secundária quando o ALB falhar
D) Distribuir as instâncias em subnets de 3 AZs, com Auto Scaling e health check do ALB

**Resposta: D**
**Explicação:** Com as 6 instâncias espalhadas em 3 AZs o ALB continua recebendo nas duas sobreviventes, e o Auto Scaling repõe a capacidade perdida usando o health check do próprio ALB. (A) NLB é camada 4 e todas as máquinas continuam na mesma região, sem ganho de zona. (B) trocar de família não protege contra a perda de AZ, e a família m6i está no mesmo padrão de preço aqui. (C) backup e restauração não são disponibilidade: o RTO vira horas.

---

### Questão 21
Um banco relacional de pedidos tem RPO de 1 minuto e RTO de 3 minutos para falha de instância, e o time de suporte exige que o endereço de conexão da aplicação não mude. Qual opção do RDS atende os dois requisitos?

A) Uma réplica de leitura na mesma região, com o aplicativo conectado no endpoint da réplica de leitura
B) Uma instância com Multi-AZ habilitado e o endpoint da instância, que faz failover automático
C) Uma réplica de leitura em outra região, com o aplicativo resolvendo o endereço por DNS dinâmico
D) Snapshots diários restaurados manualmente em uma instância nova assim que a falha é detectada

**Resposta: B**
**Explicação:** Multi-AZ replica os logs de transação de forma síncrona para a standby e a AWS promove a standby mantendo o mesmo endpoint, o que entrega RPO próximo de zero e RTO em minutos. (A) réplica de leitura tem lag e não promove a escrita automaticamente. (C) DNS dinâmico não troca o endpoint primário nem garante promoção. (D) restauração manual quebra o RTO de 3 minutos.

---

### Questão 22
Um cluster Aurora PostgreSQL com 3 réplicas de leitura alimenta um painel que sofre com latência. O padrão exige que o painel leia de uma réplica e que o failover da writer mantenha o mesmo endereço para as escritas. Qual endpoint a aplicação deve usar?

A) O endpoint do cluster, que roteia leituras para o reader endpoint e aponta para a nova writer após o failover
B) O writer endpoint, com todas as consultas indo para a writer e o painel marcado como somente leitura
C) O reader endpoint apontado para o IP fixo de uma réplica, trocado manualmente a cada manutenção
D) A string de conexão da writer com o parâmetro read preference desativado no cluster inteiro

**Resposta: A**
**Explicação:** O cluster endpoint absorve as duas funções: ele faz load balancing no reader endpoint e, após o failover, passa a apontar para a writer promovida, sem mudar a string de conexão. (B) manda as leituras do painel para a writer, o oposto do objetivo de reduzir a carga. (C) amarrar em IP de uma réplica reintroduz ponto único e manutenção manual. (D) desativar read preference concentra tudo na writer.

---

### Questão 23
Uma empresa com clientes na Europa e nos EUA roda Aurora PostgreSQL como banco principal em sa-east-1 e exige que uma região inteira vire primária em menos de 1 minuto, com RPO inferior a 1 segundo e sem intervenção humana. Qual recurso atende?

A) Uma réplica de leitura Aurora na segunda região, consultada pelo aplicativo quando a região principal cair
B) Um snapshot diário da Aurora com restauração manual na região secundária, executada pelo plantão
C) Uma Aurora Global Database, cuja região secundária recebe a promoção de leitura em segundos
D) Uma réplica entre regiões com lag reduzido e leitura liberada diretamente para a aplicação

**Resposta: C**
**Explicação:** A Aurora Global Database mantém a secundária em log shipping contínuo, com RPO normalmente abaixo de 1 segundo, e a promoção de leitura leva a região secundária a writer em poucos segundos. (A) e (D) são réplicas de leitura: há lag, e a promoção manual consome tempo do time. (B) restauração de snapshot depende de ação humana e entrega RTO de horas. Com Global Database, o plano de DR vira uma promoção.

---

### Questão 24
Um RDS PostgreSQL de 2 TB exige restauração para um ponto arbitrário das 14h de ontem, com perda máxima de 5 minutos, e o custo de armazenamento de backup não pode passar de USD 900 por mês. Qual configuração atende?

A) Snapshots manuais diários, mantidos por 30 dias, com restauração completa a partir do último snapshot
B) Backup automático com janela de 7 dias e retenção máxima de 35 dias, usando PITR para o horário desejado
C) Backup automático com retenção de 7 dias, ampliado com uma cópia manual diária do snapshot
D) Replicação assíncrona para uma instância de leitura, usada como cópia para qualquer ponto no tempo

**Resposta: B**
**Explicação:** O backup automático alimenta o PITR dentro da janela e a retenção máxima de 35 dias cobre o dia anterior, com custo previsível dentro do orçamento. (A) O snapshot manual restaura o estado do snapshot, não um horário arbitrário. (C) A retenção de 7 dias com cópias manuais não forma um histórico contínuo consultável. (D) réplica de leitura não é backup versionado do banco.

---

### Questão 25
Um cluster Oracle RAC em 4 instâncias EC2, em subnets distintas de uma região, precisa compartilhar o mesmo volume de 4 TB com leitura e escrita simultâneas. O padrão exige que o banco não fique indisponível quando a AZ do volume falhar. Qual arquitetura atende?

A) Um volume EBS gp3 por instância, com cópia de dados entre as 4 instâncias pelo próprio protocolo do RAC
B) Um volume io2 com Multi-Attach, anexado as 4 instâncias dentro da mesma Availability Zone
C) Um snapshot EBS diário restaurado em um volume novo é anexado manualmente a cada instância
D) Um volume EBS em cada Availability Zone, com replicação artesanal dos blocos entre as instâncias ativas

**Resposta: B**
**Explicação:** O Multi-Attach permite anexar o mesmo volume io2 em várias instâncias da mesma AZ, o que é o que o Oracle RAC espera. (A) quatro volumes exigem aplicação de replicação e não entregam o disco compartilhado. (C) restaurar e reanexar manualmente quebra a disponibilidade. (D) O padrão multi-AZ do RDS é o que garante o disco compartilhado com failover, não EBS com replicação artesanal.

---

### Questão 26
Um bucket de documentos contratuais guarda 9 TB e, há 3 semanas, um processo de ETL apagou 1.200 objetos que o negócio precisa recuperar. A empresa quer impedir exclusão acidental e erro de código nos próximos 7 anos. Qual combinação aplica?

A) Habilitar o Object Lock em modo de governança e replicar o bucket para outra conta da organização
B) Manter a replicação entre regiões ativa e usar o CloudTrail para recuperar os objetos apagados
C) Habilitar o versionamento e configurar o Lifecycle para mover versões antigas para o Glacier
D) Habilitar o versionamento com MFA Delete e um Object Lock em compliance no bucket

**Resposta: D**
**Explicação:** O Object Lock em compliance impede a exclusão até de um admin durante o prazo, e o versionamento com MFA Delete evita que o processo de ETL apague versões por acidente. (A) governança permite ao dono do bucket remover o lock, o que não protege a regra de 7 anos. (B) CloudTrail registra a chamada, mas não devolve o objeto. (C) mover versões para o Glacier reduz custo, mas não impede a exclusão.

---

### Questão 27
Uma lei exige que a cópia dos dados de clientes europeus resida em regiões europeias, e o time de DR exige que uma versão atualizada esteja disponível em uma segunda região em até 15 minutos. Qual combinação de replicação do S3 atende aos dois requisitos?

A) Same-Region Replication com uma réplica de leitura do KMS ativa nas duas contas e nenhuma cópia internacional
B) Cross-Region Replication com filtro por tag de dados e um bucket de origem na região eu-west-1
C) Replicação entre contas com Same-Region Replication e Cross-Region Replication combinadas
D) Cross-Region Replication com o filtro por tag, do bucket de origem para um bucket em eu-central-1

**Resposta: C**
**Explicação:** A mesma região atende à residência de dados em conta e região europeias com latência baixa, e a CRR leva a versão para outra região dentro da janela de 15 minutos. (A) e (B) não entregam a segunda região ou a residência desejada. (D) A CRR resolve o DR, mas o destino fica na mesma região de origem do bucket, o que colide com a exigência europeia quando a origem não é europeia.

---

### Questão 28
Uma plataforma de RH tem 40 TB de dados e o negócio aceita ficar 12 horas fora do ar em caso de desastre regional, com perda máxima de 24 horas de dados. O orçamento de DR é de USD 3.000 por mês. Qual padrão de DR atende?

A) Backup-and-restore com backups incrementais e um runbook versionado de criação da infraestrutura
B) Warm standby rodando a aplicação completa, em escala reduzida, na região secundária o tempo todo
C) Active-active com as duas regiões recebendo tráfego e dados replicados de forma bidirecional
D) Pilot light com o banco em replicação contínua e a camada de aplicação sob demanda

**Resposta: A**
**Explicação:** Backup-and-restore é o único dos quatro cujo custo cabe em USD 3.000 e cujo RTO de algumas horas é compatível com as 12 horas aceitas pelo negócio. (B) warm standby entrega RTO de minutos e cobra infraestrutura ativa na região secundária. (C) active-active é o mais caro dos quatro e entrega RTO de segundos, o que aqui é desperdício. (D) pilot light é o intermediário, com custo acima do orçamento informado.

---

### Questão 29
Uma corretora tem 900 usuários simultâneos e exige RTO de 10 minutos e RPO de 30 segundos, sem perder sessão nem transferência em andamento. O custo de DR pode chegar a USD 40.000 por mês. Qual padrão atende?

A) Backup-and-restore com snapshots a cada 15 minutos e um CloudFormation pronto na região secundária
B) Active-active com as duas regiões ativas, replicação bidirecional e Route 53 roteando por latência
C) Pilot light com o banco em replicação contínua e um Auto Scaling mínimo de duas tasks na secundária
D) Warm standby com a região secundária em tamanho mínimo e réplica de leitura Aurora síncrona

**Resposta: B**
**Explicação:** RTO de 10 minutos com RPO de 30 segundos só é possível com as duas regiões recebendo tráfego e escrita, e o roteamento por latência do Route 53 leva o cliente para a região saudável. (A) snapshot e restauração não entregam RPO de 30 segundos. (C) O pilot light deixa a aplicação parada até o evento, o que estoura o RTO. (D) O warm standby em tamanho mínimo tem RTO de dezenas de minutos.

---

### Questão 30
Uma loja varejista tem RDS MySQL e um bucket S3, com exigência de RTO de 1 hora para o banco e de 15 minutos para o catálogo, e 6 contas na organização. Qual definição de RPO e RTO nesses recursos atende o menor downtime contratável?

A) RPO de 1 hora e RTO de 1 hora para o banco, com PITR de 35 dias em um cluster Aurora
B) RPO de 1 minuto e RTO de 6 horas para o catálogo, com replicação assíncrona entre regiões
C) RPO de 15 minutos e RTO de 1 hora no banco, com Aurora entre regiões e snapshot diário no S3
D) RPO de 1 hora e RTO de 15 minutos no catálogo, com o CloudFront servindo a versão antiga em cache

**Resposta: C**
**Explicação:** RTO de 1 hora no banco e RPO de 15 minutos são o par que a Aurora entre regiões entrega com folga, e o snapshot diário do S3 respeita o RTO de 15 minutos do catálogo, com todo o RTO abaixo do limite contratável. (A) e (B) misturam os valores e burlam o requisito do catálogo. (D) inverter os dois números faz o catálogo falhar o RTO de 15 minutos.

---

### Questão 31
Um ALB em sa-east-1 atende o portal principal e um ALB de reserva existe em us-east-1. O failover precisa ser automático em menos de 2 minutos, e 8% dos clientes usam resolvedores que ignoram TTL abaixo de 300 segundos. Qual arquitetura atende?

A) Um registro CNAME para o ALB primário, com failover manual quando o time detectar a queda do portal
B) Um alias com failover do Route 53, health check no ALB, TTL de 60 e o cache do cliente até expirar
C) Um registro A com a lista dos IPs das duas regiões e um health check por região, com TTL de 300
D) Um alias com roteamento por latência apontando para as duas regiões, com TTL de 60 e sem health check

**Resposta: B**
**Explicação:** O alias com failover só envia tráfego para a região secundária quando o health check do ALB principal falha, e o TTL de 60 faz a mudança valer rápido para quem respeita cache. (A) failover manual não atende 2 minutos. (C) O registro A não tem failover nativo e o TTL de 300 piora o tempo de corte. (D) latência sozinha não detecta o ALB fora do ar, só mede desempenho.

---

### Questão 32
O carrinho de compras de um e-commerce depende de um cache Redis que roda em um nó único, e o pico da Black Friday não pode derrubar as vendas. Perda de dado no cache é aceitável se ele se recuperar vazio. Qual configuração atende?

A) Redis em Replication Group, com automatic failover e cluster mode, expondo o endpoint do cluster
B) Um nó Memcached de 8 GB em subnets privadas e um health check do ALB a cada 30 segundos
C) Um nó Redis r5.xlarge com snapshot diário e restauração automática pelo cache manager
D) RDS for ElastiCache com leitura a partir da réplica do Aurora e um único endpoint de escrita

**Resposta: A**
**Explicação:** Replication Group com automatic failover promove a réplica em poucos segundos quando o primary cai, e o cluster mode distribui os dados entre shards, então a Black Friday não depende de um único no. (B) e (C) seguem com um nó só: o health check ou o snapshot não devolvem o serviço durante a falha. (D) RDS for ElastiCache depende de Aurora e não substitui o cluster Redis.

---

### Questão 33
Um cluster EKS se estende por 3 AZs, mas usa um node group único com 3 nodes e todos os pods de um deployment acabaram no mesmo node. A perda desse node derruba o serviço, e o requisito é manter o workload em qualquer zona. Qual ajuste atende?

A) Migrar o cluster para ECS Fargate e deixar o scheduler distribuir as tasks pelas 3 subnets
B) Aumentar o node group único para 9 nodes spot em uma única Availability Zone
C) Criar um node group por Availability Zone, com topology spread constraints e um ASG por zona
D) Substituir os nodes por um node group spot único, com capacidade máxima de 20 pods por node

**Resposta: C**
**Explicação:** Com um node group por AZ e restrição de topologia, o scheduler do EKS espalha os pods pelas 3 zonas e a perda de um node deixa o serviço em duas. (A) A distribuição fica por conta do scheduler do Fargate, sem o controle fino que o padrão pede. (B) e (D) mantém os pods concentrados em um único node ou em uma única zona, o que é o problema original.

---

### Questão 34
Antes do go-live, o time quer comprovar que a aplicação sobrevive à queda de uma AZ, à indisponibilidade do cache e à falha de uma instância, medindo o impacto em cada etapa e revertendo o ensaio ao final. Qual serviço automatiza esse teste com segurança?

A) O Resilience Hub, que executa o ensaio no ambiente de produção e aplica as correções sugeridas
B) O Fault Injection Simulator, executado manualmente pelo plantão durante a janela de DR
C) O Systems Manager com um runbook de automação disparado por um alarme do CloudWatch
D) O AWS Fault Injection Service, com conta de teste, limites de caos e rollback configurado

**Resposta: D**
**Explicação:** O Fault Injection Service injeta falhas por etapa, mede a queda de SLO e desfaz o experimento, com os limites de caos impedindo que o ensaio escape do escopo. (A) O Resilience Hub mede e recomenda, não executa falha controlada. (B) O Fault Injection Simulator é um simulador offline, que não testa a aplicação real. (C) Um runbook reativo depende de o alerta chegar, o que anula o ensaio.

---

### Questão 35
A organização tem 180 workloads e não sabe quais são resilientes. O programa de DR exige um relatório trimestral com o RTO e o RPO declarados, o estado de cada recurso e as ações recomendadas para elevar a resiliência. Qual serviço entrega esse painel?

A) O Resilience Hub, que compara o ambiente com o RTO e o RPO definidos e lista ações sugeridas
B) O AWS Config, que avalia regras de conformidade e envia o resultado semanal por e-mail
C) O Trusted Advisor, que lista recomendações de custo, segurança e limites de serviço por conta
D) O Systems Manager, que executa os runbooks de recovery e mede o tempo de execução de cada

**Resposta: A**
**Explicação:** O Resilience Hub agrupa os recursos por workload, compara o estado real com os objetivos de RTO e RPO do cliente e gera o plano de ações e o relatório exigido. (B) O Config verifica conformidade de recurso, sem semântica de desastre. (C) O Trusted Advisor da Recommendations gerais, sem objetivo de RTO ou RPO. (D) O Systems Manager executa runbook, mas não mede a resiliência do workload.

---

### Questão 36
Um produtor envia pedidos para uma fila SQS standard e, quando o consumidor falha, ele reinicia e reprocessa a mesma mensagem, gerando cobranças duplicadas. O requisito é suportar retry com backoff exponencial, fila de mensagens mortas e entrega sem duplicidade do lado do consumidor. Qual arquitetura atende?

A) Trocar a fila para SQS FIFO com ContentBasedDeduplication e manter o consumidor sem alteração
B) Gravar o ID do pedido no DynamoDB com condição de atributo e ignorar a mensagem quando ele já existir
C) Aumentar a visibilidade da mensagem para 12 horas e pedir ao consumidor que processe em lote
D) Usar SQS FIFO com MessageDeduplicationId e gravar o ID do pedido no DynamoDB antes do efeito

**Resposta: D**
**Explicação:** FIFO entrega uma vez por MessageDeduplicationId dentro da janela de 5 minutos, a DLQ com redrive retém o que falhou, e o registro condicional no DynamoDB torna o efeito idempotente. (A) O dedupe do FIFO tem janela limitada, então o consumidor volta a duplicar depois. (B) só no DynamoDB, sem FIFO e sem a DLQ exigida. (C) visibilidade longa apenas posterga o reprocessamento e não evita a duplicidade.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**

## DOMÍNIO 3: Design High-Performing Architectures (24%)

### Questão 37
Um cache em memória de um portal de notícias atende 3.800 requisições por segundo com 12 GB de dados que precisam ficar permanentemente em RAM, e o uso de CPU medido é de 18%. A equipe suspeita que as instâncias de uso geral estão pagando caro por vCPU que nunca usam. Qual família de instância EC2 resolve o caso com o menor custo por requisição?

A) C6i, que entrega mais vCPU por dólares do que as demais famílias
B) M6i, o equilíbrio entre CPU e memória para workloads mistos
C) R6i, que entrega memória proporcional a CPU em uma instância
D) I3, que combina RAM com cache local em NVMe

**Resposta: C**
**Explicação:** A opção (C) acerta porque cache em memória é limitado por RAM e a família R6i entrega memória bem maior por vCPU que C6i e M6i, então as 12 GB residentes cabem em menos nos. (A) aumenta vCPU, que está em 18% e não limita o caso. (B) é o meio-termo que parece seguro e deixa metade da RAM ociosa. (D) I3 tem RAM decente, mas seu diferencial é o instance store NVMe, que não serve para guardar dados de cache.

---

### Questão 38
Um servidor de API interno tem média de 12% de CPU, mas dispara para 100% durante 4 minutos a cada hora. Hoje roda em t3.medium e o time recebe alertas de throttling de crédito toda semana. A empresa quer manter o custo próximo do atual sem deixar a API degradar. Qual configuração atende ao workload?

A) t3.medium em modo Unlimited, com o baseline elevado para 40%
B) t3.medium em modo standard, com o número de vCPU duplicado
C) c5.large em On-Demand, pagando a hora cheia todos os dias
D) t3.large em modo standard, com baseline de 150% por instância

**Resposta: A**
**Explicação:** A opção (A) acerta porque em t3 a CPU extra e paga com créditos: quando eles acabam, a instância fica limitada ao baseline ou a 5%. O modo Unlimited compra créditos conforme a demanda e remove o throttling, e subir o baseline evita a taxa de CPU ociosa. (B) duplicar vCPU não devolve crédito nenhum. (C) paga o pico inteiro sem necessidade. (D) t3.large tem mais vCPU, mas a origem do alerta e o limite de crédito, não a capacidade.

---

### Questão 39
Uma fintech roda 12 microsserviços em Java 17 dentro de imagens Docker, todos sem código nativo, e a meta é cortar 30% da fatura de EC2. O time financeiro proíbe contrato de 3 anos e o pipeline de build já suporta imagens multi-arch. Qual caminho entrega o ganho com menor risco?

A) Assinar Savings Plans de 3 anos nas famílias M6i que a empresa usa hoje
B) Migrar para famílias Graviton C7g, com imagens multi-arch e teste de carga
C) Migrar a aplicação para o Aurora, reduzindo a latência das consultas ao banco
D) Trocar o balanceador de camada 7 por um de camada 4 na entrada da plataforma

**Resposta: B**
**Explicação:** A opção (B) resolve porque os processadores AWS Graviton entregam de 30% a 40% mais preço por performance em workloads compatíveis, sem mudança de código, e o risco fica na arquitetura da imagem e no teste de carga. (A) desconto sobre a mesma arquitetura não muda a relação preço por desempenho. (C) Aurora afeta o banco, não as 12 instâncias de aplicação. (D) trocar a camada do balanceador não muda o custo de compute.

---

### Questão 40
Um volume de 4 TB em MySQL 8 sustenta 5.000 escritas por segundo no pico, mas a latência de escrita sobe para 80 ms. O volume foi criado como gp2 sem definir tipo nem IOPS. A empresa quer reduzir a latência sem trocar de família e sem reescrever o banco. Qual alteração resolve?

A) Aumentar o volume de 4 TB para 8 TB, mantendo gp2 e sem ajustes
B) Converter o volume para io2 Block Express, com 64.000 IOPS
C) Migrar o diretório de dados do MySQL para instance store i3nvme
D) Converter o volume para gp3, com 8.000 IOPS e 500 MB/s

**Resposta: D**
**Explicação:** A opção (D) acerta porque gp2 entrega 3.000 IOPS e 125 MB/s de base, e o excedente entra em créditos de burst que drenam quando a fila de I/O enche, o que produz esses 80 ms. gp3 permite provisionar 8.000 IOPS e 500 MB/s pagando só pelo excedente. (A) mais volume em gp2 não aumenta o teto de throughput. (C) instance store é efêmero e some com a parada. (B) io2 seria a resposta se os 64.000 IOPS fossem necessários, o que o cenário não mostra.

---

### Questão 41
Um banco Oracle de hospital precisa de 220.000 IOPS de leitura aleatória, latência p99 de 300 microssegundos e durabilidade de 99,999%, sem degradar quando a AWS fizer manutenção corretiva. Qual volume atende a esses três requisitos ao mesmo tempo?

A) io2 Block Express, com 256.000 IOPS e criptografia com KMS
B) gp3, com 256.000 IOPS e 4.000 MB/s de throughput
C) st1, com 256 TB de capacidade e 500 MB/s de throughput
D) sc1, com 256.000 IOPS e 125 MB/s de throughput

**Resposta: A**
**Explicação:** A opção (A) acerta porque io2 Block Express entrega até 256.000 IOPS por volume com durabilidade de 99,999%, feita para banco que não pode perder desempenho nem dado em manutenção corretiva. (B) gp3 para em 16.000 IOPS por volume, mesmo pagando pelo excedente. (C) st1 é um HDD otimizado para throughput sequencial e não promete IOPS nem latência. (D) sc1 é a classe fria de arquivamento, sem promessa de IOPS.

---

### Questão 42
Um pipeline de ETL lê 140 TB por noite de arquivos sequenciais do data lake e grava 40 TB de partições por dia. A instância atual entrega 250 MB/s e o job termina 6 horas depois do início. A empresa quer reduzir o tempo e a conta ao mesmo tempo. Qual tipo de volume atende aos dois?

A) gp3, com 350 MB/s de throughput e 3.000 IOPS de base
B) st1, com 350 MB/s de throughput provisionado
C) io2 Block Express, com 64.000 IOPS provisionados
D) sc1, com 500 MB/s de throughput provisionado

**Resposta: B**
**Explicação:** A opção (B) resolve porque st1 é um HDD otimizado para throughput sequencial, chega a 500 MB/s e é o mais barato por TB para leitura e escrita em massa; as 6 horas de atraso vêm de 250 MB/s, não de falta de IOPS. (A) gp3 entrega os 350 MB/s, mas a 180 TB o custo por GB domina a fatura. (C) IOPS alto não ajuda leitura sequencial e encarece. (D) sc1 é a classe fria, com throughput máximo menor.

---

### Questão 43
Um pipeline de transcrição de vídeo cria até 6 TB de arquivos intermediários por hora, que são lidos e descartados no mesmo dia. A empresa mantém 9 TB em EBS gp3 e pagou USD 1.900 só de espaço e IOPS no mês. Qual alteração entrega mais desempenho com menos custo?

A) Aumentar o volume gp3 existente de 9 TB para 12 TB
B) Criar snapshots EBS diários e restaurar o mais antigo a cada semana
C) Migrar o diretório de trabalho para volumes i3nvme com instance store
D) Criar um EFS com throughput provisionado e Lifecycle Policy

**Resposta: C**
**Explicação:** A opção (C) acerta porque arquivo temporário não precisa sobreviver a parada, então o instance store NVMe do i3nvme entrega dezenas de milhares de IOPS e latência de microssegundos sem pagar por espaço. (A) mais espaço gp3 encarece de forma linear e não muda a latência. (B) snapshot cobra por GB guardado e restaurar leva tempo. (D) EFS é o serviço certo para arquivo compartilhado, mas custa por GB e não substitui cache local de bloco.

---

### Questão 44
Um cluster de 6 nós de inferência de ML precisa ler 1,5 GB por segundo do volume EBS e mover 2,5 GB por segundo entre os nos, mas cada instância para em 10 Gbps de rede agregada mesmo com 16 vCPU. Qual opção libera a largura de banda necessária?

A) Ativar EBS optimization na instância atual m5.8xlarge
B) Aumentar o volume EBS de 1 TB para 4 TB mantendo a instância
C) Criar uma subnet dedicada com faixa de CIDR maior e mais endereços
D) Migrar os nós para c5n.9xlarge, que tem EBS optimization ativa e 25 Gbps

**Resposta: D**
**Explicação:** A opção (D) acerta porque instâncias M5 acima de m5.4xlarge não vem com EBS optimization e a rede agregada para em 10 Gbps, o que corta os dois cenários do cluster; a c5n.9xlarge e network-optimized, tem 25 Gbps e EBS optimization habilitada. (A) EBS optimization resolve só o lado do volume, não o teto de rede. (B) mais volume não aumenta banda. (C) mais endereços IP não ampliam throughput.

---

### Questão 45
Um solver de elementos finitos roda 12 nós em MPI que trocam 900 mensagens por segundo entre processos. O time mediu 240 microssegundos entre nos colocados em subnets diferentes e precisa chegar abaixo de 20. Qual placement group atende a esse requisito?

A) spread, distribuindo os 12 nós em 3 AZs
B) cluster, com os 12 nós na mesma AZ e no mesmo host quando possível
C) partition, com 4 partições de 3 nós cada
D) Nenhuma, o gargalo está no dimensionamento de CPU de cada no

**Resposta: B**
**Explicação:** A opção (B) acerta porque cluster placement group junta os membros no mesmo rack ou host e mantém o tráfego dentro de uma AZ, que é o que derruba a comunicação entre processos para microssegundos. (A) spread existe para distribuir e aumentar resiliência, e piora a latência. (C) partition só permite centenas de grupos, sem ganho de latência. (D) CPU sobrando não muda limite de rede. A contrapartida e depender de uma AZ.

---

### Questão 46
Uma aplicação web precisa crescer de 4 para 8 instâncias mantendo endereçamento estático. A VPC foi desenhada com um /24 por AZ, mas só o primeiro /26 virou subnet pública, um em cada uma das 3 AZs. Cada instância c5.9xlarge aceita até 15 ENIs e cada ENI ocupa uma subnet. Qual plano cobre o desenho sem alterar o CIDR da VPC?

A) Estender o CIDR da VPC de /16 para /12 e criar subnets maiores
B) Adicionar uma ENI de cada subnet pública para cada instância, sem criar subnets
C) Dividir cada /24 em 4 subnets /26 e manter as instâncias em uma subnet por AZ
D) Mover as subnets de aplicação para a rota 0.0.0.0/0 do internet gateway

**Resposta: C**
**Explicação:** A opção (C) acerta porque uma ENI só existe dentro de uma subnet, e cada /24 comporta 4 blocos /26, o que da 12 subnets e 12 faixas para as 8 instâncias, dentro do limite de 15 interfaces. (A) mudar o CIDR da VPC e operação invasiva e não cria faixas úteis. (B) com só 3 subnets /26, cada instância fica limitada a 3 interfaces. (D) apontar a rota para o IGW expõe as instâncias, não cria endereço.

---

### Questão 47
Um cluster HPC de 32 nós roda MPI com 100 Gbps por instância e frames de 9001 bytes. Hoje os nós estão espalhados por 3 AZs e a comunicação com quadro grande falha justamente quando o tráfego atravessa a fronteira de AZ. Qual ação corrige o problema sem trocar o tipo de instância?

A) Ativar SR-ENA e limitar o MTU 9001 aos nós que estão dentro da mesma AZ
B) Manter MTU 9001 em todas as subnets e aumentar a MTU do internet gateway
C) Ativar Enhanced Networking com ENA e padronizar MTU 1500 em todas as subnets
D) Habilitar jumbo frames em uma subnet por AZ e replicar o tráfego entre elas

**Resposta: A**
**Explicação:** A opção (A) acerta porque MTU 9001 só funciona entre recursos que se enxergam dentro da mesma AZ, porque atravessar equipamento sem suporte a jumbo frame faz o quadro ser descartado ou fragmentado, e SR-ENA é o modo de rede com criptografia que entrega 100 Gbps em HPC. (B) MTU não se propaga pelo gateway. (C) ENA padrão não chega a 100 Gbps. (D) replicar entre subnets de AZs diferentes mantêm o mesmo problema.

---

### Questão 48
Uma loja virtual tem pico previsível de 7x entre 0h e 2h de sexta, na Black Friday, e além disso variação diária entre 60% e 100% do volume normal que só aparece em tempo real. A latência de resposta precisa cair antes do pico. Qual política cobre os dois casos?

A) Step scaling disparado por alarmes de CPU acima de 80%
B) Target tracking em 40% de CPU, como única política do grupo
C) Scheduled scaling com 4 instâncias fixas apenas na janela de 0h a 2h
D) Scheduled scaling com min 4 e max 20, junto de target tracking em 55% de CPU

**Resposta: D**
**Explicação:** A opção (D) acerta porque scheduled scaling sobe o mínimo antes do pico conhecido, sem esperar sinal do monitoramento, e o target tracking em 55% reage a variação diária que ninguém consegue prever. (A) step scaling depende de alarme, que em pico de 7x chega sempre tarde. (B) só target tracking deixa a sexta com 4 instâncias. (C) mantém capacidade fixa e parada fora da janela, sem reagir a variação.

---

### Questão 49
Um job de reprocessamento de imagens roda 6 vezes por dia, cada execução de 2 horas, com checkpoint a cada 90 segundos e prazo as 6h. A empresa roda 10 instâncias On-Demand o dia inteiro e precisa absorver as 30 instâncias exigidas no pico das 4h sem perder mais de 2 minutos de trabalho. Qual arquitetura entrega isso?

A) Instâncias Spot de uma única família, a mais barata do mercado, com checkpoint
B) Instâncias On-Demand com mínimo 20 e máximo 40, sem uso de Spot
C) Auto Scaling com base On-Demand de 10 e capacidade Spot adicional, com checkpoint
D) Instâncias reservadas de 1 ano em 3 AZs, com capacidade reservada de 100%

**Resposta: C**
**Explicação:** A opção (C) acerta porque o limite de 2 minutos de retrabalho impede Spot puro, então a base On-Demand garante o que já começou e o Spot cobre o excedente, com o checkpoint limitando a perda em cada interrupção. (A) Uma família só faz a interrupção simultânea ser quase certa. (B) custa de 5 a 10 vezes mais e ignora o perfil tolerante do job. (D) Spot não pode ser coberto por reserva, são modelos exclusivos.

---

### Questão 50
Um servidor de jogos hospeda partidas para 400 mil conexões simultâneas, exige que cada jogador veja o mesmo IP público em qualquer região e usa um protocolo com versão UDP que muda a cada trimestre. Qual arquitetura atende a isso?

A) ALB com IP estático, listener UDP e WAF Full na frente
B) NLB com IP estático por instância-alvo e health check customizado
C) Classic Load Balancer com listener TCP e elastic IP em cada alvo
D) NLB com IP estático, roteamento por caminho e associação com WAF

**Resposta: B**
**Explicação:** A opção (B) acerta porque NLB opera na camada 4, suporta UDP, mantém o IP de origem, aceita IP estático por instância-alvo e escala para milhões de conexões sem custo de TLS. (A) ALB é camada 7 e não fala UDP. (C) CLB é a geração anterior, com menor performance e sem suporte a UDP. (D) NLB não faz roteamento por caminho nem aceita WAF, que só integra com ALB.

---

### Questão 51
Uma equipe de 12 desenvolvedores implanta um monólito em Java empacotado em Docker, com banco gerenciado, e precisa de ALB, rolling deploy, auto scaling e certificado SSL sem manter infraestrutura. Qual serviço cobre o caso com menor esforço operacional?

A) ECS com EC2, gerenciado por um cluster de 6 nós com Windows Server
B) Lambda, empacotando a aplicação como imagem de contêiner e alias
C) EC2 com User Data e AMI customizada, mantendo o ALB na frente
D) Elastic Beanstalk, com environment apoiado em ALB e SQS

**Resposta: D**
**Explicação:** A opção (D) acerta porque Elastic Beanstalk sobe a aplicação em contêiner, cria ALB, certificado, rolling deploy e auto scaling gerenciado, que é exatamente o escopo de uma aplicação web de um time sem plataforma. (A) ECS com EC2 transfere ao cliente a administração do cluster, trabalho que o time quer eliminar. (B) Lambda tem timeout e cold start, que não combinam com um monólito com sessão. (C) é o caminho manual, sem ganho de operação.

---

### Questão 52
Cada criação de objeto no S3 dispara um job de 8 segundos de CPU que depois é descartado, com 6.000 uploads nos picos de lançamento e nenhum tráfego entre 1h e 6h. Hoje são 12 instâncias EC2 ligadas o dia inteiro. Em 512 MB o job leva 20 s e em 1.792 MB leva 7 s. Qual opção tem o menor custo total no mês?

A) Lambda acionado por evento de criação de objeto no S3, com memória de 1.792 MB
B) Fargate com service autoscaling entre 0 e 12 tasks e mínimo de 4 tasks
C) EC2 Spot com 8 instâncias e Auto Scaling agendado por horário
D) SQS com 4 instâncias EC2 On-Demand ativas dia e noite, em polling

**Resposta: A**
**Explicação:** A opção (A) acerta porque Lambda cobra GB-segundo, e memória vezes duração fica próximo nos dois testes, 10,2 contra 12,5, então o que derruba a fatura e parar de pagar 12 instâncias o dia inteiro. (B) Fargate cobra por vCPU e memória enquanto a task roda, e o mínimo de 4 paga a noite inteira. (C) Spot exige checkpoint, que o cenário não tem. (D) manter 4 instâncias ligadas custa o mês inteiro.

---

## DOMÍNIO 4: Design Cost-Optimized Architectures (20%)

### Questão 53
Um banco relacional interno roda 24x7 há dois anos em 6 instâncias r6i.2xlarge, com curva de uso estável. A empresa quer o maior desconto possível, mas a plataforma pode migrar de família em 6 meses, quando a licença do sistema de cálculo for renovada. Qual opção de compra atende às duas coisas?

A) Reserved Instances de 3 anos com pagamento antecipado total, na família r6i atual
B) Reserved Instances Convertible de 3 anos, com pagamento parcial antecipado
C) Reserved Instances de 1 ano com pagamento antecipado total
D) Savings Plans de 1 ano, em vez de Reserved Instances

**Resposta: B**
**Explicação:** A opção (B) acerta porque o desconto máximo vem do prazo de 3 anos, e Convertible mantém esse prazo permitindo trocar a família ou o tamanho por instâncias On-Demand equivalentes, o que importa se a plataforma migrar em 6 meses. (A) tem o desconto de 3 anos mas trava na família r6i. (C) 1 ano entrega cerca da metade do desconto. (D) é mais flexível, mas o prazo curto derruba o desconto.

---

### Questão 54
Uma loja de varejo passou o ano migrando entre famílias: m6i no backoffice, c6i no checkout, c7g no catálogo, e abriu uma nova região em são paulo. A empresa quer um único compromisso que cubra tudo, mesmo com o mix entre as famílias mudando a cada trimestre. Qual plano atende?

A) Compute Savings Plan, que cobre qualquer família e região, além de Fargate e Lambda
B) EC2 Instance Savings Plan da família m6i, cobrindo qualquer tamanho dela
C) Reserved Instances Convertible de 3 anos em c6i, trocadas a cada trimestre
D) EC2 Instance Savings Plan da região atual, sem cobrir a nova região de são paulo

**Resposta: A**
**Explicação:** A opção (A) acerta porque Compute Savings Plan cobra por hora de uso em uma única moeda e vale para qualquer instância EC2 em qualquer família, tamanho e região, além de Fargate e Lambda, então o mix e a abertura não interrompem o compromisso. (B) e (D) são EC2 Instance Savings Plans, que travam em família, tamanho e região. (C) Convertible permite trocar, mas exige comprar e trocar por etapas.

---

### Questão 55
A área de dados precisa de 120 vCPU em horário comercial, porém a fila noturna de reprocessamento cresce até 600 e nenhuma execução pode perder mais de 5 minutos de trabalho. Qual combinação cobre a fila por inteiro e reduz o custo sem ponto único de falha de capacidade?

A) EC2 Fleet 100% Spot, com strategy lowest-price e sem capacidade On-Demand
B) 600 vCPU On-Demand com Savings Plan Compute de 3 anos e nenhum uso de Spot
C) EC2 Fleet com 120 vCPU On-Demand de base, 480 vCPU Spot e capacity-optimized
D) 600 vCPU Spot em uma única família, com capacity-optimized e sem Discount

**Resposta: C**
**Explicação:** A opção (C) acerta porque o limite de 5 minutos de retrabalho impede 100% Spot, porque a fila noturna herda a interrupção; a base On-Demand garante o mínimo e o Spot cobre o excedente tolerante, com Discount de 10% a 20% sobre a parte garantida. (A) e (D) colocam tudo em capacidade interrompível e lowest-price em uma família só concentra o risco. (B) paga o pico como se fosse a média.

---

### Questão 56
Uma montadora tem licença de banco Oracle vendida por socket, com 2 licenças para 4 sockets, e o contrato de suporte exige que a alocação de núcleos da máquina virtual não mude de socket. O hardware dedicado custa USD 1.100 por mês. Qual opção mantém a licença válida?

A) Reserved Instances padrão, com licença trazida pelo cliente e sem host dedicado
B) Savings Plans Compute, que cobre o custo da licença de banco gerenciado
C) Instâncias em hardware compartilhado, com licença vendida por vCPU
D) Dedicated Hosts, com o socket fixado e a licença do cliente em BYOL

**Resposta: D**
**Explicação:** A opção (D) acerta porque licença por socket só vale se a máquina virtual inteira cair num único socket físico, e Dedicated Host é a única forma de reservar esse socket; a AWS não licencia Oracle de graça, então a economia continua sendo trazer a própria licença. (A) e (B) deixam a VM migrar entre sockets e invalidam o contrato. (C) licença por vCPU não equivale a socket para fins contratuais.

---

### Questão 57
A diretoria aprovou compromisso de 3 anos para 24 instâncias c6i.xlarge, mas o caixa libera apenas 40% do valor do contrato e a área financeira não tolera imobilizar o restante. Qual Opção de Compra entrega o desconto de 3 anos com o menor desembolso inicial?

A) Partial Upfront, com parte do valor adiantado e o restante em 12 parcelas mensais
B) All Upfront de 3 anos, com 100% do valor do contrato no primeiro dia
C) No Upfront de 3 anos, com 100% do valor dividido em 36 parcelas mensais
D) All Upfront de 1 ano, renovando o compromisso de 12 em 12 meses

**Resposta: A**
**Explicação:** Com 3 anos, a opção (A) entrega praticamente o mesmo desconto de All Upfront antecipando cerca de metade do valor, e (C) é o único modo sem desembolso inicial, por isso é a isca do enunciado: tem o menor desconto e o maior total pago no período. (B) imobiliza 100% do valor e viola a restrição de caixa. (D) trocar 1 ano por 3 corta o desconto pela metade.

---

### Questão 58
O Compute Optimizer apontou 18 instâncias m5.2xlarge com 12% de CPU média e 3 com 6%, ao longo de 90 dias. A empresa ia assinar Savings Plans Compute de 3 anos para as 21. Qual sequência reduz o custo total dos 3 anos?

A) Assinar o plano de 3 anos nas 21 instâncias atuais e redimensionar depois
B) Redimensionar para m5.large e m5.xlarge, medir 2 semanas e só então assinar
C) Assinar Reserved Instances de 1 ano para as 3 ociosas e manter as 18 demais
D) Migrar as 21 para Spot, com checkpoint horário e sem compromisso

**Resposta: B**
**Explicação:** A opção (B) acerta porque compromisso de 3 anos sobre capacidade ociosa paga por anos o que não é usado, e o Compute Optimizer usa dados de 14 dias para recomendar; redimensionar primeiro define o tamanho real e o compromisso vem depois com desconto integral. (A) é o erro clássico: o plano cobre a capacidade comprada, não a usada, e por 3 anos. (C) trata 3 de 21 unidades. (D) O cenário fala de uso estável, não interrompível.

---

### Questão 59
A empresa contracted um Compute Savings Plan para 60 instâncias EC2 em 3 famílias e 2 regiões, 8 tasks Fargate e 30 milhões de invocações de Lambda por mês. O relatório mostra 12% das horas ainda cobrando On-Demand. Qual leitura do alcance do plano está correta?

A) O plano cobre as instâncias EC2 das famílias e regiões declaradas no compromisso
B) O plano cobre qualquer serviço com uso horário, inclusive RDS e transferência
C) O plano cobre EC2, Fargate e Lambda nas 3 famílias e 2 regiões, mas não RDS nem transferência
D) O plano cobre EC2 e Fargate, e o Lambda precisa ser coberto por Reserved Instances

**Resposta: C**
**Explicação:** A opção (C) acerta porque Compute Savings Plan vale para EC2, Fargate, Lambda e SageMaker em qualquer família, tamanho e região, e o que sobra em On-Demand e o uso acima do compromisso, como esses 12%. (A) descreve EC2 Instance Savings Plan, que trava em família, tamanho e região e não cobre Fargate nem Lambda. (B) é falso: RDS, DynamoDB, S3 e transferência tem outros modelos. (D) Reserved Instances são exclusivas de EC2.

---

### Questão 60
Dois microsserviços conversam 400 MB por segundo em horário de pico, o frontend fala com o S3 e o painel consulta o DynamoDB, tudo em 3 AZs da VPC principal. A fatura de transferência chegou a USD 1.800 e o time quer reduzir esse valor. Qual ação age na causa do custo?

A) Migrar os três serviços para uma única AZ, mantendo as subnets separadas por NACL
B) Trocar o tráfego entre serviços por chamadas SQS com filtro de conteúdo
C) Reduzir o volume de 400 MB por segundo com compressão gzip no proxy
D) Recolocar as subnets de aplicação e de banco em faixas correspondentes, por AZ

**Resposta: D**
**Explicação:** A opção (D) acerta porque transferência dentro da mesma AZ é grátis e entre AZs é cobrada nos dois sentidos, então o custo vem do fala-fala cruzando as três AZs; alinhar as faixas faz o roteamento resolver na mesma AZ. (A) reduz o custo e destrói a alta disponibilidade que sustenta a operação. (B) SQS desacopla os serviços, mas o dado continua atravessando as AZs. (C) comprimir reduz bytes, e não muda a tarifa por transferência entre AZs.

---

### Questão 61
Um pipeline de detecção de fraude grava 1,2 TB por mês em 60 milhões de objetos pequenos e consulta cada um 3 vezes. O custo de requisições passou de USD 2.400, enquanto o de armazenamento ficou abaixo de USD 60. Qual mudança reduz a fatura?

A) Reduzir as chamadas de GET com cache e consolidar os objetos em arquivos maiores
B) Comprar Reserved Instances para o EC2 que faz as leituras do bucket
C) Mover todos os objetos para o S3 Glacier Flexible Retrieval
D) Ativar versioning no bucket e compactar manualmente as versões antigas

**Resposta: A**
**Explicação:** A opção (A) acerta porque o S3 cobra por requisição, e 180 milhões de GET de objetos pequenos pesam muito mais que os 1,2 TB armazenados, então só reduzir o número de chamadas derruba a conta. (B) Reserved Instances afetam apenas a máquina que lê, e a fatura aqui é do S3. (C) Glacier Flexible Retrieval tem taxa por retrieve é por minuto de restore, piorando leitura frequente. (D) versioning multiplica objetos e bytes, sem cortar uma requisição.

---

### Questão 62
Uma função Lambda de transformação roda 400.000 invocações por mês a 512 MB, com duração média de 20 segundos cada. O time experimentou 1.792 MB e a duração caiu para 7 segundos, mas a fatura subiu cerca de 20%. Qual leitura correta do modelo de preço?

A) Lambda cobra por vCPU segundo, e por isso a fatura subiu com a memória maior
B) Lambda cobra por invocação é pela memória configurada, ignorando a duração real
C) Lambda cobra GB-segundo, então memória maior e tempo menor precisam ser recalculados juntos
D) Lambda cobra apenas pelo tempo de execução, e a memória não altera o custo

**Resposta: C**
**Explicação:** A opção (C) acerta porque o GB-segundo é o produto de memória por duração: 0,512 GB por 20 s e 1,792 GB por 7 s, ou seja 10,2 contra 12,5 GB-segundo por invocação, alta de cerca de 20%, mais a taxa por requisição. (A) não existe cobrança por vCPU, memória e tempo são os dois fatores. (B) ignora a duração, que é justamente o que mudou. (D) é a mesma inversão, só que ignorando a memória.

---

### Questão 63
As subnets privadas de um ambiente de homologação saem para a internet por dois NAT Gateways, um por AZ, com consumo médio de 7 TB por mês e USD 1.100 na fatura de rede. O orçamento foi cortado em 30%. Qual ação entrega o corte sem criar ponto único de falha de saída?

A) Rotear S3 e DynamoDB por VPC endpoints de gateway, que não passam pelo NAT Gateway
B) Desligar um dos NAT Gateways e aceitar que 50% do tráfego falhe em caso de falha
C) Trocar o NAT Gateway por uma instância T3.micro com a mesma faixa de endereços
D) Mover as subnets privadas para a rota direta do internet gateway

**Resposta: A**
**Explicação:** A opção (A) acerta porque o NAT Gateway cobra por hora e por GB processado, e boa parte dos 7 TB vai para S3 e DynamoDB, alcançáveis por VPC endpoint do tipo gateway, que é grátis e não passa pelo NAT. (B) economiza uma hora de Gateway e cria ponto único de falha. (C) instância T3.micro é mais barata, mas a performance e a disponibilidade ficam a cargo do cliente. (D) remover o NAT tira o masquerade das subnets privadas e não reduz tarifa.

---

### Questão 64
Um ALB distribui 900 requisições por segundo com 12 regras de listener, respondendo com arquivos de 2 KB, e custa USD 460 por mês. A aplicação tem 3 domínios e a regra /assets responde bem menos que a /api. Qual ação reduz o custo do balanceador?

A) Mover o tráfego estático de /assets para o CloudFront e reduzir o número de regras
B) Migrar o ALB para NLB, mantendo as 12 regras de listener
C) Criar mais um ALB em cada uma das 3 AZs para dividir o tráfego
D) Aumentar o keep-alive do grupo de destino, reduzindo novas conexões por segundo

**Resposta: B**
**Explicação:** (B) é a que corta a despesa do balanceador: o ALB cobra hora de uso mais LCU, e o LCU soma o máximo entre novas conexões, bytes processados, avaliações de regra e conexões ativas; NLB é camada 4, cobra menos por LCU e não avalia caminho nem host, o que elimina as 12 avaliações. (A) é a solução de arquitetura para conteúdo estático, mas não responde a pergunta, que é o custo do balanceador. (C) soma hora de uso. (D) afeta só uma dimensão do LCU.

---

### Questão 65
Um ERP financeiro roda em Aurora PostgreSQL com 1 instância de escrita e 2 de leitura, uma em cada uma de 3 AZs, com 80 GB de Provisioned IOPS e 400 GB de storage, gastando USD 3.100 por mês. O contrato exige que a leitura nunca falhe. Onde está o custo que o preço da instância não explica?

A) Nos snapshots diários e nos logs de aceleração do cluster Aurora
B) Apenas no tráfego do balanceador, que fica em outra conta de custo
C) No tráfego de entrada e saída entre a aplicação e o banco na mesma região
D) Nas 3 cópias de storage, nas 2 réplicas de leitura e nos IOs por chamada de API

**Resposta: D**
**Explicação:** A opção (D) acerta porque o Aurora distribui cada escrita em 3 AZs, então o storage e multiplicado por 3, cada réplica de leitura custa uma instância, e a camada de armazenamento cobra por volume e por chamada de API, o que domina quando o ERP roda muitas consultas pequenas. (A) e (B) redirecionam o custo para outro lugar. (C) tráfego entre recursos da mesma conta, dentro ou entre AZs, não gera tarifa de internet.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**
