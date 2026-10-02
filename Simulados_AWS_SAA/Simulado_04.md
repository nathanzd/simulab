# AWS Certified Solutions Architect - Simulado 04 (SAA-C03)
## Total: 65 Questoes | Tempo Recomendado: 130 minutos

---

## DOMINIO 1: Design Secure Architectures (30%)

### Questao 01
Um RDS MySQL tem a senha do usuario da aplicacao no Secrets Manager com rotacao automatica ligada no modo single-user, que executa quatro etapas. Na etapa 3, a funcao Lambda falhou porque o usuario de troca nao tinha permissao de criar schema no banco. Qual e o estado do segredo e o que a aplicacao continua usando apos a falha?

A) O Secrets Manager apaga a versao criada na etapa que falhou e devolve a senha antiga no proximo GetSecretValue
B) O Secrets Manager marca a rotacao como falhada e a aplicacao continua usando a AWSCURRENT valida de producao
C) O Secrets Manager desabilita o segredo, e a aplicacao passa a falhar na proxima conexao ate o time intervir
D) O Secrets Manager promove a versao parcial a AWSCURRENT e avisa a aplicacao para testar a senha nova a cada conexao

**Resposta: B**
**Explicacao:** A correta e (B). Na rotacao single-user a versao so vira AWSCURRENT depois que a etapa de teste passa; se a Lambda falha na etapa 3, o Secrets Manager grava a falha nos eventos de etapa e a aplicacao segue usando a senha validada que ja estava em producao. (A) o servico nao apaga a versao parcial. (C) desabilitar o segredo derrubaria a aplicacao inteira. (D) promover uma senha nao validada seria pior que a falha.

---

### Questao 02
A senha de um PostgreSQL 14 instalado em uma instancia EC2, e nao em RDS, fica no Secrets Manager. O time quer trocar a credencial a cada 90 dias sem intervencao manual e sem deixar texto claro na imagem da maquina. Qual e a forma correta de implementar essa rotacao?

A) Habilitar a rotacao automatica do segredo e escolher o modo single-user, que descobre o PostgreSQL em execucao na instancia
B) Agendar uma tarefa do Systems Manager que execute um UPDATE de senha no PostgreSQL a cada 90 dias pela manha
C) Anexar ao segredo uma funcao Lambda de rotacao customizada que implementa as quatro etapas do ciclo de vida
D) Gravar a senha em um Parameter Store e configurar o Secrets Manager para buscar o valor de la a cada uso da aplicacao

**Resposta: C**
**Explicacao:** A correta e (C). Para credenciais que nao pertencem a um servico gerenciado, o Secrets Manager exige uma Lambda de rotacao que implemente as etapas createSecret, setSecret, testSecret e finishSecret, e o proprio servico orquestra a troca de versao. (A) o modo single-user so funciona com RDS, Aurora e Redshift. (B) um UPDATE direto nao atualiza a versao no segredo. (D) o Secrets Manager nao le valores do Parameter Store.

---

### Questao 03
Um time guarda 28.000 parametros de configuracao, dos quais 400 sao segredos como tokens de API e senhas de terceiros, em Parameter Store com o tipo SecureString. A avaliacao de custo pediu para migrar tudo para o Secrets Manager. Qual e a leitura correta dessa migracao?

A) A migracao compensa, porque o Parameter Store nao aceita SecureString e os 400 segredos ficariam expostos em texto claro
B) A migracao compensa, porque o Parameter Store nao suporta replicacao para outra regiao e isso inviabilizaria o DR
C) A migracao nao compensa, porque o Secrets Manager e mais caro por leitura e o Parameter Store ja resolve rotacao e versao
D) A migracao nao compensa, porque o Secrets Manager guarda no maximo 4 KB e o Parameter Store aceita ate 64 KB

**Resposta: B**
**Explicacao:** A correta e (B). O Parameter Store e mais barato e cobre bem uso geral, mas nao tem replicacao nativa para outra regiao, o que quebra o requisito de recuperacao de desastre descrito no cenario. (A) e falso: o SecureString existe justamente para cifrar o valor com chave do KMS. (C) inverte os papeis, e o Secrets Manager e o que cobra por chamada de API. (D) inverte os limites: 4 KB e o Parameter Store, 64 KB e o Secrets Manager.

---

### Questao 04
A empresa cria cerca de 500 instancias EC2 por mes a partir de um launch template, e a credencial do banco chega hoje por variavel de ambiente em texto claro. A politica proibe segredos em imagem AMI e em metadata de instancia. Qual e a forma correta de entregar o segredo a instancia?

A) Gravar a senha cifrada no user data e decifrar dentro do bootstrap com o AWS CLI, usando a role da instancia
B) Referenciar o segredo no launch template com a sintaxe de referencia dinamica do Secrets Manager
C) Anexar uma policy do Secrets Manager ao perfil de instancia para que o usuario de boot leia o valor
D) Gravar a senha em um Parameter Store e montar a variavel de ambiente com um script de user data

**Resposta: D**
**Explicacao:** A correta e (D). A referencia dinamica resolve o segredo no momento da instancia e permite rotacionar a senha sem recriar AMI nem template. (A) deixa o valor cifrado legivel em DescribeInstanceAttribute. (B) user data nao resolve referencia dinamica do Secrets Manager, so tags e parametros do SSM passam pelo Instance Metadata Categories. (C) policy de IAM concede permissao de leitura, nao injeta variavel de ambiente.

---

### Questao 05
A empresa precisa de um certificado publicamente confiavel para 14 hostnames, entre eles api.app.example.com, app.example.com e o curinga *.app.example.com, e todos apontam para load balancers em 5 regioes. O prazo e de 2 dias e nao ha equipe para responder desafios por arquivo. Qual metodo de validacao atende?

A) Validacao por DNS, com registro CNAME ou TXT publicado nas zonas autoritativas dos 14 hostnames
B) Validacao por DNS em uma unica zona, com um registro TXT curinga que cobre todos os 14 hostnames
C) Validacao por HTTP, com o arquivo de desafio hospedado na porta 80 de cada um dos 14 hostnames
D) Validacao por email, com o desafio enviado ao titular do registro WHOIS de cada um dos 14 hostnames

**Resposta: A**
**Explicacao:** A correta e (A). A validacao por DNS e automatizavel via API do Route 53 e funciona em qualquer quantidade de nomes e regioes, que e o requisito dos 14 hostnames em 5 regioes. (B) o ACM exige um registro por nome, e um TXT curinga nao substitui o de api.app.example.com. (C) exigiria servir o desafio na porta 80 de cada host, o que o cenario nega. (D) email nao cobre o curinga e exige intervencao humana.

---

### Questao 06
Uma distribuicao do CloudFront com o alternate domain name app.loja.com.br mostra erro de certificado para usuarios na Europa e no Asia, mas funciona para usuarios nos EUA. O certificado foi emitido no ACM em sa-east-1 e o nome ja consta no subject alternative name. Qual e a causa raiz?

A) A distribuicao precisa de um segundo certificado, um por regiao de origem, para que cada origem possa validar
B) O dominio precisa ser validado por DNS no ACM depois da emissao, o que ainda nao foi feito na conta
C) O certificado foi emitido em regiao errada e precisa ser reemitido em us-east-1 para ser reconhecido nas bordas
D) O CloudFront exige certificado do ACM e o certificado atual foi emitido por autoridade certificadora publica

**Resposta: C**
**Explicacao:** A correta e (C). O CloudFront usa certificados ACM da regiao us-east-1 em todas as bordas do mundo, e um certificado emitido em outra regiao nao e reconhecido, o que explica funcionar so para os EUA. (A) o certificado e do CloudFront, nao da origem. (B) o nome ja consta no SAN e a validacao so afeta a emissao. (D) um certificado publico vale justamente para o CloudFront, o requisito e a regiao de emissao.

---

### Questao 07
Uma companhia tem 28 microsservicos que se chamam por nome interno, como pedido.service.consul, e rodam em 12 VPCs distribuidas em 3 contas. A politica exige mTLS entre os servicos e nenhuma autoridade certificadora publica pode emitir para esses nomes. Qual e a solucao?

A) Instalar uma autoridade certificadora propria em cada uma das 12 VPCs e revogar os certificados publicos emitidos
B) Emitir um certificado ACM publico curinga que cubra o dominio interno da empresa e distribui-lo no codigo
C) Criar uma ACM Private CA, emitir os certificados e alcancar a CA pelas workloads com um VPC endpoint
D) Usar certificados do ACM com validacao por email e distribui-los manualmente na imagem de cada servico

**Resposta: C**
**Explicacao:** A correta e (C). A ACM Private CA assina certificados para nomes internos e para uso privado, e o VPC endpoint de interface da ACM PCA da acesso as workloads sem expor a CA na internet. (A) uma CA por VPC nao escala para 12 VPCs em 3 contas e nao integra com o ecosistema AWS. (B) nenhum certificado publico cobre um TLD interno. (D) validacao por email nao funciona para nome interno e a distribuicao manual nao e gerenciavel.

---

### Questao 08
Um backup de 8 TB por dia vai para o S3 com SSE-KMS usando uma CMK da propria empresa. O time de seguranca descobriu que o KMS nunca recebe os 8 TB e processa algo bem menor a cada gravacao. Qual e a leitura correta do que a CMK efetivamente protege nesse desenho?

A) A CMK protege a chave de dados que cifra o objeto, e o objeto de 8 TB e cifrado localmente com essa chave de dados
B) A CMK protege o bucket inteiro, e o S3 usa a mesma CMK para cifrar cada bloco do objeto individualmente
C) A CMK protege o trafego entre o S3 e o KMS, e o objeto e cifrado no cliente com a chave de dados do S3
D) A CMK protege a chave do bucket, e cada objeto recebe uma chave de dados nova gerada sem participacao do KMS

**Resposta: A**
**Explicacao:** A correta e (A). E envelope encryption: o KMS gera uma chave de dados por objeto, a chave de dados e devolvida cifrada pela CMK e o S3 cifra os 8 TB com ela, entao a CMK nunca ve o texto claro nem o volume de dados. (B) nao existe cifragem por bloco com a mesma CMK no SSE-KMS. (C) inverte o papel da CMK, que protege a chave e nao o transporte. (D) a geracao da chave de dados no SSE-KMS sempre passa pelo KMS.

---

### Questao 09
A empresa usa o AWS Backup para guardar snapshots de RDS e volumes EBS cifrados com uma CMK, e o restore falhou com acesso negado nas operacoes de restore. O time quer conceder o minimo necessario sem abrir a key policy para toda a conta. Qual e a solucao?

A) Alterar a key policy da CMK para permitir kms:Decrypt a todos os principals da conta 123456789012
B) Criar um alias apontando para a CMK e configurar o vault para usar o alias no lugar do ARN da chave
C) Criar um grant na CMK para o principal de servico do AWS Backup, limitado as operacoes de cifrar e decifrar
D) Habilitar a rotacao automatica da CMK para que o AWS Backup use uma versao nova da chave a cada operacao

**Resposta: C**
**Explicacao:** A correta e (C). O grant entrega ao principal de servico do AWS Backup o uso da chave limitado as operacoes de Encrypt e Decrypt, sem conceder Encrypt a conta inteira e sem alterar a key policy. (A) abrir kms:Decrypt para a conta quebra o menor privilegio que o cenario exige. (B) alias e apenas um ponteiro com nome amigavel e nao concede permissao nenhuma. (D) rotacao anual nao concede acesso e ainda exige esperar a proxima versao da chave.

---

### Questao 10
Depois de criar um grant de decrypt na CMK para a role lab-cross-roles na conta 999999999999, o time do parceiro ainda recebe AccessDeniedException ao chamar kms:Decrypt. O grant foi criado com o ARN completo da role e com o contexto de cifragem certo. O que falta?

A) O principal do grant tambem precisa de uma IAM policy na conta 999999999999 que conceda kms:Decrypt no ARN da chave
B) A key policy da CMK precisa de uma instrucao que negue o ARN da role para que o grant prevalece sobre o comportamento padrao
C) E preciso replicar a CMK para a conta do parceiro antes de qualquer grant cross-account funcionar
D) E preciso habilitar a rotacao automatica da CMK para que o ARN do grant passe a ser aceito pelo KMS

**Resposta: A**
**Explicacao:** A correta e (A). O grant e avaliado em conjunto com a IAM policy do principal na propria conta, entao a role do parceiro precisa de uma policy que conceda kms:Decrypt no ARN da CMK, alem de o grant existir. (B) um Deny na key policy bloquearia o acesso, nao habilitaria o grant. (C) grant cross-account nao exige replicar a chave. (D) rotacao automatica nao altera quem pode usar a chave nem o ARN referenciado.

---

### Questao 11
Uma CMK usada por 60 buckets S3 e 12 clusters RDS tem rotacao automatica anual habilitada ha 2 anos. A auditoria perguntou o que essa rotacao realmente protege. Qual e a avaliacao correta?

A) Ela cria uma versao nova do material da chave a cada ano, mas nao protege contra quem tem kms:Decrypt autorizado
B) Ela recifra todos os objetos antigos com a versao nova e reduz a janela de exposicao de um vazamento de chave
C) Ela impede a exclusao da chave e da chave de replica multi-region enquanto a rotacao estiver habilitada
D) Ela impede o uso da chave em outras regioes e obriga o trafego a passar pela regiao de origem

**Resposta: A**
**Explicacao:** A correta e (A). A rotacao automatica do KMS cria uma versao nova do material por baixo da mesma chave, mantendo o ARN e a key policy, e o texto cifrado antigo continua decifravel. (B) o S3 e o RDS nao sao recifrados em massa, cada objeto mantem a chave de dados com que foi gravado. (C) a rotacao nao bloqueia ScheduleKeyDeletion. (D) a regionalidade da chave vem da key policy, nao da rotacao.

---

### Questao 12
O time de Financas pediu a destruicao de uma CMK sem uso ha 14 meses para reduzir custo. O engenheiro chamou ScheduleKeyDeletion com janela minima de 7 dias. Qual e o estado da chave e dos dados cifrados com ela durante essa janela?

A) A chave fica em PendingDeletion, mas continua aceitando chamadas de kms:Decrypt com a versao mais antiga
B) A chave fica habilitada e continua cifrando, e os dados viram irrecuperaveis so quando a exclusao conclui
C) A chave fica desabilitada e nao pode mais cifrar nem decifrar, e a exclusao pode ser cancelada dentro dos 7 dias
D) A chave fica desabilitada e os dados ficam ilegiveis de imediato, sem caminho para reverter a operacao

**Resposta: C**
**Explicacao:** A correta e (C). No periodo de exclusao a chave fica Disabled, ou seja, nenhuma operacao criptografica e aceita e os dados ficam temporariamente inacessiveis, e CancelKeyDeletion reativa tudo dentro dos 7 dias. (A) uma chave Disabled nao aceita Decrypt. (B) nao existe estado em que a chave siga operando durante a espera. (D) elimina a unica garantia do periodo de exclusao, que e poder reverter.

---

### Questao 13
Uma aplicacao distribuida em 6 contas e 3 regioes cifra dados pela referencia kms:alias/dados-sensiveis. O time adotou chave multi-region para manter o mesmo nome de alias em qualquer regiao, mas ficou em duvida sobre a chave de replica. Qual e a afirmacao correta?

A) A chave de replica tem o mesmo ID de chave da primaria, mas tem key policy propria e pode ser desabilitada sem afetar a primaria
B) A chave de replica compartilha a key policy da primaria, e desabilitar a primaria derruba a replica em todas as regioes
C) O alias aponta para uma versao especifica da chave, entao trocar para a replica exige criar um alias novo
D) O alias e replicado para todas as regioes assim que a chave multi-region e criada, sem declaracao adicional

**Resposta: A**
**Explicacao:** A correta e (A). A replica de uma chave multi-region compartilha o key ID e o material original, mas tem key policy, grants e estado de rotacao proprios, e desabilitar a replica nao afeta a primaria. (B) e falso: a key policy e individual por replica. (C) um alias sem versao aponta para a chave, nao para uma versao de material. (D) aliases nomeados com alias/ sao regionais e precisam ser replicados a mao.

---

### Questao 14
Um bucket recebe 1,8 milhao de PUTs por dia de objetos de 6 KB vindos de um pipeline de eventos. A auditoria exigiu criptografia em repouso com chave gerenciada pela AWS, e o orcamento nao comporta as chamadas de API do KMS. Qual modo atende as duas condicoes?

A) SSE-C com uma chave AES-256 de 256 bits gerenciada no HSM da empresa e enviada em cada requisicao
B) SSE-KMS com uma CMK da empresa e uma key policy que permite o principal que escreve no bucket
C) SSE-S3 com AES-256, que usa chave gerenciada pela AWS e nao cobra por requisicao de cifragem
D) SSE-KMS com a chave gerenciada aws/s3, que tambem cobra por chamada de API Encrypt

**Resposta: C**
**Explicacao:** A correta e (C). O SSE-S3 cifra cada objeto com AES-256 usando chave gerenciada e rotacionada pela propria AWS, sem nenhuma chamada de API cobrada, o que resolve o volume de 1,8 milhao de PUTs diarios. (D) falha no criterio de custo: SSE-KMS com chave gerenciada tambem cobra por requisicao. (B) cobra ainda mais, com CMK propria. (A) o SSE-C exige que a aplicacao envie a chave e o HSM da empresa e a fonte dela, nao da AWS.

---

### Questao 15
Uma rede de diagnostico guarda 12 TB de exames em JPEG no S3. A exigencia e que a chave nunca exista dentro da conta AWS, que fique em um HSM do hospital e que a rotacao da chave seja feita pelo hospital, com um ano de chave antiga ainda disponivel. Qual modo atende?

A) SSE-S3 com Object Lock em governanca e retencao de 365 dias, o que impede a leitura fora do hospital
B) SSE-KMS com uma CMK da conta do hospital importada como material externo da chave gerenciada
C) SSE-C com uma chave AES-256 de 256 bits gerenciada no HSM do hospital e enviada a cada requisicao
D) SSE-KMS com uma CMK da conta AWS e uma chave de replica multi-region em us-east-1

**Resposta: C**
**Explicacao:** A correta e (C). No SSE-C a chave de dados fica sob controle total do cliente, fora da AWS, e o hospital gerencia rotacao e retracao conforme a exigencia de um ano de chave antiga. (A) o Object Lock protege contra exclusao, mas a chave continua sendo gerenciada pela AWS. (B) a chave ainda vive na conta AWS, o que viola o requisito principal. (D) tambem mantem a chave na AWS e ainda cobra por requisicao.

---

### Questao 16
Tres meses depois de ativar EBS encryption by default na conta 111111111111, a Assurance pediu a lista de volumes que seguem sem cifragem. Qual conjunto esta correto nessa conta?

A) Apenas os volumes criados antes da ativacao e os volumes ja existentes que foram recuperados de snapshots antigos
B) Todos os volumes criados a partir de snapshots nao cifrados antigos, porque a definicao so vale para volume novo
C) Nenhum volume, ja que a definicao passa a valer retroativamente para todo o armazenamento de bloco da conta
D) Apenas os volumes de tipo gp3, ja que os tipos de volume anteriores ao gp2 ficam fora da definicao

**Resposta: A**
**Explicacao:** A correta e (A). EBS encryption by default vale para todo volume novo criado a conta, inclusive a partir de snapshot nao cifrado, mas nao criptografa retroativamente os volumes que ja existiam, que precisam ser copiados para um snapshot cifrado. (B) e o oposto do comportamento real, o snapshot nao cifrado gera volume cifrado. (C) a definicao nao tem efeito retroativo. (D) nao existe restricao por tipo de volume.

---

### Questao 17
Um RDS MySQL 8.0 de 900 GB foi criado ha 4 anos sem criptografia em repouso. A empresa tem janela de manutencao de 20 minutos, nao pode perder escritas e precisa de cifragem em repouso e em transito. Qual caminho atende com o menor impacto?

A) Executar um comando de alteracao de cifragem tabela por tabela dentro da janela de 20 minutos
B) Recriar a instancia a partir de um snapshot do mesmo tipo, mantendo o parametro padrao de cifragem do RDS
C) Ativar a cifragem no volume que sustenta a instancia e forcar um reboot do banco de dados
D) Ativar require_ssl no grupo de parametros, copiar um snapshot com cifragem e restaurar a partir dele

**Resposta: D**
**Explicacao:** A correta e (D). A cifragem em repouso do RDS so pode ser habilitada na criacao, entao o caminho e snapshot, copia com criptografia e restore em nova instancia, e o require_ssl no grupo de parametros cobre a cifragem em transito. (A) nao existe comando de alteracao de cifragem por tabela no MySQL gerenciado. (B) o parametro padrao nao retroage para o snapshot antigo. (C) RDS gerenciado nao expoe o volume para cifragem manual.

---

### Questao 18
Um ALB na frente do portal do cliente aceita hoje TLS 1.0 e TLS 1.1, e o time quer proibir tudo abaixo de TLS 1.2 e fazer o navegador lembrar da regra por 12 meses. Qual combinacao atende?

A) security policy do listener com TLS13-1-2 e um header Strict-Transport-Security na resposta do backend
B) security policy do listener com TLS 1.0 habilitado e um header HSTS devolvido pela aplicacao
C) security policy do listener com TLS13-1-2 e um parametro do grupo que rotaciona o certificado todo ano
D) security policy do listener com TLS 1.2 e uma regra do WAF que bloqueia quem nao acessa por HTTPS

**Resposta: A**
**Explicacao:** A correta e (A). A security policy do listener com ELBSecurityPolicy-TLS13-1-2 recusa TLS 1.0 e 1.1 no balanceador, e o Strict-Transport-Security,max-age=31536000 faz o navegador aplicar a regra sem consultar o servidor por 12 meses. (B) manter TLS 1.0 no listener anula a exigencia. (C) rotacao de certificado nao tem relacao com versao de TLS. (D) o WAF nao negocia versao de TLS, o cliente cairia em fallback para HTTP.

---

### Questao 19
O time guarda hoje a senha do Postgres em um Parameter Store como SecureString e quer obter no RDS a mesma protecao com cifragem gerenciada pela empresa. Qual e a avaliacao tecnica correta da substituicao?

A) Trocar por KMS resolve a protecao em repouso, mas o Secrets Manager segue sendo o servico que sabe a versao valida e rotaciona
B) Trocar por KMS e suficiente, porque a CMK com rotacao anual substitui o controle de versao do segredo
C) O Secrets Manager devolve o valor em texto claro no GetSecretValue, o que dispensa cifragem no lado do RDS
D) O Parameter Store com SecureString e superior, porque aceita ate 64 KB e replica o segredo para outra regiao

**Resposta: A**
**Explicacao:** A correta e (A). A CMK entrega a cifragem em repouso com chave da empresa e rotacao anual, mas quem controla qual versao da senha esta valida e quem executa a troca e o Secrets Manager, com suas quatro etapas. (B) confunde rotacao de chave de cifragem com rotacao da credencial. (C) devolver texto claro da API nao dispensa a cifragem do armazenamento do RDS. (D) inverte os limites de tamanho e a falta de replicacao do Parameter Store.

---

## DOMINIO 2: Design Resilient Architectures (26%)

### Questao 20
Um portal e servido por 4 regioes e a empresa quer que cada usuario seja atendido pela regiao de menor latencia medida pela AWS. O time de redes alerta que parte dos resolvedores corporativos ignora o TTL e mantem a resposta antiga. Qual e a avaliacao correta do latency-based routing nesse cenario?

A) A AWS mede a latencia por usuario e por requisicao, entao cada consulta pode cair em uma regiao diferente mesmo com cache
B) A AWS mede a latencia entre regiao e cliente e entrega o registro mais proximo, mas resolvedores que ignoram TTL podem manter a resposta antiga
C) A AWS usa o geolocation do visitante para escolher a regiao, e o TTL so pesa no custo das consultas de DNS
D) A AWS mede a latencia real do usuario e recalcula o registro a cada consulta feita ao servidor autoritativo

**Resposta: B**
**Explicacao:** A correta e (B). O latency-based routing usa a latencia medida entre a regiao AWS e a localizacao do cliente, entrega um unico registro e nao tem garantia por consulta, entao um resolvedor que ignora o TTL mantem a regiao antiga. (A) nao ha medicao nem escolha por requisicao. (C) e a geolocation routing, que usa pais, nao latencia. (D) nao existe recalculo por consulta ao autoritativo.

---

### Questao 21
Uma loja quer que todos os visitantes de lingua portuguesa, vindos do Brasil, de Portugal e de Angola, caiam no datacenter em sa-east-1, e que o restante da Europa va para eu-west-1. Qual e a avaliacao correta do que o geolocation routing do Route 53 permite?

A) O Route 53 roteia por pais, entao os 3 paises podem apontar para o mesmo registro, e o que nao casa cai no grupo default
B) O Route 53 roteia pelo idioma do navegador, entao os lusofonos chegam ao Brasil sem precisar listar os paises
C) O Route 53 combina pais e estado, o que permite separar Portugal do restante da Europa em registros distintos
D) O geolocation routing depende do geolocalizador do navegador e falha em redes corporativas com DNS interno

**Resposta: A**
**Explicacao:** A correta e (A). O criterio do geolocation routing e o pais detectado, nunca o idioma, entao listar Brasil, Portugal e Angola no mesmo registro entrega a regra pedida, e quem nao casa em nenhum grupo vai para o default. (B) nao ha leitura de idioma do navegador. (C) nao existe granularidade de estado no Route 53. (D) a deteccao e feita a partir da origem da consulta DNS, e nao do navegador.

---

### Questao 22
Um time de produto quer testar um novo motor de checkout em 4% das requisicoes, num pico de 900 requisicoes por segundo, e derrubar a mudanca quando a taxa de erro passar de 0,5%. Qual e a combinacao correta?

A) weighted routing com pesos 4 e 96, mais um health check do ALB apontando para o cluster do canario
B) weighted routing com pesos 4 e 96, mais um CloudWatch alarm e uma acao automatica que altera o peso quando o limite e estourado
C) latency based routing com pesos 4 e 96, mais um health check do ALB para o restante do trafego
D) weighted routing com pesos 4 e 96, mais um Lambda que sorteia o peso do canario a cada 15 minutos

**Resposta: B**
**Explicacao:** A correta e (B). O weighted routing faz a rampa 4/96 e o CloudWatch alarm sobre a taxa de erro do canario aciona a automacao que zera o peso, o que casa com o criterio de rollback por 0,5% de erro. (A) o health check so mede disponibilidade, nao taxa de erro, e a falha retira o canario de golpe, sem rampa. (C) nao se combina latencia com pesos. (D) a escolha fica imprevisivel para o usuario e nao usa o criterio de erro.

---

### Questao 23
O portal da empresa tem 8 servidores distribuis em 3 AZs e o time quer que o Route 53 entregue o cliente direto ao servidor saudavel, sem balanceador, e que o cliente pare de usar um servidor assim que ele caia. Qual e a caracteristica correta do multivalue answer?

A) O Route 53 devolve ate 8 respostas com o IP dos servidores saudaveis, e o proprio cliente escolhe um e abre a conexao direta
B) O Route 53 devolve uma unica resposta com o IP do servidor de menor latencia, medida entre as regioes
C) O Route 53 devolve as respostas ordenadas por preferencia e o cliente percorre a lista ate conseguir conexao
D) O Route 53 devolve um conjunto com pesos definidos e distribui o trafego entre os servidores de forma proporcional

**Resposta: A**
**Explicacao:** A correta e (A). O multivalue answer devolve varias respostas saudaveis, todos com o mesmo nome, e quem resolve escolhe um IP e conecta direto; com o health check do Route 53 o IP que falha deixa de entrar na resposta. (B) isso e latency-based routing e devolve uma resposta so. (C) o Route 53 nao ordena nem define preferencia. (D) isso e weighted routing, que devolve uma unica resposta por consulta.

---

### Questao 24
A empresa quer que, quando o health check do primario falhar, o Route 53 leve 100% do trafego para a secundaria, e que a volta ao primario ocorra sozinha assim que o health check recuperar. Qual e a configuracao correta?

A) Dois registros com o mesmo nome, um do tipo Failover primary e outro secondary, e health checks asociados aos dois
B) Dois registros com routing policy weighted de 100 e 0, reajustados a mao quando o health check falhar
C) Um registro do tipo Simple apontando para a primaria e um alias de regiao apontando para a secundaria
D) Um registro do tipo Latency com regiao primaria e secundaria, mais um health check com regiao de falha

**Resposta: A**
**Explicacao:** A correta e (A). O failover routing usa dois registros do mesmo nome, primary e secondary, com health checks obrigatorios, e o Route 53 move todo o trafego para a secundaria em segundos e volta sozinho quando o primario recupera. (B) pesos exigem ajuste manual e nao ha automaticismo. (C) sao tipos diferentes, e o alias de regiao nao faz failover. (D) latency routing escolhe a regiao mais proxima, nao o alvo com falha.

---

### Questao 25
O time de negocio definiu que o checkout esta indisponivel quando o carrinho leva mais de 400 ms, e o Route 53 deve retirar a regiao do balanceamento. O health check atual so verifica se a porta 443 responde em 3 segundos. Qual e a forma correta de expressar esse requisito?

A) Health check customizado com uma string de busca de tempo no corpo da resposta, e TTL de 30 s no registro
B) Health check customizado do CloudFront que mede a latencia da resposta e falha quando passa de 400 ms
C) Health check do Route 53 com caminho /healthz e intervalo de 15 segundos, sem string de busca
D) Medir a latencia no ALB com alarm do CloudWatch e mudar o peso do registro ponderado no limite

**Resposta: A**
**Explicacao:** A correta e (A). O health check customizado do Route 53 procura uma string no corpo da resposta, entao a aplicacao so a inclui quando o carrinho responde dentro de 400 ms e o registro sai de circulacao enquanto isso. (C) o caminho sozinho devolve 200 e nao representa tempo. (B) nao existe health check customizado no CloudFront. (D) trocar peso ponderado nao remove o endpoint e deixa passar trafego ruim.

---

### Questao 26
A empresa fixou TTL de 30 segundos no registro do portal porque o plano de DR exige concluir a troca de trafego em menos de 2 minutos. As consultas ao autoritativo subiram de 4 mil para 1,4 milhao por mes e o time quer reduzir o custo sem perder o objetivo. Qual e a avaliacao correta?

A) O TTL curto forca consultas frequentes ao autoritativo, e subir para 60 s ainda permite concluir a troca dentro dos 2 min
B) O TTL curto e gratuito, e o custo vem apenas das consultas de saida para a internet feitas pelo cliente
C) O custo esta nas consultas ao autoritativo e o TTL e obrigado a ficar abaixo de 60 s por padrao da AWS
D) O TTL so vale para registros com routing policy de failover e nao tem efeito nenhum em um registro simples

**Resposta: A**
**Explicacao:** A correta e (A). Consultas ao autoritativo do Route 53 sao cobradas por volume, e o TTL curto e o que multiplica as consultas; subir para 60 s corta o custo pela metade e ainda deixa a troca caber na janela de 2 minutos do plano. (B) o cliente nao paga pelas consultas ao autoritativo. (C) nao existe limite de 60 s imposto pela AWS. (D) TTL vale para qualquer registro, e o failover routing e so um dos usos.

---

### Questao 27
Um parceiro B2B do cliente so aceita conexoes vindas de uma faixa de IPs que ele na AWS, e o trafego vem de 3 regioes. A aplicacao e dinamica, com Nginx e API, e nao ha conteudo estatico a cachear. Qual e a diferenca que decide a escolha do servico?

A) O Global Accelerator entrega um par de IPs estaticos anycast em bordas de varias regioes e acelera trafego dinamico
B) O CloudFront entrega um par de IPs estaticos anycast, mas so aceita trafego dinamico e ignora o que esta em cache
C) O Global Accelerator usa um nome de distribuicao e nao pode ser liberado no firewall do parceiro por faixa de IP
D) O CloudFront e a unica opcao com IP estatico, e o Global Accelerator depende de um balanceador na origem

**Resposta: A**
**Explicacao:** A correta e (A). O Global Accelerator mantem um par de IPs estaticos anycast, o que permite a liberacao no firewall do parceiro, e encaminha trafego TCP e UDP ate a regiao de origem mais proxima, servindo bem aplicacoes dinamicas. (B) e o contrario: o CloudFront e feito para cache de conteudo e usa nome de distribuicao. (C) e falso, o IP estatico anycast e justamente o diferencial do servico. (D) o Global Accelerator nao depende de ALB na origem.

---

### Questao 28
Uma API interna atende em 3 AZs, e cada uma tem um NLB com instancias EC2 por tras. O time mediu trafego constante entre AZs e latencia media de 180 ms, e quer reduzir o custo de transferencia sem mudar a forma de entrada. Qual e a alteracao correta?

A) Substituir os NLBs por ALBs com roteamento por host e deixar uma instancia por AZ
B) Ativar cross-zone load balancing nos NLBs e manter a mesma quantidade de instancias em cada AZ
C) Manter os NLBs atuais e criar um endpoint de interface da VPC para a porta da API em cada AZ
D) Reduzir para um unico NLB com as 3 AZs habilitadas e desativar o cross-zone no balanceador

**Resposta: B**
**Explicacao:** A correta e (B). O cross-zone load balancing, desativado por padrao no NLB com target type instance, faz o balanceador encaminhar para qualquer AZ habilitada e elimina o trafego entre AZs e o custo de transferencia correspondente. (A) o ALB custa mais e nao resolve a causa. (C) o endpoint de interface nao e caminho para trafego entre cliente e instancia. (D) trocar a arquitetura e trocar o comportamento, o que o cenario pede para nao fazer.

---

### Questao 29
Uma plataforma de video quer active-active em us-east-1 e eu-west-1, com RPO zero declarado, e qualquer usuario deve escrever no sistema da sua regiao. O que impede isso na pratica?

A) O RPO zero exige replicacao sincrona entre regioes, e a AWS nao oferece isso para bancos nem para armazenamento
B) O Route 53 Health Checks nao suporta failover entre regioes, o que torna o active-active impossivel de fazer
C) O modo active-active exige que as duas regioes fiquem na mesma conta AWS para que o IAM seja identico
D) O RPO zero so e possivel com RDS Multi-AZ, e o Multi-AZ nao cruza a fronteira de regiao

**Resposta: A**
**Explicacao:** A correta e (A). RPO zero e o mesmo dado gravado nas duas regioes antes da confirmacao, o que pede replicacao sincrona entre regioes, e a AWS oferece apenas replicacao assincrona cross-region, tipicamente com RPO de segundos a minutos. (B) o health check do Route 53 e justamente a base do failover entre regioes. (C) contas diferentes sao o caso comum e suportado. (D) o Multi-AZ nunca cruza regiao, mas ele tambem nao entrega RPO zero cross-region.

---

### Questao 30
O plano de DR define RTO de 20 minutos e RPO de 5 minutos para um portal B2B com 3.000 assinantes. O cutover usa um registro DNS com TTL de 60 s e um health check do Route 53 que falha em 3 s. Quanto tempo o plano precisa reservar, no minimo, so para a propagacao do nome?

A) Cerca de 20 minutos, porque o RTO precisa ser consumido integralmente pela propagacao antes da restauracao
B) Cerca de 63 segundos, somando o TTL de 60 s com os 3 s de deteccao do health check
C) Cerca de 63 segundos, mas o plano e invalido porque o RPO de 5 min nao e garantido por um switchover via DNS
D) Cerca de 1 hora, porque o TTL so vale para quem resolveu antes do failover e os demais consultariam de novo

**Resposta: B**
**Explicacao:** A correta e (B). O pior caso e o cliente que acabou de resolver, que segura a resposta ate o TTL de 60 s, somado aos 3 s que o health check leva para detectar a falha, o que deixa folga dentro do RTO de 20 min. (A) o RTO e o prazo total do plano, nao o tempo de propagacao. (C) o RPO se refere a perda de dados e vem da replicacao, nao do nome. (D) quem ainda nao resolveu recebe a resposta nova.

---

### Questao 31
Um Aurora Global Database tem o cluster primario em sa-east-1 e dois clusters secundarios, um em us-east-1 e outro em eu-west-1, somando 180 TB. A regiao sa-east-1 foi declarada inacessivel e o datacenter esta sem energia. Qual e a sequencia correta de recuperacao?

A) Promover o cluster secundario de us-east-1, remover a regiao primaria do database global e reassociar sa-east-1 depois
B) Executar failover para o secundario de eu-west-1 e esperar a primaria reconectar sozinha quando a regiao voltar
C) Promover o secundario e esperar a reconciliacao automatica do Aurora, sem remover nem reassociar a regiao inacessivel
D) Criar um snapshot do cluster global e restaurar em uma regiao nova, descartando os dois clusters secundarios

**Resposta: A**
**Explicacao:** A correta e (A). Com a primaria inacessivel, o procedimento e promover um cluster secundario, que passa a ser o primario do database global, remover a regiao que caiu e reassociar sa-east-1 quando ela voltar, evitando conflito de escrita. (B) o problema era a regiao da primaria, nao a escolha do secundario. (C) sem remover a regiao inacessivel o cluster global fica ambiguo. (D) um snapshot global exigiria tempo e custo que o cenario nao permite.

---

### Questao 32
O compliance exige que os objetos de um bucket em sa-east-1 estejam disponiveis em us-east-1 com perda maxima de 15 minutos, e hoje a copia e feita por um job que roda a cada hora. Qual e a alteracao que atende o requisito sem trocar a estrategia de replicacao?

A) Ativar a replicacao de objetos com o metodo assincrono, que entrega RPO de 15 min entre as duas regioes
B) Ativar o versionamento no bucket de destino e acelerar o job horario com upload em paralelo
C) Criar Multi-Region Access Points e apontar os clientes para eles, o que garante sozinho o RPO de 15 min
D) Converter o bucket em um bucket replicado com replicacao assincrona para a regiao mais proxima

**Resposta: A**
**Explicacao:** A correta e (A). A replicacao de objetos com metodo assincrono entre regioes entrega RPO de 15 minutos e 99,99% de disponibilidade, atendendo o limite de perda do compliance sem trocar a estrategia. (C) o Multi-Region Access Point resolve acesso ativo a duas regioes, nao o prazo de copia do historico do bucket. (D) apontar a replicacao para uma regiao vizinha nao reduz o RPO. (B) acelerar o job e fragile e nao garante o prazo de 15 min.

---

### Questao 33
Um portal de noticias usa ElastiCache for Redis em cache-aside com TTL de 10 minutos, numa regiao primaria. A empresa quer que, se a primaria cair, o cache volte a atender em menos de 5 minutos, e os clientes aceitam dados levemente velhos. Qual e a opcao correta?

A) Multi-AZ no cluster primario, que promove a replica em outra AZ da mesma regiao em poucos segundos
B) Replication group com 2 clusters e leitura direta do secundario pela aplicacao, sem promocao
C) Redis OSS com engine 6.2 e um cluster por regiao, alimentados pelo mesmo pipeline de eventos
D) Global Datastore com um cluster secundario na regiao secundaria e promocao automatica em RTO de menos de 5 min

**Resposta: D**
**Explicacao:** A correta e (D). O Global Datastore replica o cluster para outra regiao e promove o secundario em RTO de menos de 5 minutos entre regioes, servindo o cache com os dados que eram aceitos pela propria politica cache-aside. (A) o Multi-AZ e rapido, mas nao sobrevive a perda da regiao primaria. (B) leitura no secundario sem promocao deixa dois estados e nao cumpre o RTO. (C) dois clusters independentes nao trocam dado nem promovem.

---

### Questao 34
Um cadastro de clientes usa DynamoDB Global Tables com replicas em us-east-1, eu-west-1 e ap-northeast-1. Um usuario na Australia atualiza o telefone e, 300 ms depois, um processo no mesmo pais le o item e ainda ve o telefone antigo. Qual e a ordem de replicacao que explica isso?

A) A replicacao e assincrona e nao ha ordem entre replicas, entao a leitura local pode ver a versao antiga poucos milissegundos depois da escrita
B) A tabela espera confirmacao em 2 das 3 regioes antes de devolver o item ao cliente que escreveu
C) A leitura local devolve um snapshot do momento do cache do DAX, que expira a cada 5 segundos
D) A replica da Oceania e alimentada pela replica de eu-west-1, o que adiciona um ciclo inteiro de atraso

**Resposta: A**
**Explicacao:** A correta e (A). A Global Table replica de forma assincrona e nao garante ordem nem leitura coerente apos escrita cross-region, entao os 300 ms servem apenas para a regiao de escrita. (B) nao ha quorum de escrita entre regioes. (C) o cenario fala em leitura direta na tabela, nao em cache. (D) o caminho de replicacao e direto entre as regioes, sem passar por eu-west-1.

---

### Questao 35
O plano de DR foi escrito ha 2 anos, cobre 4 aplicacoes e 2 bancos, e nunca foi exercitado. No primeiro exercicio a equipe descobriu, depois de 1 hora, que o snapshot do RDS nao pode ser restaurado em uma conta diferente da original. O que o plano deveria ter definido?

A) A conta de destino, as policies IAM e a chave de cifragem de cada recurso, validadas por um restore test periodico
B) A ordem de desligar os bancos de origem antes do restore, para que nao haja concorrencia de escrita
C) A faixa de IPs elasticos que cada aplicacao usara na regiao secundaria, para manter a liberacao do firewall
D) A politica de backup continuo do Aurora, que impede a restauracao cruzada entre contas e entre regioes

**Resposta: A**
**Explicacao:** A correta e (A). O que travou o exercicio foi o contexto do destino: conta, permissoes e chave de cifragem precisam existir antes do restore, e um restore test periodico e o que transforma o plano em algo verificado. (B) desligar a origem antes vem depois do restore funcional. (C) faixa de IP e detalhe de rede, nao o bloqueio encontrado. (D) nao existe bloqueio de backup continuo, e o Aurora restore cross-region existe.

---

### Questao 36
A regiao us-east-1 ficou inacessivel por 3 horas. O plano mantem TTL de 5 minutos, mas a promocao do cluster Aurora secundario em eu-west-1 leva 25 minutos e o job que altera o DNS leva 6 minutos. Qual e a acao correta durante essa janela de 31 minutos?

A) Manter o registro apontando para a primaria e elevar o TTL para 30 minutos, reduzindo o numero de consultas
B) Apontar o nome para um registro de erro controlado e, apos a promocao, trocar para o endpoint secundario
C) Reduzir o TTL para 30 segundos e reexecutar o job de DNS a cada 30 segundos ate a primaria voltar
D) Nao alterar o registro e deixar o health check do Route 53 retirar a primaria de circulacao sozinho

**Resposta: B**
**Explicacao:** A correta e (B). Sem destino pronto, um registro que devolve erro controlado de manutencao e melhor que deixar o usuario sofrer timeout, e a troca para o secundario so deve ocorrer depois da promocao. (A) elevar o TTL piora a janela. (C) TTL curto nao adianta sem alvo pronto. (D) o health check tiraria a primaria, mas o registro seguiria apontando para um cluster nao promovido.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**

## DOMINIO 3: Design High-Performing Architectures (24%)

### Questao 37
Um cluster de banco com 3 instancias usa MTU 9001 nas subnets e faz replicacao sincrona entre 2 AZs; desde que a segunda AZ entrou no desenho, o trafego de replicacao falha e o time suspeita da configuracao de MTU. Qual acao resolve sem abrir mao do ganho do quadro grande?

A) Subir a MTU do internet gateway para 9001 para que o quadro atravesse a fronteira de AZ
B) Remover as subnets das outras AZs e copiar o banco por snapshot diario, mantendo o MTU 9001
C) Configurar MTU 9001 tambem no roteador virtual e no peering que liga as duas AZs
D) Manter 9001 no trafego interno da AZ e usar 1500 no caminho que cruza a fronteira

**Resposta: D**
**Explicacao:** (D) acerta: quadro grande so circula entre recursos que se enxergam dentro da mesma AZ, porque o caminho ate outra AZ passa por equipamento que opera com MTU 1500 e o quadro maior e descartado; a replicacao entre AZs tem de rodar a 1500. (A) o MTU do internet gateway nao se propaga para dentro da VPC. (B) snapshot nao e replicacao sincrona e derruba a disponibilidade do cluster. (C) peering e roteador virtual tambem trafegam a 1500.

---

### Questao 38
Um grupo editorial envia 4 TB por dia de arquivos para uma filial em Miami por uma VPN site-to-site sobre a internet; o uso de CPU das duas maquinas de borda chegou a 88% com a cifragem do trafego e o p95 de upload e de 340 ms, variando conforme a rota que a internet escolhe. Qual mudanca entrega a previsibilidade que a operacao exige?

A) Contratar um Direct Connect de 1 Gbps com o tunel cifrado no gateway, mantendo o desenho da filial
B) Aumentar o MTU do tunel para 9001 e elevar o baseline das duas maquinas de borda
C) Subir uma segunda VPN em outro provider, mantendo o roteador atual como caminho primario
D) Migrar os arquivos para um bucket no S3 e substituir o trafego da VPN por link temporario

**Resposta: A**
**Explicacao:** (A) acerta: o Direct Connect entrega caminho privado e dedicado, com banda contratada e latencia que nao varia com o roteamento da internet, e a cifragem no gateway tira das bordas o custo do tunel. (B) MTU 9001 nao sobrevive a enlace publico e a CPU e consumida pela cifragem, nao pelo quadro. (C) dois caminhos sobre a internet seguem sujeitos a variabilidade de rota. (D) mudar o destino dos arquivos nao entrega previsibilidade de rede.

---

### Questao 39
Uma corporacao tem 1.200 VPCs em 4 regioes, cada uma peered com ate 125 outras, e ja atingiu o limite de peerings do plano. Hoje o fluxo entre a VPC da aplicacao e a VPC do dado atravessa 14 saltos de peering para passar por um appliance de firewall. Qual arquitetura reduz os saltos e a operacao?

A) Manter os peerings e criar VPCs de transito, roteando o firewall por um par delas
B) Subir 1.200 NAT Gateways, um por VPC, e enviar o trafego do firewall por eles
C) Anexar as 1.200 VPCs a um Transit Gateway por regiao e ligar o appliance de firewall
D) Reunir as 1.200 VPCs em um unico CIDR /10 dentro de uma mesma conta da organizacao

**Resposta: C**
**Explicacao:** (C) acerta: o Transit Gateway e um concentrador: cada VPC se liga com um unico anexo e a tabela de rotas central manda o trafego da aplicacao para o firewall e para o dado, com poucos saltos e um ponto unico de configuracao. (A) VPCs de transito melhoram o caminho, mas o limite de peerings continua. (B) NAT Gateway serve a saida para a internet, nao o roteamento entre VPCs. (D) CIDR sobreposto nao e suportado e juntar contas nao elimina limites.

---

### Questao 40
Uma holding tem a VPC de operacoes na conta A e a VPC de dados na conta B, peered entre si, e a VPC de arquivos numa terceira conta, tambem peered com a conta A. O teste mostra que o app da conta A nao chega ao S3 da terceira conta. Qual leitura do modelo de peering esta correta?

A) O roteamento entre as tres contas funciona, e o que falta e uma tabela de rotas compartilhada
B) O peering e ponto a ponto e nao e transitivo, entao a conta A precisa de peering direto
C) O peering so funciona entre VPCs com o mesmo CIDR, e por isso a resolucao do nome falha
D) O Route 53 com zona privada na VPC da conta A cria o caminho ate a terceira conta

**Resposta: B**
**Explicacao:** (B) acerta: o peering de VPC e ponto a ponto e nao tem roteamento transitivo, entao a conta B enxerga a conta A e a conta A enxerga a terceira, mas nao existe caminho de B para a terceira sem um peering direto entre as duas. (A) tabela de rotas e por VPC, nao existe tabela compartilhada. (C) peering funciona com CIDR diferentes; o que nao e suportado e CIDR sobreposto. (D) zona privada resolve nome, nao roteia pacote, entao nao cria o caminho.

---

### Questao 41
Uma empresa tem o dominio interno app.interno usado por 900 pessoas no escritorio e por 60 microservicos na VPC. O escritorio consulta um servidor DNS local que devolve NXDOMAIN, enquanto os servicos na VPC consultam o Route 53 Resolver e recebem resposta. Qual desenho faz os dois lados resolverem o mesmo nome?

A) Zona privada no Route 53 associada a VPC e ao DNS on-premises por forwarding de entrada
B) Zona publica no Route 53 com registro A para o IP privado, consultada pelos dois lados
C) Registro cadastrado no servidor DNS local e replicado para o Route 53 por regra de Lifecycle
D) VPC endpoint de interface do servico de Route 53, que assume a autoritividade do dominio

**Resposta: A**
**Explicacao:** (A) acerta: a zona privada do Route 53 e associada a VPC e o servidor DNS on-premises recebe a mesma zona pelo inbound forwarding, entao escritorio e microservicos respondem com o mesmo registro, sem consulta publica. (B) zona publica com IP privado entrega o endereco interno a qualquer resolvedor. (C) o Route 53 nao importa zona local e Lifecycle vale para o S3. (D) endpoint de interface entrega rota de endpoint, nao autoritividade de nome.

---

### Questao 42
A API de checkout faz 3 consultas de DNS por requisicao, para o servico de precos, o de frete e o endpoint interno, e o p95 subiu para 480 ms depois que o cache local de nomes foi desativado. O time nao pode alterar codigo das outras equipes. Qual acao age na latencia sem reescrever as tres consultas?

A) Criar zona publica com registro de alias para cada nome interno e apontar a API para ela
B) Elevar o TTL da zona publica de 60 para 3.600 segundos, reduzindo as consultas ao autoritativo
C) Publicar os tres servicos em um endpoint de interface que responde por DNS privado
D) Registrar os tres nomes em zona privada da VPC, com resposta sem sair da rede interna

**Resposta: D**
**Explicacao:** (D) acerta: cada consulta que sai da VPC para um resolvedor remoto paga a ida e a volta ate o cache daquele resolvedor; servir os tres nomes em zona privada resolve dentro da VPC, sem latencia de rede e sem mexer no codigo. (A) alias aponta para recurso da AWS e nao serve nome interno. (B) TTL alto nao remove a latencia da primeira resolucao. (C) endpoint de interface do Resolver resolve para recurso da AWS, nao para servico interno.

---

### Questao 43
Um banco PostgreSQL de 8 TB roda com os dados e o log de transacoes em volumes separados e precisa sustentar 20.000 IOPS e 900 MB/s no total, sem depender de credito de burst. O orcamento de armazenamento esta congelado neste trimestre. Qual combinacao de volumes atende?

A) Dois volumes gp3 de 4 TB com 20.000 IOPS e 900 MB/s cada, acima do teto da familia
B) Dois volumes gp3 de 4 TB com 12.500 IOPS e 1.000 MB/s, no maximo aceito em cada volume
C) Dois volumes gp3 de 4 TB com 10.000 IOPS e 450 MB/s cada, dentro do teto por volume
D) Dois volumes io2 Block Express de 4 TB com 20.000 IOPS, com a latencia garantida da familia

**Resposta: C**
**Explicacao:** (C) acerta: no gp3 os dois dimensios sao ajustaveis e independentes ate 12.500 IOPS e 1.000 MB/s por volume; o workload pede 10.000 IOPS e 450 MB/s em cada um dos dois volumes, acima da base de 3.000 e 125 MB/s, e sem consumir credito. (A) 20.000 IOPS por volume excede o teto do gp3 e a criacao falha. (B) 12.500 e 1.000 MB/s sao validos, mas cobram pelo dobro do necessario. (D) io2 entrega a garantia, porem custa varias vezes mais por GB.

---

### Questao 44
Um servico de assinatura mobile grava 55.000 operacoes por segundo em um banco InnoDB de 2 TB, e o p99 de gravacao passou de 12 ms depois que o time trocou o volume para gp3 com 12.500 IOPS. A aplicacao faz transacao unica em 6 tabelas e nao pode ser dividida. Qual volume devolve a latencia que o contrato exige?

A) gp3 com 55.000 IOPS em um unico volume de 2 TB, mantendo o mesmo tipo de volume
B) io2 Block Express com 64.000 IOPS, com 99,999% de durabilidade por volume
C) st1 com 55.000 MB/s de throughput, mantendo os mesmos 2 TB de capacidade
D) gp2 com 55.000 IOPS, contando com os creditos de burst da familia para cobrir o pico

**Resposta: B**
**Explicacao:** (B) acerta: o gp3 para em 12.500 IOPS por volume, e como a transacao unica impede dividir a carga entre volumes, o caminho de familia com IOPS garantido e o io2 Block Express, que entrega 64.000 IOPS com durabilidade de 99,999%. (A) 55.000 IOPS excede o teto do gp3 e o volume nem seria criado. (C) st1 e HDD para sequencial e nao promete IOPS nem latencia de escrita. (D) gp2 tem 3.000 IOPS de base e creditos que drenam, que e a origem do caso.

---

### Questao 45
Uma API de perfil faz 22.000 leituras por segundo no DynamoDB, das quais 91% repetem os 5 itens mais vistos, e o time nao quer operar um cluster de cache. Dois endpoints toleram ate 60 segundos de dado velho; os demais exigem leitura consistente. Qual arranjo entrega o trafego repetido?

A) Um cluster DAX com TTL de 60 segundos, atendendo os dois endpoints com leitura eventual
B) Uma replica de leitura do DynamoDB em outra regiao, sozinha, para as consultas de perfil
C) Provisionar o dobro da capacidade de leitura da tabela, elevando o minimo do auto scaling
D) Gravar os 5 itens mais vistos como objeto no S3 e servi-los por uma distribuicao no edge

**Resposta: A**
**Explicacao:** (A) acerta: o DAX e cache gerenciado para DynamoDB, com TTL nativo e sem cluster para o time manter, e 91% de repeticao com 60 s de tolerancia e o caso em que o cache tira leitura da tabela sem exigir consistencia forte. (B) replica de leitura atende multi-regiao, nao a repeticao dentro da mesma regiao. (C) capacidade maior resolve throttling, mas nao elimina leitura. (D) objeto no S3 nao responde a consulta por chave do perfil.

---

### Questao 46
Um pipeline de telemetria consome 4.000 eventos por segundo e 8 MB por segundo, com dois consumidores no mesmo grupo, e a conta esta no modo provisionado. Na campanha de trafego o volume dobra e o pipeline atrasa. Quantos shards resolvem os dois limites ao mesmo tempo?

A) 2 shards, porque cada shard entrega 2.000 eventos por segundo ao consumidor
B) 4 shards, atendendo o limite de eventos e deixando o de megabytes para depois
C) 16 shards, cobrindo o dobro do necessario para absorver a campanha inteira
D) 8 shards, porque cada shard entrega 1.000 eventos por segundo e 1 MB por segundo

**Resposta: D**
**Explicacao:** (D) acerta: cada shard entrega 1.000 registros por segundo e 1 MB por segundo, entao o dimensionamento segue o maior dos dois numeros, e 8 MB por segundo exige 8 shards; os 4.000 eventos por segundo cabem nesses mesmos 8 shards. (A) 2 shards entregam 2.000 eventos, metade do necessario. (B) 4 shards entregam 4 MB por segundo e o atraso continua. (C) 16 shards dobram a despesa do stream sem ganho, e a campanha e previsivel.

---

### Questao 47
O portal de reservas guarda sessao e carrinho em 38 GB de chave-valor com 1,1 milhao de chaves, e o cache roda em um unico no com 96% da memoria ocupada e taxa de acerto de 41%. A empresa pediu 500 mil GET por segundo, nao pode alterar a camada de dados e nao aceita manutencao em horario comercial. Qual arranjo escala o cache?

A) Migrar para Memcached com cluster mode desabilitado e aumentar a memoria do mesmo no
B) Subir um no de 160 GB e manter a particao por cliente dentro da aplicacao
C) Ativar cluster mode no Redis, distribuindo as chaves em 6 shards com promocao automatica
D) Reduzir o dado guardado para 12 GB, expulsando as chaves mais antigas para disco

**Resposta: C**
**Explicacao:** (C) acerta: o cluster mode do Redis reparte o conjunto de chaves em 6 shards, cada um em uma AZ, o que multiplica memoria e taxa de acerto, e a promocao automatica tira o no do caminho na manutencao, sem mudar o protocolo da aplicacao. (A) cluster mode desabilitado e um so no, e nao resolve os 38 GB. (B) um no maior resolve a memoria e mantem ponto unico de falha. (D) expulsar chaves derruba o acerto e altera a semantica da sessao.

---

### Questao 48
Uma esteira de pedidos exige ordem estrita e hoje envia 2.500 mensagens por segundo para uma fila FIFO, uma mensagem por chamada, o que gera throttle na SendMessage. O contrato do consumidor nao pode mudar. Qual ajuste sustenta o volume sem perder a ordem?

A) Criar 10 filas FIFO em paralelo, uma a cada 250 pedidos, e juntar o resultado no consumidor
B) Ativar o modo de alto throughput e enviar as mensagens em lotes de 10 por chamada
C) Trocar a fila FIFO por uma standard, que nao tem limite de taxa no envio
D) Manter uma mensagem por chamada e elevar a retencao da fila para 14 dias

**Resposta: B**
**Explicacao:** (B) acerta: a FIFO tem teto de 300 mensagens por segundo por chamada e 300 lotes por segundo; 2.500 mensagens em lotes de 10 viram 250 lotes por segundo, dentro do limite, e o ContentBasedDeduplication evita reenvio quando o produtor repete a chamada. (A) 10 filas criam 10 ordens independentes e quebram a ordem global. (C) a standard nao garante ordem nem entrega exatamente uma vez. (D) retencao maior nao altera nenhum limite de taxa.

---

### Questao 49
A vitrine de uma loja busca 2,4 GB de produtos a cada 30 segundos por uma camada de cache com TTL unico de 5 minutos; depois da campanha, os clientes reclamam de preco antigo por tempo demais, enquanto o nome do produto pode ficar 1 hora no cache. Qual ajuste entrega a exigencia sem perder o trafego repetido?

A) TTL curto nos campos de preco, com invalidacao por evento, e TTL longo no catalogo
B) TTL unico de 30 segundos em toda a resposta, para preco e nome refletirem o novo estado
C) Remover a camada de cache e ler direto da base, evitando qualquer janela de dado velho
D) TTL longo de 1 hora com invalidacao global do cache a cada publicacao de preco

**Resposta: A**
**Explicacao:** (A) acerta: o que exige frescor e o preco, entao TTL curto com invalidacao dirigida na mudanca encurta a janela, enquanto o restante do documento continua 1 hora em cache e mantem o trafego repetido fora da base. (B) 30 segundos em tudo derruba a taxa de acerto e multiplica as leituras da base sem necessidade. (C) sem cache os 2,4 GB a cada 30 segundos vao para a base e a latencia piora. (D) uma hora e o prazo que o cliente reclamou.

---

### Questao 50
Depois do split de um monolito, a rota /api responde no servico A, /checkout no servico B e /img continua no monolito antigo, e a sessao do checkout ainda vive na memoria do processo. O time nao pode alterar codigo nem criar mais de um balanceador. Qual desenho atende aos tres caminhos?

A) NLB com tres grupos de alvos em portas diferentes, uma por servico, mantendo a sessao em memoria
B) ALB com regra de path, listener em 443 e cookie de afinidade com a duracao da sessao
C) Tres ALBs, um dominio para cada servico, comecando pelo checkout por ser o caminho critico
D) ALB com regra de path e a sessao do checkout migrada para um Redis compartilhado

**Resposta: B**
**Explicacao:** (B) acerta: o ALB e camada 7 e roteia por path, entao /api, /checkout e /img chegam a grupos de alvos diferentes, e o cookie de afinidade mantem o pedido no mesmo alvo enquanto a sessao continua em memoria, sem mexer no codigo e sem criar outro balanceador. (A) o NLB e camada 4 e nao le path, entao os tres caminhos cairiam no mesmo alvo. (C) o enunciado proibe mais de um balanceador. (D) funciona, mas mexe na aplicacao e soma o custo do Redis.

---

### Questao 51
A aplicacao precisa aplicar limite por IP de origem e gravar no log o endereco real do cliente; hoje o trafego passa por um ALB e o log mostra o endereco do proprio ALB. A empresa nao pode alterar a aplicacao e nao usa WAF na borda. Qual arranjo entrega o IP do cliente ate o processo?

A) NLB com alvos registrados por IP, um registro por instancia, esperando preservar a origem
B) ALB com filtro de cabecalho, descartando o X-Forwarded-For antes de chegar na aplicacao
C) NLB com grupo de alvos do tipo instancia, que repassa o endereco de origem do cliente
D) CloudFront como unico balanceador, com o ALB virando origem privada da distribuicao

**Resposta: C**
**Explicacao:** (C) acerta: quando o alvo do grupo e a propria instancia, o NLB repassa o pacote com o endereco de origem intacto, e o processo ve o IP real do cliente sem mudanca de codigo. (A) alvos do tipo IP nao preservam a origem, porque o pacote e reencaminhado para outro endereco. (B) o ALB insere o X-Forwarded-For e nenhuma opcao dele entrega o IP real. (D) o CloudFront tambem insere cabecalhos e o ALB segue escondendo o cliente.

---

### Questao 52
Uma emissora transmite um evento ao vivo para 80.000 espectadores simultaneos, com 4,5 Mbps por espectador, e o codificador fica no escritorio central, cuja saida e de 1 Gbps. O ensaio de carga mostrou 300 conexoes simultaneas como limite do servidor. Qual opcao escala a entrega sem mexer no codificador?

A) Gravar o evento em HLS no S3 e usar Transfer Acceleration na distribuicao do evento
B) Servir a transmissao por uma distribuicao CloudFront apontada para o codificador de origem
C) Aumentar a saida do escritorio para 10 Gbps e manter um NLB na frente do codificador
D) Migrar a gravacao para o S3 e deixar o CloudFront ler o bucket durante a transmissao

**Resposta: B**
**Explicacao:** (B) acerta: o CloudFront abre e mantem as conexoes nos pontos de presenca e o codificador passa a receber uma unica conexao de origem, o que resolve o limite de 300 conexoes sem alterar o encoder nem o link. (A) Transfer Acceleration afeta o envio ao bucket, nao a entrega. (C) 80.000 espectadores a 4,5 Mbps somam 360 Gbps, muito acima de 10 Gbps, e o limite de conexoes continua. (D) o S3 guarda o material, mas nao serve trafego ao vivo.

---

## DOMINIO 4: Design Cost-Optimized Architectures (20%)

### Questao 53
Uma API de eventos consome 1,4 bilhao de invocacoes por mes, com 140 ms de duracao em 1.024 MB, e roda hoje em x86. O time mediu 12% menos tempo em arm64, que tem preco 20% menor por GB-segundo, mas ha uma dependencia nativa compilada so para x86 e a janela de release e de 6 semanas. Qual decisao entrega o ganho com o menor risco?

A) Migrar as funcoes para arm64 agora, compilando a dependencia nativa com toolchain de cross compile
B) Manter x86 e baixar a memoria de 1.024 MB para 512 MB, cortando o GB-segundo pela metade
C) Publicar a funcao como imagem de container, com build arm64 e retorno imediato para x86
D) Migrar para arm64 e, ate a dependencia nativa existir, apontar o alias para a versao em x86

**Resposta: C**
**Explicacao:** (C) acerta: arm64 entrega 20% de desconto por GB-segundo e 12% menos duracao na medicao, e publicar como imagem de container deixa a versao x86 pronta para rollback, o que respeita a janela de 6 semanas sem travar a release no build nativo. (A) o .so compilado para x86 nao roda em arm64 e a funcao falha em runtime. (B) menos memoria significa menos CPU alocada e a duracao pode explodir. (D) um alias so aponta para uma arquitetura.

---

### Questao 54
Uma API publica responde 900 chamadas por segundo das 8h as 20h, com 60% do volume concentrado em duas horas de pico, e o requisito e p99 abaixo de 300 ms; o cold start medido e de 1,2 s. A empresa observa que 62% das horas do mes ficam fora da janela util. Qual desenho entrega o p99 e segura o custo?

A) Concorrencia provisionada no patamar de pico, ativada por escalonamento programado e desligada a noite
B) Lambda sem provisionamento, com memoria alta e timeout de 15 segundos em toda chamada
C) Instancia EC2 ligada o tempo todo atras do API Gateway, com a funcao so no cold start
D) Concorrencia provisionada no maximo do dia inteiro, pagando as 22 horas fora do pico

**Resposta: A**
**Explicacao:** (A) acerta: a concorrencia provisionada e a forma de remover o cold start, e ela e cobrada enquanto a instancia fica pronta; dimensionar no patamar de pico e ativar por horario evita pagar as 22 horas ociosas sem perder o p99 de 300 ms. (B) memoria e timeout nao mudam o cold start de 1,2 s. (C) instancia nao remove o cold start da funcao. (D) manter o maximo 24 horas custa cerca de 3 vezes o necessario.

---

### Questao 55
Uma REST API de catalogo responde 1,8 milhao de chamadas por dia, das quais 71% sao GET de dados que mudam a cada 15 minutos, e a resposta media e de 18 KB. O time quer cortar as chamadas que chegam a origem sem mudar a contratacao da API. Qual configuracao entrega o menor custo de API Gateway?

A) Cache de stage com TTL de 60 segundos, dimensionado pelo tamanho medio das respostas
B) Cache de stage com TTL de 900 segundos e invalidacao por chave, no tamanho que comporta a resposta
C) CloudFront na frente da API, aproveitando o cache de borda dos objetos que a API devolve
D) Lambda na frente da API, filtrando no codigo as requisicoes repetidas antes do gateway

**Resposta: B**
**Explicacao:** (B) acerta: o cache do API Gateway cobra por hora, por GB e pelas requisicoes atendidas no cache, e 71% de GET com dado que muda a cada 15 minutos pedem TTL de 900 segundos; dimensionar o cache pela resposta evita falta de espaco. (A) TTL de 60 segundos deixa de atender 3 de cada 4 GETs na janela valida. (C) o CloudFront cacheia por URL e nao conhece o prazo de negocio. (D) invocar o Lambda antes do gateway adiciona chamada e cold start.

---

### Questao 56
Uma API interna de 3 milhoes de chamadas por mes precisa de autorizacao IAM por metodo, transformacao de requisicao e de resposta, e um plano de uso com cota de 5.000 chamadas por dia para o time de parceiros. A diferenca de preco entre os dois tipos de API fica abaixo de USD 40 no mes. Qual tipo atende aos tres requisitos?

A) HTTP API, porque a autorizacao IAM e nativa e por isso dispensa plano de uso
B) HTTP API com autorizacao JWT, ja que todo recurso da REST API e suportado pela HTTP API
C) REST API sem plano de uso, com throttling no gateway para segurar a cota do parceiro
D) REST API, porque IAM por metodo, transformacao e planos de uso so existem nesse tipo

**Resposta: D**
**Explicacao:** (D) acerta: a REST API e a unica que combina autorizacao IAM por metodo, transformacao de payload e planos de uso com cota por parceiro, e com 3 milhoes de chamadas a diferenca de USD 40 nao decide a escolha. (A) a HTTP API aceita IAM, mas nao tem transformacao nem plano de uso. (B) recurso da REST API nao e suportado automaticamente pela HTTP API. (C) throttling corta a cota sem visibilidade por parceiro e a transformacao continua faltando.

---

### Questao 57
Um provedor de video entrega 250 TB por mes de arquivos a clientes na Europa, na Asia e na America do Sul, hoje servidos direto pelo endpoint do S3, e a fatura de saida passou de USD 18.000. O conteudo muda pouco e o p95 de primeiro byte esta em 620 ms. Qual acao age no custo e na latencia ao mesmo tempo?

A) Habilitar o S3 Transfer Acceleration no bucket, que reduz a tarifa de saida do S3
B) Elevar o TTL da zona publica de 60 para 3.600 segundos, reduzindo saida e latencia
C) Servir por uma distribuicao CloudFront com price class que cobre as tres regioes
D) Copiar os arquivos para Europa e Asia com CRR, deixando o cliente acessar na regiao local

**Resposta: C**
**Explicacao:** (C) acerta: a AWS precifica a saida do CloudFront em faixas menores que a do S3 em volume alto, e o edge absorve o trafego repetido tirando o S3 do caminho do cliente, derrubando o p95 de primeiro byte. (A) Transfer Acceleration afeta o envio ao bucket, nao a entrega. (B) TTL alto no Route 53 nao muda a origem nem a tarifa de saida. (D) CRR multiplica o armazenamento e cobra transferencia entre regioes, e o cliente segue pagando saida.

---

### Questao 58
Um cluster Aurora MySQL de leitura institucional opera com 4 ACU medios e chega a 32 ACU por 90 segundos a cada hora, atendendo 18.000 queries por minuto no pico. A empresa paga hoje USD 2.100 por mes de capacidade provisionada e nao tem orcamento para comprar instancia. Qual opcao cobre o pico sem instance fixa?

A) Aurora Serverless v2, com minimo de 0,5 ACU e maximo de 48 ACU e escala por demanda
B) Instancia db.r6g.2xlarge provisionada, com parametro de capacidade maxima de 48 ACU
C) Aurora Serverless v1, que escala ACU por segundo e cobre o pico sem dimensionar instancia
D) Replica de leitura com escala automatica, mantendo a writer nos 4 ACU do dia inteiro

**Resposta: A**
**Explicacao:** (A) acerta: o Serverless v2 escala ACU em incrementos rapidos a partir do minimo definido, entao cobra pouco na media das 4 ACU e sobe para os 32 ACU do pico, sem comprar instancia pelo tamanho maximo. (B) capacidade maxima em instancia provisionada exige pagar o tamanho de pico o mes inteiro. (C) o Serverless v1 tem granularidade de 5 segundos e foi superado pelo v2, que sobe em segundos. (D) replica de leitura nao resolve pico de CPU na writer.

---

### Questao 59
Um ERP industrial tem 1 writer Aurora MySQL e os relatorios de BI consomem 70% das queries, podendo tolerar 4 minutos de atraso. A fatura de I/O chegou a USD 3.400 e o time quer separar a carga sem dobrar a conta de forma descontrolada. Qual arranjo responde ao requisito e ao custo?

A) Aumentar a capacidade provisionada da writer para o dobro dos ACU que ela usa hoje
B) Migrar o cluster para Aurora I/O-Optimized, que troca a cobranca por IOs por GB
C) Rodar os relatorios na propria writer com leitura consistente e cache de 1 hora no BI
D) Uma replica de leitura em outra regiao, com instancia e storage cobrados a parte

**Resposta: D**
**Explicacao:** (D) acerta: a replica de leitura e uma instancia completa, com o proprio storage e os proprios IOs, entao esse custo existe e precisa entrar no calculo; em troca ela entrega o atraso tolerado de 4 minutos e libera a writer para o ERP. (A) capacidade maior na writer encarece o mes inteiro e nao separa a carga. (B) I/O-Optimized troca a unidade de cobranca, mas nao dispensa a replica. (C) relatorio na writer consome o ERP e o cache viola o prazo.

---

### Questao 60
Um sistema de pedidos roda 30 tarefas identicas 24x7, cada uma com 4 vCPU, 30 GB de memoria e um volume EBS de 500 GB que precisa preservar os arquivos do cliente. O sistema operacional e Windows Server e o time nao quer administrar patch de SO nos nos. Qual backend do ECS atende?

A) Fargate, que entrega o SO gerenciado e cobra por vCPU e por GB enquanto a task roda
B) ECS sobre EC2 com Windows, AMI atualizada por imagem e volume EBS anexado por tarefa
C) Lambda, empacotando cada tarefa como imagem de container com concorrencia reservada
D) Fargate com EFS montado nas 30 tarefas, no lugar do volume EBS que cada uma precisa

**Resposta: B**
**Explicacao:** (B) acerta: o requisito que decide e o volume EBS de 500 GB por tarefa, e o Fargate nao anexa EBS; o caminho que entrega esse volume e o ECS sobre EC2, com AMI de Windows atualizada por imagem, de modo que o patch de SO nao vira tarefa do time. (A) e (D) atendem ao SO gerenciado, mas nao tem como anexar o volume exigido. (C) Lambda tem timeout maximo e nao oferece volume.

---

### Questao 61
Um ERP legado roda em 40 instancias Windows Server m5.2xlarge, com 8 vCPU cada, e a empresa tem licencas de SQL Server Standard compradas por nucleo, com 10 anos de validade. A fatura cresce junto com o numero de vCPU e o time suspeita de pagar duas vezes a mesma licenca. Qual acao reduz o custo sem perder o direito de uso?

A) Migrar as 40 instancias para Linux, que nao tem taxa de licenca de sistema operacional
B) Reduzir de 8 para 4 vCPU por instancia, cortando a taxa de licenca pela metade
C) Aplicar Bring Your Own License com License Manager e reetiquetar as instancias
D) Comprar licencas AWS novas por vCPU, sem trazer as licencas que a empresa ja tem

**Resposta: C**
**Explicacao:** (C) acerta: as AMIs da AWS com Windows e SQL Server ja incluem licenca cobrada por vCPU, e o BYOL com License Manager reaproveita as licencas de 10 anos que a empresa ja possui, reduzindo a fatura sem dar cobertura falsa. (A) o ERP nao roda no Linux e o SQL Server continua licenciado. (B) 4 vCPU derrubam a capacidade do banco e a licenca por nucleo continua. (D) comprar licenca nova e o caminho mais caro e duplica o investimento.

---

### Questao 62
Depois que o app duplicou o numero de usuarios, o cache Redis de sessao ficou com 3 GB de 4 GB e 62% de evictions por minuto, e a camada de aplicacao teve de subir de 12 para 46 instancias EC2 para recompor as sessoes perdidas. O orcamento de EC2 dobrou sem nenhum recurso novo no cache. Qual acao mexe na causa do custo?

A) Dimensionar a memoria do cache e revisar o TTL das sessoes, reduzindo instancias da aplicacao
B) Subir mais 34 instancias EC2, mantendo o cache como esta para absorver a demanda
C) Trocar o cache por um no unico maior, sem mexer no TTL das chaves de sessao
D) Reduzir o TTL das sessoes para 60 segundos, o que libera memoria sem tocar no cache

**Resposta: A**
**Explicacao:** (A) acerta: as 46 instancias existem para recompor o que 3 GB de cache nao guardam, entao o custo nasce do cache subdimensionado; dimensionar a memoria e revisar o TTL devolve as instancias ociosas e derruba o numero de EC2. (B) mais EC2 e mais dinheiro pelo mesmo sintoma. (C) no unico maior e ponto unico de falha e nao resolve o giro de chaves. (D) TTL menor aumenta as leituras na base e nao libera memoria de forma previsivel.

---

### Questao 63
O time de dados roda 20 consultas diarias no Athena sobre a mesma tabela de 40 TB em Parquet no S3, sem filtro de colunas, e a fatura de varredura passou de USD 4.200 no mes. Cada consulta leva 4 minutos e apenas 6 pessoas usam o resultado. Qual acao reduz o custo sem trocar de ferramenta?

A) Converter a tabela para CSV, o que faz o Athena varrer menos colunas por consulta
B) Gravar o resultado de cada consulta no S3 e consulta-lo depois, em vez de varrer a tabela
C) Aumentar a concorrencia configurada no Athena, que derruba o preco por TB varrido
D) Migrar a tabela para Redshift, com o processamento entregue pelo cluster, fora do escopo da equipe

**Resposta: B**
**Explicacao:** (B) acerta: o Athena cobra por TB varrido a cada consulta, e 20 consultas sobre a tabela inteira pagam 20 varreduras; gravar o resultado no S3 e consulta-lo depois troca varredura por leitura de objeto, o que derruba a despesa sem sair do Athena. (A) em CSV cada linha traz todas as colunas, piorando a varredura. (C) concorrencia muda o tempo de espera, nao o preco por TB. (D) trocar de engine e decisao de plataforma, nao a menor acao aqui.

---

### Questao 64
Um pipeline de analytics grava 96.000 objetos de 250 KB por dia em Parquet, consulta cada arquivo 4 vezes e a empresa concorda que os dados podem ficar em uma unica AZ. Hoje a fatura do S3 mostra USD 1.900 quase so de requisicoes. Qual classe entrega o menor custo nesse caso?

A) S3 Standard-IA, que reduz o preco por GB e mantem a cobranca por requisicao
B) S3 Glacier Flexible Retrieval aos 30 dias, para tirar o trafego do preco quente
C) S3 One Zone-Standard, que tem tarifa de requisicao menor que a da classe regional
D) S3 Express One Zone, que dispensa a tarifa por requisicao acima de 128 KB por objeto

**Resposta: D**
**Explicacao:** (D) acerta: o S3 Express One Zone e o unico que nao cobra por requisicao em objetos de 128 KB ou mais, e 250 KB passa do minimo; o preco e por TB-hora, o que derruba a fatura que era quase toda de request. (A) Standard-IA continua cobrando por requisicao e tem 30 dias minimos. (B) Glacier cobra taxa de restore e nao serve a consulta frequente do pipeline. (C) One Zone-Standard e da regiao, e a tarifa de requisicao continua.

---

### Questao 65
Um pipeline de auditoria ingeriu 2 TB por dia no ano passado e hoje usa 40 shards provisioned, com 30% de ocupacao media, pagando USD 1.900 por mes de stream. Os picos sao imprevisiveis e o orcamento de rede caiu 40%. Qual arranjo troca o modelo de preco do ingestion?

A) Manter os 40 shards provisioned e usar auto scaling de shard count nos picos da campanha
B) Reduzir para 8 shards, aceitando perder parte do volume nos dias de pico do ano
C) Migrar a ingestao para o Kinesis Data Firehose, que escala sem contagem de shards
D) Gravar os eventos direto no S3 com prefixo por hora e ler com Athena depois

**Resposta: C**
**Explicacao:** (C) acerta: o Firehose nao tem contagem de shards para dimensionar, escala sozinho com o volume ingerido e cobra por GB recebido, o que troca uma despesa fixa de 1.900 por mes por um valor ligado ao que realmente entra. (A) shards provisioned cobrados o mes inteiro nao caem sozinhos com o auto scaling. (B) 8 shards estouram o limite e a perda de evento quebra a auditoria. (D) S3 com Athena cria custo de varredura por consulta e nao e streaming.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**
