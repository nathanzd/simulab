# AWS Certified Solutions Architect - Simulado 04 (SAA-C03)
## Total: 65 Questões | Tempo Recomendado: 130 minutos

---

## DOMÍNIO 1: Design Secure Architectures (30%)

### Questão 01
Um RDS MySQL tem a senha do usuário da aplicação no Secrets Manager com rotação automática ligada no modo single-user, que executa quatro etapas. Na etapa 3, a função Lambda falhou porque o usuário de troca não tinha permissão de criar schema no banco. Qual é o estado do segredo e o que a aplicação continua usando após a falha?

A) O Secrets Manager apaga a versão criada na etapa que falhou e devolve a senha antiga no próximo GetSecretValue
B) O Secrets Manager marca a rotação como falhada e a aplicação continua usando a AWSCURRENT válida de produção
C) O Secrets Manager desabilita o segredo, e a aplicação passa a falhar na próxima conexão até o time intervir
D) O Secrets Manager promove a versão parcial a AWSCURRENT e avisa a aplicação para testar a senha nova a cada conexão

**Resposta: B**
**Explicação:** A alternativa correta é (B). Na rotação single-user a versão só vira AWSCURRENT depois que a etapa de teste passa; se a Lambda falha na etapa 3, o Secrets Manager grava a falha nos eventos de etapa e a aplicação segue usando a senha validada que já estava em produção. (A) O serviço não apaga a versão parcial. (C) desabilitar o segredo derrubaria a aplicação inteira. (D) promover uma senha não validada seria pior que a falha.

---

### Questão 02
A senha de um PostgreSQL 14 instalado em uma instância EC2, e não em RDS, fica no Secrets Manager. O time quer trocar a credencial a cada 90 dias sem intervenção manual e sem deixar texto claro na imagem da máquina. Qual é a forma correta de implementar essa rotação?

A) Habilitar a rotação automática do segredo e escolher o modo single-user, que descobre o PostgreSQL em execução na instância
B) Agendar uma tarefa do Systems Manager que execute um UPDATE de senha no PostgreSQL a cada 90 dias pela manhã
C) Anexar ao segredo uma função Lambda de rotação customizada que implementa as quatro etapas do ciclo de vida
D) Gravar a senha em um Parameter Store e configurar o Secrets Manager para buscar o valor de la a cada uso da aplicação

**Resposta: C**
**Explicação:** A alternativa correta é (C). Para credenciais que não pertencem a um serviço gerenciado, o Secrets Manager exige uma Lambda de rotação que implemente as etapas createSecret, setSecret, testSecret e finishSecret, e o próprio serviço orquestra a troca de versão. (A) O modo single-user só funciona com RDS, Aurora e Redshift. (B) Um UPDATE direto não atualiza a versão no segredo. (D) O Secrets Manager não lê valores do Parameter Store.

---

### Questão 03
Um time guarda 28.000 parâmetros de configuração, dos quais 400 são segredos como tokens de API e senhas de terceiros, em Parameter Store com o tipo SecureString. A avaliação de custo pediu para migrar tudo para o Secrets Manager. Qual é a leitura correta dessa migração?

A) A migração compensa, porque o Parameter Store não aceita SecureString e os 400 segredos ficariam expostos em texto claro
B) A migração compensa, porque o Parameter Store não suporta replicação para outra região e isso inviabilizaria o DR
C) A migração não compensa, porque o Secrets Manager é mais caro por leitura e o Parameter Store já resolve rotação e versão
D) A migração não compensa, porque o Secrets Manager guarda no máximo 4 KB e o Parameter Store aceita até 64 KB

**Resposta: B**
**Explicação:** A alternativa correta é (B). O Parameter Store é mais barato e cobre bem uso geral, mas não tem replicação nativa para outra região, o que quebra o requisito de recuperação de desastre descrito no cenário. (A) é falso: o SecureString existe justamente para cifrar o valor com chave do KMS. (C) inverte os papéis, e o Secrets Manager é o que cobra por chamada de API. (D) inverte os limites: 4 KB e o Parameter Store, 64 KB e o Secrets Manager.

---

### Questão 04
A empresa cria cerca de 500 instâncias EC2 por mês a partir de um launch template, e a credencial do banco chega hoje por variável de ambiente em texto claro. A política proíbe segredos em imagem AMI e em metadata de instância. Qual é a forma correta de entregar o segredo a instância?

A) Gravar a senha cifrada no user data e decifrar dentro do bootstrap com o AWS CLI, usando a role da instância
B) Referenciar o segredo no launch template com a sintaxe de referência dinâmica do Secrets Manager
C) Anexar uma policy do Secrets Manager ao perfil de instância para que o usuário de boot leia o valor
D) Gravar a senha em um Parameter Store e montar a variável de ambiente com um script de user data

**Resposta: D**
**Explicação:** A alternativa correta é (D). A referência dinâmica resolve o segredo no momento da instância e permite rotacionar a senha sem recriar AMI nem template. (A) deixa o valor cifrado legível em DescribeInstanceAttribute. (B) user data não resolve referência dinâmica do Secrets Manager, só tags e parâmetros do SSM passam pelo Instance Metadata Categories. (C) policy de IAM concede permissão de leitura, não injeta variável de ambiente.

---

### Questão 05
A empresa precisa de um certificado publicamente confiável para 14 hostnames, entre eles api.app.example.com, app.example.com e o curinga *.app.example.com, e todos apontam para load balancers em 5 regiões. O prazo é de 2 dias e não há equipe para responder desafios por arquivo. Qual método de validação atende?

A) Validação por DNS, com registro CNAME ou TXT publicado nas zonas autoritativas dos 14 hostnames
B) Validação por DNS em uma única zona, com um registro TXT curinga que cobre todos os 14 hostnames
C) Validação por HTTP, com o arquivo de desafio hospedado na porta 80 de cada um dos 14 hostnames
D) Validação por e-mail, com o desafio enviado ao titular do registro WHOIS de cada um dos 14 hostnames

**Resposta: A**
**Explicação:** A alternativa correta é (A). A validação por DNS é automatizável via API do Route 53 e funciona em qualquer quantidade de nomes e regiões, que é o requisito dos 14 hostnames em 5 regiões. (B) O ACM exige um registro por nome, e um TXT curinga não substitui o de api.app.example.com. (C) exigiria servir o desafio na porta 80 de cada host, o que o cenário nega. (D) e-mail não cobre o curinga e exige intervenção humana.

---

### Questão 06
Uma distribuição do CloudFront com o alternate domain name app.loja.com.br mostra erro de certificado para usuários na Europa e no Ásia, mas funciona para usuários nos EUA. O certificado foi emitido no ACM em sa-east-1 e o nome já consta no subject alternative name. Qual é a causa raiz?

A) A distribuição precisa de um segundo certificado, um por região de origem, para que cada origem possa validar
B) O domínio precisa ser validado por DNS no ACM depois da emissão, o que ainda não foi feito na conta
C) O certificado foi emitido em região errada e precisa ser reemitido em us-east-1 para ser reconhecido nas bordas
D) O CloudFront exige certificado do ACM e o certificado atual foi emitido por autoridade certificadora pública

**Resposta: C**
**Explicação:** A alternativa correta é (C). O CloudFront usa certificados ACM da região us-east-1 em todas as bordas do mundo, e um certificado emitido em outra região não é reconhecido, o que explica funcionar só para os EUA. (A) O certificado e do CloudFront, não dá origem. (B) O nome já consta no SAN e a validação só afeta a emissão. (D) Um certificado público vale justamente para o CloudFront, o requisito é a região de emissão.

---

### Questão 07
Uma companhia tem 28 microsserviços que se chamam por nome interno, como pedido.service.consul, e rodam em 12 VPCs distribuídas em 3 contas. A política exige mTLS entre os serviços e nenhuma autoridade certificadora pública pode emitir para esses nomes. Qual é a solução?

A) Instalar uma autoridade certificadora própria em cada uma das 12 VPCs e revogar os certificados públicos emitidos
B) Emitir um certificado ACM público curinga que cubra o domínio interno da empresa e distribuí-lo no código
C) Criar uma ACM Private CA, emitir os certificados e alcançar a CA pelas workloads com um VPC endpoint
D) Usar certificados do ACM com validação por e-mail e distribuí-los manualmente na imagem de cada serviço

**Resposta: C**
**Explicação:** A alternativa correta é (C). A ACM Private CA assina certificados para nomes internos e para uso privado, e o VPC endpoint de interface da ACM PCA dá acesso às workloads sem expor a CA na internet. (A) Uma CA por VPC não escala para 12 VPCs em 3 contas e não integra com o ecossistema AWS. (B) nenhum certificado público cobre um TLD interno. (D) validação por e-mail não funciona para nome interno e a distribuição manual não é gerenciável.

---

### Questão 08
Um backup de 8 TB por dia vai para o S3 com SSE-KMS usando uma CMK da própria empresa. O time de segurança descobriu que o KMS nunca recebe os 8 TB e processa algo bem menor a cada gravação. Qual é a leitura correta do que a CMK efetivamente protege nesse desenho?

A) A CMK protege a chave de dados que cifra o objeto, e o objeto de 8 TB é cifrado localmente com essa chave de dados
B) A CMK protege o bucket inteiro, e o S3 usa a mesma CMK para cifrar cada bloco do objeto individualmente
C) A CMK protege o tráfego entre o S3 e o KMS, e o objeto é cifrado no cliente com a chave de dados do S3
D) A CMK protege a chave do bucket, e cada objeto recebe uma chave de dados nova gerada sem participação do KMS

**Resposta: A**
**Explicação:** A alternativa correta é (A). É a criptografia de envelope: o KMS gera uma chave de dados por objeto, a chave de dados é devolvida cifrada pela CMK e o S3 cifra os 8 TB com ela, então a CMK nunca vê o texto claro nem o volume de dados. (B) não existe cifragem por bloco com a mesma CMK no SSE-KMS. (C) inverte o papel da CMK, que protege a chave e não o transporte. (D) A geração da chave de dados no SSE-KMS sempre passa pelo KMS.

---

### Questão 09
A empresa usa o AWS Backup para guardar snapshots de RDS e volumes EBS cifrados com uma CMK, e o restore falhou com acesso negado nas operações de restore. O time quer conceder o mínimo necessário sem abrir a key policy para toda a conta. Qual é a solução?

A) Alterar a key policy da CMK para permitir kms:Decrypt a todos os principals da conta 123456789012
B) Criar um alias apontando para a CMK e configurar o vault para usar o alias no lugar do ARN da chave
C) Criar um grant na CMK para o principal de serviço do AWS Backup, limitado as operações de cifrar e decifrar
D) Habilitar a rotação automática da CMK para que o AWS Backup use uma versão nova da chave a cada operação

**Resposta: C**
**Explicação:** A alternativa correta é (C). O grant entrega ao principal de serviço do AWS Backup o uso da chave limitado as operações de Encrypt e Decrypt, sem conceder Encrypt a conta inteira e sem alterar a key policy. (A) abrir kms:Decrypt para a conta quebra o menor privilégio que o cenário exige. (B) alias é apenas um ponteiro com nome amigável e não concede permissão nenhuma. (D) rotação anual não concede acesso e ainda exige esperar a próxima versão da chave.

---

### Questão 10
Depois de criar um grant de decrypt na CMK para a role lab-cross-roles na conta 999999999999, o time do parceiro ainda recebe AccessDeniedException ao chamar kms:Decrypt. O grant foi criado com o ARN completo da role e com o contexto de cifragem certo. O que falta?

A) O principal do grant também precisa de uma IAM policy na conta 999999999999 que conceda kms:Decrypt no ARN da chave
B) A key policy da CMK precisa de uma instrução que negue o ARN da role para que o grant prevalece sobre o comportamento padrão
C) É preciso replicar a CMK para a conta do parceiro antes de qualquer grant cross-account funcionar
D) É preciso habilitar a rotação automática da CMK para que o ARN do grant passe a ser aceito pelo KMS

**Resposta: A**
**Explicação:** A alternativa correta é (A). O grant é avaliado em conjunto com a IAM policy do principal na própria conta, então a role do parceiro precisa de uma policy que conceda kms:Decrypt no ARN da CMK, além de o grant existir. (B) Um Deny na key policy bloquearia o acesso, não habilitaria o grant. (C) grant cross-account não exige replicar a chave. (D) rotação automática não altera quem pode usar a chave nem o ARN referenciado.

---

### Questão 11
Uma CMK usada por 60 buckets S3 e 12 clusters RDS tem rotação automática anual habilitada há 2 anos. A auditoria perguntou o que essa rotação realmente protege. Qual é a avaliação correta?

A) Ela cria uma versão nova do material da chave a cada ano, mas não protege contra quem tem kms:Decrypt autorizado
B) Ela recifra todos os objetos antigos com a versão nova e reduz a janela de exposição de um vazamento de chave
C) Ela impede a exclusão da chave e da chave de réplica multi-region enquanto a rotação estiver habilitada
D) Ela impede o uso da chave em outras regiões e obriga o tráfego a passar pela região de origem

**Resposta: A**
**Explicação:** A alternativa correta é (A). A rotação automática do KMS cria uma versão nova do material por baixo da mesma chave, mantendo o ARN e a key policy, e o texto cifrado antigo continua decifrável. (B) O S3 e o RDS não são recifrados em massa, cada objeto mantém a chave de dados com que foi gravado. (C) A rotação não bloqueia ScheduleKeyDeletion. (D) A regionalidade da chave vem da key policy, não dá rotação.

---

### Questão 12
O time de Finanças pediu a destruição de uma CMK sem uso há 14 meses para reduzir custo. O engenheiro chamou ScheduleKeyDeletion com janela mínima de 7 dias. Qual é o estado da chave e dos dados cifrados com ela durante essa janela?

A) A chave fica em PendingDeletion, mas continua aceitando chamadas de kms:Decrypt com a versão mais antiga
B) A chave fica habilitada e continua cifrando, e os dados viram irrecuperáveis só quando a exclusão conclui
C) A chave fica desabilitada e não pode mais cifrar nem decifrar, e a exclusão pode ser cancelada dentro dos 7 dias
D) A chave fica desabilitada e os dados ficam ilegíveis de imediato, sem caminho para reverter a operação

**Resposta: C**
**Explicação:** A alternativa correta é (C). No período de exclusão a chave fica Disabled, ou seja, nenhuma operação criptográfica é aceita e os dados ficam temporariamente inacessíveis, e CancelKeyDeletion reativa tudo dentro dos 7 dias. (A) Uma chave Disabled não aceita Decrypt. (B) não existe estado em que a chave siga operando durante a espera. (D) elimina a única garantia do período de exclusão, que é poder reverter.

---

### Questão 13
Uma aplicação distribuída em 6 contas e 3 regiões cifra dados pela referência kms:alias/dados-sensiveis. O time adotou chave multi-region para manter o mesmo nome de alias em qualquer região, mas ficou em dúvida sobre a chave de réplica. Qual é a afirmação correta?

A) A chave de réplica tem o mesmo ID de chave da primária, mas tem key policy própria e pode ser desabilitada sem afetar a primária
B) A chave de réplica compartilha a key policy da primária, e desabilitar a primária derruba a réplica em todas as regiões
C) O alias aponta para uma versão específica da chave, então trocar para a réplica exige criar um alias novo
D) O alias é replicado para todas as regiões assim que a chave multi-region é criada, sem declaração adicional

**Resposta: A**
**Explicação:** A alternativa correta é (A). A réplica de uma chave multi-region compartilha o key ID e o material original, mas tem key policy, grants e estado de rotação próprios, e desabilitar a réplica não afeta a primária. (B) é falso: a key policy e individual por réplica. (C) Um alias sem versão aponta para a chave, não para uma versão de material. (D) aliases nomeados com alias/ são regionais e precisam ser replicados a mão.

---

### Questão 14
Um bucket recebe 1,8 milhão de PUTs por dia de objetos de 6 KB vindos de um pipeline de eventos. A auditoria exigiu criptografia em repouso com chave gerenciada pela AWS, e o orçamento não comporta as chamadas de API do KMS. Qual modo atende às duas condições?

A) SSE-C com uma chave AES-256 de 256 bits gerenciada no HSM da empresa é enviada em cada requisição
B) SSE-KMS com uma CMK da empresa e uma key policy que permite o principal que escreve no bucket
C) SSE-S3 com AES-256, que usa chave gerenciada pela AWS e não cobra por requisição de cifragem
D) SSE-KMS com a chave gerenciada aws/s3, que também cobra por chamada de API Encrypt

**Resposta: C**
**Explicação:** A alternativa correta é (C). O SSE-S3 cifra cada objeto com AES-256 usando chave gerenciada e rotacionada pela própria AWS, sem nenhuma chamada de API cobrada, o que resolve o volume de 1,8 milhão de PUTs diários. (D) falha no critério de custo: SSE-KMS com chave gerenciada também cobra por requisição. (B) cobra ainda mais, com CMK própria. (A) O SSE-C exige que a aplicação envie a chave e o HSM da empresa e a fonte dela, não dá AWS.

---

### Questão 15
Uma rede de diagnóstico guarda 12 TB de exames em JPEG no S3. A exigência é que a chave nunca exista dentro da conta AWS, que fique em um HSM do hospital e que a rotação da chave seja feita pelo hospital, com um ano de chave antiga ainda disponível. Qual modo atende?

A) SSE-S3 com Object Lock em governança e retenção de 365 dias, o que impede a leitura fora do hospital
B) SSE-KMS com uma CMK da conta do hospital importada como material externo da chave gerenciada
C) SSE-C com uma chave AES-256 de 256 bits gerenciada no HSM do hospital é enviada a cada requisição
D) SSE-KMS com uma CMK da conta AWS e uma chave de réplica multi-region em us-east-1

**Resposta: C**
**Explicação:** A alternativa correta é (C). No SSE-C a chave de dados fica sob controle total do cliente, fora da AWS, e o hospital gerencia rotação e retração conforme a exigência de um ano de chave antiga. (A) O Object Lock protege contra exclusão, mas a chave continua sendo gerenciada pela AWS. (B) A chave ainda vive na conta AWS, o que viola o requisito principal. (D) também mantém a chave na AWS e ainda cobra por requisição.

---

### Questão 16
Três meses depois de ativar EBS encryption by default na conta 111111111111, a Assurance pediu a lista de volumes que seguem sem cifragem. Qual conjunto está correto nessa conta?

A) Apenas os volumes criados antes da ativação e os volumes já existentes que foram recuperados de snapshots antigos
B) Todos os volumes criados a partir de snapshots não cifrados antigos, porque a definição só vale para volume novo
C) Nenhum volume, já que a definição passa a valer retroativamente para todo o armazenamento de bloco da conta
D) Apenas os volumes de tipo gp3, já que os tipos de volume anteriores ao gp2 ficam fora da definição

**Resposta: A**
**Explicação:** A alternativa correta é (A). EBS encryption by default vale para todo volume novo criado a conta, inclusive a partir de snapshot não cifrado, mas não criptografa retroativamente os volumes que já existiam, que precisam ser copiados para um snapshot cifrado. (B) é o oposto do comportamento real, o snapshot não cifrado gera volume cifrado. (C) A definição não tem efeito retroativo. (D) não existe restrição por tipo de volume.

---

### Questão 17
Um RDS MySQL 8.0 de 900 GB foi criado há 4 anos sem criptografia em repouso. A empresa tem janela de manutenção de 20 minutos, não pode perder escritas e precisa de cifragem em repouso e em trânsito. Qual caminho atende com o menor impacto?

A) Executar um comando de alteração de cifragem tabela por tabela dentro da janela de 20 minutos
B) Recriar a instância a partir de um snapshot do mesmo tipo, mantendo o parâmetro padrão de cifragem do RDS
C) Ativar a cifragem no volume que sustenta a instância e forçar um reboot do banco de dados
D) Ativar require_ssl no grupo de parâmetros, copiar um snapshot com cifragem e restaurar a partir dele

**Resposta: D**
**Explicação:** A alternativa correta é (D). A cifragem em repouso do RDS só pode ser habilitada na criação, então o caminho é snapshot, cópia com criptografia e restore em nova instância, e o require_ssl no grupo de parâmetros cobre a cifragem em trânsito. (A) não existe comando de alteração de cifragem por tabela no MySQL gerenciado. (B) O parâmetro padrão não retroage para o snapshot antigo. (C) RDS gerenciado não expõe o volume para cifragem manual.

---

### Questão 18
Um ALB na frente do portal do cliente aceita hoje TLS 1.0 e TLS 1.1, e o time quer proibir tudo abaixo de TLS 1.2 e fazer o navegador lembrar da regra por 12 meses. Qual combinação atende?

A) Security policy do listener com TLS13-1-2 e um header Strict-Transport-Security na resposta do backend
B) Security policy do listener com TLS 1.0 habilitado e um header HSTS devolvido pela aplicação
C) Security policy do listener com TLS13-1-2 e um parâmetro do grupo que rotaciona o certificado todo ano
D) Security policy do listener com TLS 1.2 e uma regra do WAF que bloqueia quem não acessa por HTTPS

**Resposta: A**
**Explicação:** A alternativa correta é (A). A security policy do listener com ELBSecurityPolicy-TLS13-1-2 recusa TLS 1.0 e 1.1 no balanceador, e o Strict-Transport-Security,max-age=31536000 faz o navegador aplicar a regra sem consultar o servidor por 12 meses. (B) manter TLS 1.0 no listener anula a exigência. (C) rotação de certificado não tem relação com versão de TLS. (D) O WAF não negocia versão de TLS, o cliente cairia em fallback para HTTP.

---

### Questão 19
O time guarda hoje a senha do Postgres em um Parameter Store como SecureString e quer obter no RDS a mesma proteção com cifragem gerenciada pela empresa. Qual é a avaliação técnica correta da substituição?

A) Trocar por KMS resolve a proteção em repouso, mas o Secrets Manager segue sendo o serviço que sabe a versão válida e rotaciona
B) Trocar por KMS é suficiente, porque a CMK com rotação anual substitui o controle de versão do segredo
C) O Secrets Manager devolve o valor em texto claro no GetSecretValue, o que dispensa cifragem no lado do RDS
D) O Parameter Store com SecureString é superior, porque aceita até 64 KB e replica o segredo para outra região

**Resposta: A**
**Explicação:** A alternativa correta é (A). A CMK entrega a cifragem em repouso com chave da empresa e rotação anual, mas quem controla qual versão da senha está válida e quem executa a troca e o Secrets Manager, com suas quatro etapas. (B) confunde rotação de chave de cifragem com rotação da credencial. (C) devolver texto claro da API não dispensa a cifragem do armazenamento do RDS. (D) inverte os limites de tamanho e a falta de replicação do Parameter Store.

---

## DOMÍNIO 2: Design Resilient Architectures (26%)

### Questão 20
Um portal é servido por 4 regiões e a empresa quer que cada usuário seja atendido pela região de menor latência medida pela AWS. O time de redes alerta que parte dos resolvedores corporativos ignora o TTL e mantém a resposta antiga. Qual é a avaliação correta do latency-based routing nesse cenário?

A) A AWS mede a latência por usuário e por requisição, então cada consulta pode cair em uma região diferente mesmo com cache
B) A AWS mede a latência entre região e cliente e entrega o registro mais próximo, mas resolvedores que ignoram TTL podem manter a resposta antiga
C) A AWS usa o geolocation do visitante para escolher a região, e o TTL só pesa no custo das consultas de DNS
D) A AWS mede a latência real do usuário e recalcula o registro a cada consulta feita ao servidor autoritativo

**Resposta: B**
**Explicação:** A alternativa correta é (B). O latency-based routing usa a latência medida entre a região AWS e a localização do cliente, entrega um único registro e não tem garantia por consulta, então um resolvedor que ignora o TTL mantém a região antiga. (A) não há medição nem escolha por requisição. (C) é a geolocation routing, que usa país, não latência. (D) não há recálculo por consulta ao autoritativo.

---

### Questão 21
Uma loja quer que todos os visitantes de língua portuguesa, vindos do Brasil, de Portugal e de Angola, caiam no data center em sa-east-1, e que o restante da Europa vá para eu-west-1. Qual é a avaliação correta do que o geolocation routing do Route 53 permite?

A) O Route 53 roteia por país, então os 3 países podem apontar para o mesmo registro, e o que não casa cai no grupo default
B) O Route 53 roteia pelo idioma do navegador, então os lusófonos chegam ao Brasil sem precisar listar os países
C) O Route 53 combina país e estado, o que permite separar Portugal do restante da Europa em registros distintos
D) O geolocation routing depende do geolocalizador do navegador e falha em redes corporativas com DNS interno

**Resposta: A**
**Explicação:** A alternativa correta é (A). O critério do geolocation routing e o país detectado, nunca o idioma, então listar Brasil, Portugal e Angola no mesmo registro entrega a regra pedida, e quem não casa em nenhum grupo vai para o default. (B) não há leitura de idioma do navegador. (C) não existe granularidade de estado no Route 53. (D) A detecção é feita a partir da origem da consulta DNS, e não do navegador.

---

### Questão 22
Um time de produto quer testar um novo motor de checkout em 4% das requisições, num pico de 900 requisições por segundo, e derrubar a mudança quando a taxa de erro passar de 0,5%. Qual é a combinação correta?

A) Weighted routing com pesos 4 e 96, mais um health check do ALB apontando para o cluster do canário
B) Weighted routing com pesos 4 e 96, mais um CloudWatch alarm e uma ação automática que altera o peso quando o limite é estourado
C) Latency based routing com pesos 4 e 96, mais um health check do ALB para o restante do tráfego
D) Weighted routing com pesos 4 e 96, mais um Lambda que sorteia o peso do canário a cada 15 minutos

**Resposta: B**
**Explicação:** A alternativa correta é (B). O weighted routing faz a rampa 4/96 e o CloudWatch alarm sobre a taxa de erro do canário aciona a automação que zera o peso, o que casa com o critério de rollback por 0,5% de erro. (A) O health check só mede disponibilidade, não taxa de erro, e a falha retira o canário de golpe, sem rampa. (C) não se combina latência com pesos. (D) A escolha fica imprevisível para o usuário e não usa o critério de erro.

---

### Questão 23
O portal da empresa tem 8 servidores distribuis em 3 AZs e o time quer que o Route 53 entregue o cliente direto ao servidor saudável, sem balanceador, e que o cliente pare de usar um servidor assim que ele caia. Qual é a característica correta do multivalue answer?

A) O Route 53 devolve até 8 respostas com o IP dos servidores saudáveis, e o próprio cliente escolhe um e abre a conexão direta
B) O Route 53 devolve uma única resposta com o IP do servidor de menor latência, medida entre as regiões
C) O Route 53 devolve as respostas ordenadas por preferência e o cliente percorre a lista até conseguir conexão
D) O Route 53 devolve um conjunto com pesos definidos e distribui o tráfego entre os servidores de forma proporcional

**Resposta: A**
**Explicação:** A alternativa correta é (A). O multivalue answer devolve várias respostas saudáveis, todos com o mesmo nome, e quem resolve escolhe um IP e conecta direto; com o health check do Route 53 o IP que falha deixa de entrar na resposta. (B) isso é latency-based routing e devolve uma resposta só. (C) O Route 53 não ordena nem define preferência. (D) isso é weighted routing, que devolve uma única resposta por consulta.

---

### Questão 24
A empresa quer que, quando o health check do primário falhar, o Route 53 leve 100% do tráfego para a secundária, e que a volta ao primário ocorra sozinha assim que o health check recuperar. Qual é a configuração correta?

A) Dois registros com o mesmo nome, um do tipo Failover primary e outro secondary, e health checks associados aos dois
B) Dois registros com routing policy weighted de 100 e 0, reajustados a mão quando o health check falhar
C) Um registro do tipo Simple apontando para a primária e um alias de região apontando para a secundária
D) Um registro do tipo Latency com região primária e secundária, mais um health check com região de falha

**Resposta: A**
**Explicação:** A alternativa correta é (A). O failover routing usa dois registros do mesmo nome, primary e secondary, com health checks obrigatórios, e o Route 53 move todo o tráfego para a secundária em segundos e volta sozinho quando o primário recupera. (B) pesos exigem ajuste manual e não há automação. (C) são tipos diferentes, e o alias de região não faz failover. (D) latency routing escolhe a região mais próxima, não o alvo com falha.

---

### Questão 25
O time de negócio definiu que o checkout está indisponível quando o carrinho leva mais de 400 ms, e o Route 53 deve retirar a região do balanceamento. O health check atual só verifica se a porta 443 responde em 3 segundos. Qual é a forma correta de expressar esse requisito?

A) Health check customizado com uma string de busca de tempo no corpo da resposta, e TTL de 30 s no registro
B) Health check customizado do CloudFront que mede a latência da resposta e falha quando passa de 400 ms
C) Health check do Route 53 com caminho /healthz e intervalo de 15 segundos, sem string de busca
D) Medir a latência no ALB com alarm do CloudWatch e mudar o peso do registro ponderado no limite

**Resposta: A**
**Explicação:** A alternativa correta é (A). O health check customizado do Route 53 procura uma string no corpo da resposta, então a aplicação só a inclui quando o carrinho responde dentro de 400 ms e o registro sai de circulação enquanto isso. (C) O caminho sozinho devolve 200 e não representa tempo. (B) não existe health check customizado no CloudFront. (D) trocar peso ponderado não remove o endpoint e deixa passar tráfego ruim.

---

### Questão 26
A empresa fixou TTL de 30 segundos no registro do portal porque o plano de DR exige concluir a troca de tráfego em menos de 2 minutos. As consultas ao autoritativo subiram de 4 mil para 1,4 milhão por mês e o time quer reduzir o custo sem perder o objetivo. Qual é a avaliação correta?

A) O TTL curto força consultas frequentes ao autoritativo, e subir para 60 s ainda permite concluir a troca dentro dos 2 min
B) O TTL curto é gratuito, e o custo vem apenas das consultas de saída para a internet feitas pelo cliente
C) O custo está nas consultas ao autoritativo e o TTL é obrigado a ficar abaixo de 60 s por padrão da AWS
D) O TTL só vale para registros com routing policy de failover e não tem efeito nenhum em um registro simples

**Resposta: A**
**Explicação:** A alternativa correta é (A). Consultas ao autoritativo do Route 53 são cobradas por volume, e o TTL curto é o que multiplica as consultas; subir para 60 s corta o custo pela metade e ainda deixa a troca caber na janela de 2 minutos do plano. (B) O cliente não paga pelas consultas ao autoritativo. (C) não existe limite de 60 s imposto pela AWS. (D) TTL vale para qualquer registro, e o failover routing é só um dos usos.

---

### Questão 27
Um parceiro B2B do cliente só aceita conexões vindas de uma faixa de IPs que ele na AWS, e o tráfego vem de 3 regiões. A aplicação e dinâmica, com Nginx e API, e não há conteúdo estático a cachear. Qual é a diferença que decide a escolha do serviço?

A) O Global Accelerator entrega um par de IPs estáticos anycast em bordas de várias regiões e acelera tráfego dinâmico
B) O CloudFront entrega um par de IPs estáticos anycast, mas só aceita tráfego dinâmico e ignora o que está em cache
C) O Global Accelerator usa um nome de distribuição e não pode ser liberado no firewall do parceiro por faixa de IP
D) O CloudFront é a única opção com IP estático, e o Global Accelerator depende de um balanceador na origem

**Resposta: A**
**Explicação:** A alternativa correta é (A). O Global Accelerator mantém um par de IPs estáticos anycast, o que permite a liberação no firewall do parceiro, e encaminha tráfego TCP e UDP até a região de origem mais próxima, servindo bem aplicações dinâmicas. (B) é o contrário: o CloudFront é feito para cache de conteúdo e usa nome de distribuição. (C) é falso, o IP estático anycast é justamente o diferencial do serviço. (D) O Global Accelerator não depende de ALB na origem.

---

### Questão 28
Uma API interna atende em 3 AZs, e cada uma tem um NLB com instâncias EC2 por trás. O time mediu tráfego constante entre AZs e latência média de 180 ms, e quer reduzir o custo de transferência sem mudar a forma de entrada. Qual é a alteração correta?

A) Substituir os NLBs por ALBs com roteamento por host e deixar uma instância por AZ
B) Ativar cross-zone load balancing nos NLBs e manter a mesma quantidade de instâncias em cada AZ
C) Manter os NLBs atuais e criar um endpoint de interface da VPC para a porta da API em cada AZ
D) Reduzir para um único NLB com as 3 AZs habilitadas e desativar o cross-zone no balanceador

**Resposta: B**
**Explicação:** A alternativa correta é (B). O cross-zone load balancing, desativado por padrão no NLB com target type instance, faz o balanceador encaminhar para qualquer AZ habilitada e elimina o tráfego entre AZs e o custo de transferência correspondente. (A) O ALB custa mais e não resolve a causa. (C) O endpoint de interface não é caminho para tráfego entre cliente e instância. (D) trocar a arquitetura e trocar o comportamento, o que o cenário exige para não fazer.

---

### Questão 29
Uma plataforma de vídeo quer active-active em us-east-1 e eu-west-1, com RPO zero declarado, e qualquer usuário deve escrever no sistema da sua região. O que impede isso na prática?

A) O RPO zero exige replicação síncrona entre regiões, e a AWS não oferece isso para bancos nem para armazenamento
B) O Route 53 Health Checks não suporta failover entre regiões, o que torna o active-active impossível de fazer
C) O modo active-active exige que as duas regiões fiquem na mesma conta AWS para que o IAM seja idêntico
D) O RPO zero só é possível com RDS Multi-AZ, e o Multi-AZ não cruza a fronteira de região

**Resposta: A**
**Explicação:** A alternativa correta é (A). RPO zero exige que o mesmo dado seja gravado nas duas regiões antes da confirmação, o que pede replicação síncrona entre regiões, e a AWS oferece apenas replicação assíncrona cross-region, tipicamente com RPO de segundos a minutos. (B) O health check do Route 53 é justamente a base do failover entre regiões. (C) contas diferentes são o caso comum é suportado. (D) O Multi-AZ nunca cruza região, mas ele também não entrega RPO zero cross-region.

---

### Questão 30
O plano de DR define RTO de 20 minutos e RPO de 5 minutos para um portal B2B com 3.000 assinantes. O cutover usa um registro DNS com TTL de 60 s e um health check do Route 53 que falha em 3 s. Quanto tempo o plano precisa reservar, no mínimo, só para a propagação do nome?

A) Cerca de 20 minutos, porque o RTO precisa ser consumido integralmente pela propagação antes da restauração
B) Cerca de 63 segundos, somando o TTL de 60 s com os 3 s de detecção do health check
C) Cerca de 63 segundos, mas o plano é inválido porque o RPO de 5 min não é garantido por um switchover via DNS
D) Cerca de 1 hora, porque o TTL só vale para quem resolveu antes do failover e os demais consultariam de novo

**Resposta: B**
**Explicação:** A alternativa correta é (B). O pior caso e o cliente que acabou de resolver, que segura a resposta até o TTL de 60 s, somado aos 3 s que o health check leva para detectar a falha, o que deixa folga dentro do RTO de 20 min. (A) O RTO é o prazo total do plano, não o tempo de propagação. (C) O RPO se refere a perda de dados e vem da replicação, não do nome. (D) quem ainda não resolveu recebe a resposta nova.

---

### Questão 31
Um Aurora Global Database tem o cluster primário em sa-east-1 e dois clusters secundários, um em us-east-1 e outro em eu-west-1, somando 180 TB. A região sa-east-1 foi declarada inacessível e o data center está sem energia. Qual é a sequência correta de recuperação?

A) Promover o cluster secundário de us-east-1, remover a região primária do database global e reassociar sa-east-1 depois
B) Executar failover para o secundário de eu-west-1 e esperar a primária reconectar sozinha quando a região voltar
C) Promover o secundário e esperar a reconciliação automática do Aurora, sem remover nem reassociar a região inacessível
D) Criar um snapshot do cluster global e restaurar em uma região nova, descartando os dois clusters secundários

**Resposta: A**
**Explicação:** A alternativa correta é (A). Com a primária inacessível, o procedimento e promover um cluster secundário, que passa a ser o primário do database global, remover a região que caiu e reassociar sa-east-1 quando ela voltar, evitando conflito de escrita. (B) O problema era a região da primária, não a escolha do secundário. (C) sem remover a região inacessível o cluster global fica ambíguo. (D) Um snapshot global exigiria tempo e custo que o cenário não permite.

---

### Questão 32
O compliance exige que os objetos de um bucket em sa-east-1 estejam disponíveis em us-east-1 com perda máxima de 15 minutos, e hoje a cópia é feita por um job que roda a cada hora. Qual é a alteração que atende o requisito sem trocar a estratégia de replicação?

A) Ativar a replicação de objetos com o método assíncrono, que entrega RPO de 15 min entre as duas regiões
B) Ativar o versionamento no bucket de destino e acelerar o job horário com upload em paralelo
C) Criar Multi-Region Access Points e apontar os clientes para eles, o que garante sozinho o RPO de 15 min
D) Converter o bucket em um bucket replicado com replicação assíncrona para a região mais próxima

**Resposta: A**
**Explicação:** A alternativa correta é (A). A replicação de objetos com método assíncrono entre regiões entrega RPO de 15 minutos e 99,99% de disponibilidade, atendendo o limite de perda do compliance sem trocar a estratégia. (C) O Multi-Region Access Point resolve acesso ativo a duas regiões, não o prazo de cópia do histórico do bucket. (D) apontar a replicação para uma região vizinha não reduz o RPO. (B) acelerar o job é frágil e não garante o prazo de 15 min.

---

### Questão 33
Um portal de notícias usa ElastiCache for Redis em cache-aside com TTL de 10 minutos, numa região primária. A empresa quer que, se a primária cair, o cache volte a atender em menos de 5 minutos, e os clientes aceitam dados levemente velhos. Qual é a opção correta?

A) Multi-AZ no cluster primário, que promove a réplica em outra AZ da mesma região em poucos segundos
B) Replication group com 2 clusters e leitura direta do secundário pela aplicação, sem promoção
C) Redis OSS com engine 6.2 e um cluster por região, alimentados pelo mesmo pipeline de eventos
D) Global Datastore com um cluster secundário na região secundária e promoção automática em RTO de menos de 5 min

**Resposta: D**
**Explicação:** A alternativa correta é (D). O Global Datastore replica o cluster para outra região e promove o secundário em RTO de menos de 5 minutos entre regiões, servindo o cache com os dados que eram aceitos pela própria política cache-aside. (A) O Multi-AZ é rápido, mas não sobrevive a perda da região primária. (B) leitura no secundário sem promoção deixa dois estados e não cumpre o RTO. (C) dois clusters independentes não trocam dado nem promovem.

---

### Questão 34
Um cadastro de clientes usa DynamoDB Global Tables com réplicas em us-east-1, eu-west-1 e ap-northeast-1. Um usuário na Austrália atualiza o telefone e, 300 ms depois, um processo no mesmo país lê o item e ainda vê o telefone antigo. Qual é a ordem de replicação que explica isso?

A) A replicação e assíncrona e não há ordem entre réplicas, então a leitura local pode ver a versão antiga poucos milissegundos depois da escrita
B) A tabela espera confirmação em 2 das 3 regiões antes de devolver o item ao cliente que escreveu
C) A leitura local devolve um snapshot do momento do cache do DAX, que expira a cada 5 segundos
D) A réplica da Oceania é alimentada pela réplica de eu-west-1, o que adiciona um ciclo inteiro de atraso

**Resposta: A**
**Explicação:** A alternativa correta é (A). A Global Table replica de forma assíncrona e não garante ordem nem leitura coerente após escrita cross-region, então os 300 ms servem apenas para a região de escrita. (B) não há quórum de escrita entre regiões. (C) O cenário fala em leitura direta na tabela, não em cache. (D) O caminho de replicação e direto entre as regiões, sem passar por eu-west-1.

---

### Questão 35
O plano de DR foi escrito há 2 anos, cobre 4 aplicações e 2 bancos, e nunca foi exercitado. No primeiro exercício a equipe descobriu, depois de 1 hora, que o snapshot do RDS não pode ser restaurado em uma conta diferente da original. O que o plano deveria ter definido?

A) A conta de destino, as policies IAM e a chave de cifragem de cada recurso, validadas por um restore test periódico
B) A ordem de desligar os bancos de origem antes do restore, para que não haja concorrência de escrita
C) A faixa de IPs elásticos que cada aplicação usará na região secundária, para manter a liberação do firewall
D) A política de backup contínuo do Aurora, que impede a restauração cruzada entre contas e entre regiões

**Resposta: A**
**Explicação:** A alternativa correta é (A). O que travou o exercício foi o contexto do destino: conta, permissões e chave de cifragem precisam existir antes do restore, e um restore test periódico é o que transforma o plano em algo verificado. (B) desligar a origem antes vem depois do restore funcional. (C) faixa de IP e detalhe de rede, não o bloqueio encontrado. (D) não existe bloqueio de backup contínuo, e o Aurora restore cross-region existe.

---

### Questão 36
A região us-east-1 ficou inacessível por 3 horas. O plano mantém TTL de 5 minutos, mas a promoção do cluster Aurora secundário em eu-west-1 leva 25 minutos e o job que altera o DNS leva 6 minutos. Qual é a ação correta durante essa janela de 31 minutos?

A) Manter o registro apontando para a primária e elevar o TTL para 30 minutos, reduzindo o número de consultas
B) Apontar o nome para um registro de erro controlado e, após a promoção, trocar para o endpoint secundário
C) Reduzir o TTL para 30 segundos e reexecutar o job de DNS a cada 30 segundos até a primária voltar
D) Não alterar o registro e deixar o health check do Route 53 retirar a primária de circulação sozinho

**Resposta: B**
**Explicação:** A alternativa correta é (B). Sem destino pronto, um registro que devolve erro controlado de manutenção é melhor que deixar o usuário sofrer timeout, e a troca para o secundário só deve ocorrer depois da promoção. (A) elevar o TTL piora a janela. (C) TTL curto não adianta sem alvo pronto. (D) O health check tiraria a primária, mas o registro seguiria apontando para um cluster não promovido.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**

## DOMÍNIO 3: Design High-Performing Architectures (24%)

### Questão 37
Um cluster de banco com 3 instâncias usa MTU 9001 nas subnets e faz replicação síncrona entre 2 AZs; desde que a segunda AZ entrou no desenho, o tráfego de replicação falha e o time suspeita da configuração de MTU. Qual ação resolve sem abrir mão do ganho do quadro grande?

A) Subir a MTU do internet gateway para 9001 para que o quadro atravesse a fronteira de AZ
B) Remover as subnets das outras AZs e copiar o banco por snapshot diário, mantendo o MTU 9001
C) Configurar MTU 9001 também no roteador virtual e no peering que liga as duas AZs
D) Manter 9001 no tráfego interno da AZ e usar 1500 no caminho que cruza a fronteira

**Resposta: D**
**Explicação:** (D) acerta: quadro grande só circula entre recursos que se enxergam dentro da mesma AZ, porque o caminho até outra AZ passa por equipamento que opera com MTU 1500 e o quadro maior é descartado; a replicação entre AZs tem de rodar a 1500. (A) O MTU do internet gateway não se propaga para dentro da VPC. (B) snapshot não é replicação síncrona e derruba a disponibilidade do cluster. (C) peering e roteador virtual também trafegam a 1500.

---

### Questão 38
Um grupo editorial envia 4 TB por dia de arquivos para uma filial em Miami por uma VPN site-to-site sobre a internet; o uso de CPU das duas máquinas de borda chegou a 88% com a cifragem do tráfego e o p95 de upload é de 340 ms, variando conforme a rota que a internet escolhe. Qual mudança entrega a previsibilidade que a operação exige?

A) Contratar um Direct Connect de 1 Gbps com o túnel cifrado no gateway, mantendo o desenho da filial
B) Aumentar o MTU do túnel para 9001 e elevar o baseline das duas máquinas de borda
C) Subir uma segunda VPN em outro provider, mantendo o roteador atual como caminho primário
D) Migrar os arquivos para um bucket no S3 e substituir o tráfego da VPN por link temporário

**Resposta: A**
**Explicação:** (A) acerta: o Direct Connect entrega caminho privado e dedicado, com banda contratada e latência que não varia com o roteamento da internet, e a cifragem no gateway tira das bordas o custo do túnel. (B) MTU 9001 não sobrevive o enlace público e a CPU é consumida pela cifragem, não pelo quadro. (C) dois caminhos sobre a internet seguem sujeitos a variabilidade de rota. (D) mudar o destino dos arquivos não entrega previsibilidade de rede.

---

### Questão 39
Uma corporação tem 1.200 VPCs em 4 regiões, cada uma peered com até 125 outras, e já atingiu o limite de peerings do plano. Hoje o fluxo entre a VPC da aplicação e a VPC do dado atravessa 14 saltos de peering para passar por um appliance de firewall. Qual arquitetura reduz os saltos e a operação?

A) Manter os peerings e criar VPCs de trânsito, roteando o firewall por um par delas
B) Subir 1.200 NAT Gateways, um por VPC, e enviar o tráfego do firewall por eles
C) Anexar as 1.200 VPCs a um Transit Gateway por região e ligar o appliance de firewall
D) Reunir as 1.200 VPCs em um único CIDR /10 dentro de uma mesma conta da organização

**Resposta: C**
**Explicação:** (C) acerta: o Transit Gateway é um concentrador: cada VPC se liga com um único anexo e a tabela de rotas central manda o tráfego da aplicação para o firewall e para o dado, com poucos saltos e um ponto único de configuração. (A) VPCs de trânsito melhoram o caminho, mas o limite de peerings continua. (B) NAT Gateway serve a saída para a internet, não o roteamento entre VPCs. (D) CIDR sobreposto não é suportado e juntar contas não elimina limites.

---

### Questão 40
Uma holding tem a VPC de operações na conta A e a VPC de dados na conta B, peered entre si, e a VPC de arquivos numa terceira conta, também peered com a conta A. O teste mostra que o app da conta A não chega ao S3 da terceira conta. Qual leitura do modelo de peering está correta?

A) O roteamento entre as três contas funciona, e o que falta é uma tabela de rotas compartilhada
B) O peering é ponto a ponto e não é transitivo, então a conta A precisa de peering direto
C) O peering só funciona entre VPCs com o mesmo CIDR, e por isso a resolução do nome falha
D) O Route 53 com zona privada na VPC da conta A cria o caminho até a terceira conta

**Resposta: B**
**Explicação:** (B) acerta: o peering de VPC é ponto a ponto e não tem roteamento transitivo, então a conta B enxerga a conta A e a conta A enxerga a terceira, mas não existe caminho de B para a terceira sem um peering direto entre as duas. (A) tabela de rotas e por VPC, não existe tabela compartilhada. (C) peering funciona com CIDR diferentes; o que não é suportado e CIDR sobreposto. (D) zona privada resolve nome, não roteia pacote, então não cria o caminho.

---

### Questão 41
Uma empresa tem o domínio interno app.interno usado por 900 pessoas no escritório e por 60 microsserviços na VPC. O escritório consulta um servidor DNS local que devolve NXDOMAIN, enquanto os serviços na VPC consultam o Route 53 Resolver e recebem resposta. Qual arquitetura faz os dois lados resolverem o mesmo nome?

A) Zona privada no Route 53 associada à VPC e ao DNS on-premises por forwarding de entrada
B) Zona pública no Route 53 com registro A para o IP privado, consultada pelos dois lados
C) Registro cadastrado no servidor DNS local é replicado para o Route 53 por regra de Lifecycle
D) VPC endpoint de interface do serviço de Route 53, que assume a autoridade do domínio

**Resposta: A**
**Explicação:** (A) acerta: a zona privada do Route 53 é associada à VPC e o servidor DNS on-premises recebe a mesma zona pelo inbound forwarding, então escritório e microsserviços respondem com o mesmo registro, sem consulta pública. (B) zona pública com IP privado entrega o endereço interno a qualquer resolvedor. (C) O Route 53 não importa zona local e Lifecycle vale para o S3. (D) endpoint de interface entrega rota de endpoint, não autoridade de nome.

---

### Questão 42
A API de checkout faz 3 consultas de DNS por requisição, para o serviço de preços, o de frete e o endpoint interno, e o p95 subiu para 480 ms depois que o cache local de nomes foi desativado. O time não pode alterar código das outras equipes. Qual ação age na latência sem reescrever as três consultas?

A) Criar zona pública com registro de alias para cada nome interno e apontar a API para ela
B) Elevar o TTL da zona pública de 60 para 3.600 segundos, reduzindo as consultas ao autoritativo
C) Publicar os três serviços em um endpoint de interface que responde por DNS privado
D) Registrar os três nomes em zona privada da VPC, com resposta sem sair da rede interna

**Resposta: D**
**Explicação:** (D) acerta: cada consulta que sai da VPC para um resolvedor remoto paga a ida e a volta até o cache daquele resolvedor; servir os três nomes em zona privada resolve dentro da VPC, sem latência de rede e sem mexer no código. (A) alias aponta para recurso da AWS e não serve nome interno. (B) TTL alto não remove a latência da primeira resolução. (C) endpoint de interface do Resolver resolve para recurso da AWS, não para serviço interno.

---

### Questão 43
Um banco PostgreSQL de 8 TB roda com os dados e o log de transações em volumes separados e precisa sustentar 20.000 IOPS e 900 MB/s no total, sem depender de crédito de burst. O orçamento de armazenamento está congelado neste trimestre. Qual combinação de volumes atende?

A) Dois volumes gp3 de 4 TB com 20.000 IOPS e 900 MB/s cada, acima do teto da família
B) Dois volumes gp3 de 4 TB com 12.500 IOPS e 1.000 MB/s, no máximo aceito em cada volume
C) Dois volumes gp3 de 4 TB com 10.000 IOPS e 450 MB/s cada, dentro do teto por volume
D) Dois volumes io2 Block Express de 4 TB com 20.000 IOPS, com a latência garantida da família

**Resposta: C**
**Explicação:** (C) acerta: no gp3 as duas dimensões são ajustáveis e independentes até 12.500 IOPS e 1.000 MB/s por volume; o workload pede 10.000 IOPS e 450 MB/s em cada um dos dois volumes, acima da base de 3.000 e 125 MB/s, e sem consumir crédito. (A) 20.000 IOPS por volume excede o teto do gp3 e a criação falha. (B) 12.500 e 1.000 MB/s são válidos, mas cobram pelo dobro do necessário. (D) io2 entrega a garantia, porém custa várias vezes mais por GB.

---

### Questão 44
Um serviço de assinatura mobile grava 55.000 operações por segundo em um banco InnoDB de 2 TB, e o p99 de gravação passou de 12 ms depois que o time trocou o volume para gp3 com 12.500 IOPS. A aplicação faz transação única em 6 tabelas e não pode ser dividida. Qual volume devolve a latência que o contrato exige?

A) gp3 com 55.000 IOPS em um único volume de 2 TB, mantendo o mesmo tipo de volume
B) io2 Block Express com 64.000 IOPS, com 99,999% de durabilidade por volume
C) st1 com 55.000 MB/s de throughput, mantendo os mesmos 2 TB de capacidade
D) gp2 com 55.000 IOPS, contando com os créditos de burst da família para cobrir o pico

**Resposta: B**
**Explicação:** (B) acerta: o gp3 para em 12.500 IOPS por volume, e como a transação única impede dividir a carga entre volumes, o caminho de família com IOPS garantidas é o io2 Block Express, que entrega 64.000 IOPS com durabilidade de 99,999%. (A) 55.000 IOPS excede o teto do gp3 e o volume nem seria criado. (C) st1 é um HDD para sequencial e não promete IOPS nem latência de escrita. (D) gp2 tem 3.000 IOPS de base e créditos que drenam, que é a origem do caso.

---

### Questão 45
Uma API de perfil faz 22.000 leituras por segundo no DynamoDB, das quais 91% repetem os 5 itens mais vistos, e o time não quer operar um cluster de cache. Dois endpoints toleram até 60 segundos de dado velho; os demais exigem leitura consistente. Qual arranjo entrega o tráfego repetido?

A) Um cluster DAX com TTL de 60 segundos, atendendo os dois endpoints com leitura eventual
B) Uma réplica de leitura do DynamoDB em outra região, sozinha, para as consultas de perfil
C) Provisionar o dobro da capacidade de leitura da tabela, elevando o mínimo do auto scaling
D) Gravar os 5 itens mais vistos como objeto no S3 e servi-los por uma distribuição no edge

**Resposta: A**
**Explicação:** (A) acerta: o DAX e cache gerenciado para DynamoDB, com TTL nativo e sem cluster para o time manter, e 91% de repetição com 60 s de tolerância é o caso em que o cache tira leitura da tabela sem exigir consistência forte. (B) réplica de leitura atende multirregional, não a repetição dentro da mesma região. (C) capacidade maior resolve throttling, mas não elimina leitura. (D) objeto no S3 não responde a consulta por chave do perfil.

---

### Questão 46
Um pipeline de telemetria consome 4.000 eventos por segundo e 8 MB por segundo, com dois consumidores no mesmo grupo, e a conta está no modo provisionado. Na campanha de tráfego o volume dobra e o pipeline atrasa. Quantos shards resolvem os dois limites ao mesmo tempo?

A) 2 shards, porque cada shard entrega 2.000 eventos por segundo ao consumidor
B) 4 shards, atendendo o limite de eventos e deixando o de megabytes para depois
C) 16 shards, cobrindo o dobro do necessário para absorver a campanha inteira
D) 8 shards, porque cada shard entrega 1.000 eventos por segundo e 1 MB por segundo

**Resposta: D**
**Explicação:** (D) acerta: cada shard entrega 1.000 registros por segundo e 1 MB por segundo, então o dimensionamento segue o maior dos dois números, e 8 MB por segundo exige 8 shards; os 4.000 eventos por segundo cabem nesses mesmos 8 shards. (A) 2 shards entregam 2.000 eventos, metade do necessário. (B) 4 shards entregam 4 MB por segundo e o atraso continua. (C) 16 shards dobram a despesa do stream sem ganho, e a campanha é previsível.

---

### Questão 47
O portal de reservas guarda sessão e carrinho em 38 GB de chave-valor com 1,1 milhão de chaves, e o cache roda em um único no com 96% da memória ocupada e taxa de acerto de 41%. A empresa pediu 500 mil GET por segundo, não pode alterar a camada de dados e não aceita manutenção em horário comercial. Qual arranjo escala o cache?

A) Migrar para Memcached com cluster mode desabilitado e aumentar a memória do mesmo no
B) Subir um nó de 160 GB e manter a partição por cliente dentro da aplicação
C) Ativar cluster mode no Redis, distribuindo as chaves em 6 shards com promoção automática
D) Reduzir o dado guardado para 12 GB, expulsando as chaves mais antigas para disco

**Resposta: C**
**Explicação:** (C) acerta: o cluster mode do Redis reparte o conjunto de chaves em 6 shards, cada um em uma AZ, o que multiplica memória e taxa de acerto, e a promoção automática tira o nó do caminho na manutenção, sem mudar o protocolo da aplicação. (A) cluster mode desabilitado e um só nó, e não resolve os 38 GB. (B) Um nó maior resolve a memória e mantém ponto único de falha. (D) expulsar chaves derruba o acerto e altera a semântica da sessão.

---

### Questão 48
Uma esteira de pedidos exige ordem estrita e hoje envia 2.500 mensagens por segundo para uma fila FIFO, uma mensagem por chamada, o que gera throttle na SendMessage. O contrato do consumidor não pode mudar. Qual ajuste sustenta o volume sem perder a ordem?

A) Criar 10 filas FIFO em paralelo, uma a cada 250 pedidos, e juntar o resultado no consumidor
B) Ativar o modo de alto throughput e enviar as mensagens em lotes de 10 por chamada
C) Trocar a fila FIFO por uma standard, que não tem limite de taxa no envio
D) Manter uma mensagem por chamada e elevar a retenção da fila para 14 dias

**Resposta: B**
**Explicação:** (B) acerta: a FIFO tem teto de 300 mensagens por segundo por chamada e 300 lotes por segundo; 2.500 mensagens em lotes de 10 viram 250 lotes por segundo, dentro do limite, e o ContentBasedDeduplication evita reenvio quando o produtor repete a chamada. (A) 10 filas criam 10 ordens independentes e quebram a ordem global. (C) A standard não garante ordem nem entrega exatamente uma vez. (D) retenção maior não altera nenhum limite de taxa.

---

### Questão 49
A vitrine de uma loja busca 2,4 GB de produtos a cada 30 segundos por uma camada de cache com TTL único de 5 minutos; depois da campanha, os clientes reclamam de preço antigo por tempo demais, enquanto o nome do produto pode ficar 1 hora no cache. Qual ajuste entrega a exigência sem perder o tráfego repetido?

A) TTL curto nos campos de preço, com invalidação por evento, e TTL longo no catálogo
B) TTL único de 30 segundos em toda a resposta, para preço e nome refletirem o novo estado
C) Remover a camada de cache e ler direto da base, evitando qualquer janela de dado velho
D) TTL longo de 1 hora com invalidação global do cache a cada publicação de preço

**Resposta: A**
**Explicação:** (A) acerta: o que exige frescor e o preço, então TTL curto com invalidação dirigida na mudança encurta a janela, enquanto o restante do documento continua 1 hora em cache e mantém o tráfego repetido fora da base. (B) 30 segundos em tudo derruba a taxa de acerto e multiplica as leituras da base sem necessidade. (C) sem cache os 2,4 GB a cada 30 segundos vão para a base e a latência piora. (D) Uma hora é o prazo que o cliente reclamou.

---

### Questão 50
Depois do split de um monólito, a rota /api responde no serviço A, /checkout no serviço B e /img continua no monólito antigo, e a sessão do checkout ainda vive na memória do processo. O time não pode alterar código nem criar mais de um balanceador. Qual arquitetura atende aos três caminhos?

A) NLB com três grupos de alvos em portas diferentes, uma por serviço, mantendo a sessão em memória
B) ALB com regra de path, listener em 443 e cookie de afinidade com a duração da sessão
C) Três ALBs, um domínio para cada serviço, começando pelo checkout por ser o caminho crítico
D) ALB com regra de path e a sessão do checkout migrada para um Redis compartilhado

**Resposta: B**
**Explicação:** (B) acerta: o ALB é camada 7 e roteia por path, então /api, /checkout e /img chegam a grupos de alvos diferentes, e o cookie de afinidade mantém o pedido no mesmo alvo enquanto a sessão continua em memória, sem mexer no código e sem criar outro balanceador. (A) O NLB é camada 4 e não lê path, então os três caminhos cairiam no mesmo alvo. (C) O enunciado proíbe mais de um balanceador. (D) funciona, mas mexe na aplicação e soma o custo do Redis.

---

### Questão 51
A aplicação precisa aplicar limite por IP de origem e gravar no log o endereço real do cliente; hoje o tráfego passa por um ALB e o log mostra o endereço do próprio ALB. A empresa não pode alterar a aplicação e não usa WAF na borda. Qual arranjo entrega o IP do cliente até o processo?

A) NLB com alvos registrados por IP, um registro por instância, esperando preservar a origem
B) ALB com filtro de cabeçalho, descartando o X-Forwarded-For antes de chegar na aplicação
C) NLB com grupo de alvos do tipo instância, que repassa o endereço de origem do cliente
D) CloudFront como único balanceador, com o ALB virando origem privada da distribuição

**Resposta: C**
**Explicação:** (C) acerta: quando o alvo do grupo é a própria instância, o NLB repassa o pacote com o endereço de origem intacto, e o processo vê o IP real do cliente sem mudança de código. (A) alvos do tipo IP não preservam a origem, porque o pacote é reencaminhado para outro endereço. (B) O ALB insere o X-Forwarded-For e nenhuma opção dele entrega o IP real. (D) O CloudFront também insere cabeçalhos e o ALB segue escondendo o cliente.

---

### Questão 52
Uma emissora transmite um evento ao vivo para 80.000 espectadores simultâneos, com 4,5 Mbps por espectador, e o codificador fica no escritório central, cuja saída é de 1 Gbps. O ensaio de carga mostrou 300 conexões simultâneas como limite do servidor. Qual opção escala a entrega sem mexer no codificador?

A) Gravar o evento em HLS no S3 e usar Transfer Acceleration na distribuição do evento
B) Servir a transmissão por uma distribuição CloudFront apontada para o codificador de origem
C) Aumentar a saída do escritório para 10 Gbps e manter um NLB na frente do codificador
D) Migrar a gravação para o S3 e deixar o CloudFront ler o bucket durante a transmissão

**Resposta: B**
**Explicação:** (B) acerta: o CloudFront abre e mantém as conexões nos pontos de presença e o codificador passa a receber uma única conexão de origem, o que resolve o limite de 300 conexões sem alterar o encoder nem o link. (A) Transfer Acceleration afeta o envio ao bucket, não a entrega. (C) 80.000 espectadores a 4,5 Mbps somam 360 Gbps, muito acima de 10 Gbps, e o limite de conexões continua. (D) O S3 guarda o material, mas não serve tráfego ao vivo.

---

## DOMÍNIO 4: Design Cost-Optimized Architectures (20%)

### Questão 53
Uma API de eventos consome 1,4 bilhão de invocações por mês, com 140 ms de duração em 1.024 MB, e roda hoje em x86. O time mediu 12% menos tempo em arm64, que tem preço 20% menor por GB-segundo, mas há uma dependência nativa compilada só para x86 e a janela de release é de 6 semanas. Qual decisão entrega o ganho com o menor risco?

A) Migrar as funções para arm64 agora, compilando a dependência nativa com toolchain de cross compile
B) Manter x86 e baixar a memória de 1.024 MB para 512 MB, cortando o GB-segundo pela metade
C) Publicar a função como imagem de contêiner, com build arm64 e retorno imediato para x86
D) Migrar para arm64 e, até a dependência nativa existir, apontar o alias para a versão em x86

**Resposta: C**
**Explicação:** (C) acerta: arm64 entrega 20% de desconto por GB-segundo e 12% menos duração na medição, e publicar como imagem de contêiner deixa a versão x86 pronta para rollback, o que respeita a janela de 6 semanas sem travar a release no build nativo. (A) O .só compilado para x86 não roda em arm64 e a função falha em runtime. (B) menos memória significa menos CPU alocada e a duração pode explodir. (D) Um alias só aponta para uma arquitetura.

---

### Questão 54
Uma API pública responde 900 chamadas por segundo das 8h às 20h, com 60% do volume concentrado em duas horas de pico, e o requisito é p99 abaixo de 300 ms; o cold start medido é de 1,2 s. A empresa observa que 62% das horas do mês ficam fora da janela útil. Qual arquitetura entrega o p99 e segura o custo?

A) Concorrência provisionada no patamar de pico, ativada por escalonamento programado e desligada à noite
B) Lambda sem provisionamento, com memória alta e timeout de 15 segundos em toda chamada
C) Instância EC2 ligada o tempo todo atrás do API Gateway, com a função só no cold start
D) Concorrência provisionada no máximo do dia inteiro, pagando as 22 horas fora do pico

**Resposta: A**
**Explicação:** (A) acerta: a concorrência provisionada é a forma de remover o cold start, e ela é cobrada enquanto a instância fica pronta; dimensionar no patamar de pico e ativar por horário evita pagar as 22 horas ociosas sem perder o p99 de 300 ms. (B) memória e timeout não mudam o cold start de 1,2 s. (C) instância não remove o cold start da função. (D) manter o máximo 24 horas custa cerca de 3 vezes o necessário.

---

### Questão 55
Uma REST API de catálogo responde 1,8 milhão de chamadas por dia, das quais 71% são GET de dados que mudam a cada 15 minutos, e a resposta média é de 18 KB. O time quer cortar as chamadas que chegam a origem sem mudar a contratação da API. Qual configuração entrega o menor custo de API Gateway?

A) Cache de stage com TTL de 60 segundos, dimensionado pelo tamanho médio das respostas
B) Cache de stage com TTL de 900 segundos e invalidação por chave, no tamanho que comporta a resposta
C) CloudFront na frente da API, aproveitando o cache de borda dos objetos que a API devolve
D) Lambda na frente da API, filtrando no código as requisições repetidas antes do gateway

**Resposta: B**
**Explicação:** (B) acerta: o cache do API Gateway cobra por hora, por GB e pelas requisições atendidas no cache, e 71% de GET com dado que muda a cada 15 minutos pedem TTL de 900 segundos; dimensionar o cache pela resposta evita falta de espaço. (A) TTL de 60 segundos deixa de atender 3 de cada 4 GETs na janela válida. (C) O CloudFront cacheia por URL e não conhece o prazo de negócio. (D) invocar o Lambda antes do gateway adiciona chamada e cold start.

---

### Questão 56
Uma API interna de 3 milhões de chamadas por mês precisa de autorização IAM por método, transformação de requisição e de resposta, e um plano de uso com cota de 5.000 chamadas por dia para o time de parceiros. A diferença de preço entre os dois tipos de API fica abaixo de USD 40 no mês. Qual tipo atende aos três requisitos?

A) HTTP API, porque a autorização do IAM é nativa e por isso dispensa plano de uso
B) HTTP API com autorização JWT, já que todo recurso da REST API é suportado pela HTTP API
C) REST API sem plano de uso, com throttling no gateway para segurar a cota do parceiro
D) REST API, porque IAM por método, transformação e planos de uso só existem nesse tipo

**Resposta: D**
**Explicação:** (D) acerta: a REST API é a única que combina autorização IAM por método, transformação de payload e planos de uso com cota por parceiro, e com 3 milhões de chamadas a diferença de USD 40 não decide a escolha. (A) A HTTP API aceita IAM, mas não tem transformação nem plano de uso. (B) recurso da REST API não é suportado automaticamente pela HTTP API. (C) throttling corta a cota sem visibilidade por parceiro e a transformação continua faltando.

---

### Questão 57
Um provedor de vídeo entrega 250 TB por mês de arquivos a clientes na Europa, na Ásia e na América do Sul, hoje servidos direto pelo endpoint do S3, e a fatura de saída passou de USD 18.000. O conteúdo muda pouco e o p95 de primeiro byte está em 620 ms. Qual ação age no custo e na latência ao mesmo tempo?

A) Habilitar o S3 Transfer Acceleration no bucket, que reduz a tarifa de saída do S3
B) Elevar o TTL da zona pública de 60 para 3.600 segundos, reduzindo saída e latência
C) Servir por uma distribuição CloudFront com price class que cobre as três regiões
D) Copiar os arquivos para Europa e Ásia com CRR, deixando o cliente acessar na região local

**Resposta: C**
**Explicação:** (C) acerta: a AWS precifica a saída do CloudFront em faixas menores que a do S3 em volume alto, e o edge absorve o tráfego repetido tirando o S3 do caminho do cliente, derrubando o p95 de primeiro byte. (A) Transfer Acceleration afeta o envio ao bucket, não a entrega. (B) TTL alto no Route 53 não muda a origem nem a tarifa de saída. (D) CRR multiplica o armazenamento e cobra transferência entre regiões, e o cliente segue pagando saída.

---

### Questão 58
Um cluster Aurora MySQL de leitura institucional opera com 4 ACU médios e chega a 32 ACU por 90 segundos a cada hora, atendendo 18.000 queries por minuto no pico. A empresa paga hoje USD 2.100 por mês de capacidade provisionada e não tem orçamento para comprar instância. Qual opção cobre o pico sem instance fixa?

A) Aurora Serverless v2, com mínimo de 0,5 ACU e máximo de 48 ACU e escala por demanda
B) Instância db.r6g.2xlarge provisionada, com parâmetro de capacidade máxima de 48 ACU
C) Aurora Serverless v1, que escala ACU por segundo e cobre o pico sem dimensionar instância
D) Réplica de leitura com escala automática, mantendo a writer nos 4 ACU do dia inteiro

**Resposta: A**
**Explicação:** (A) acerta: o Serverless v2 escala ACU em incrementos rápidos a partir do mínimo definido, então cobra pouco na média das 4 ACU e sobe para os 32 ACU do pico, sem comprar instância pelo tamanho máximo. (B) capacidade máxima em instância provisionada exige pagar o tamanho de pico o mês inteiro. (C) O Serverless v1 tem granularidade de 5 segundos e foi superado pelo v2, que sobe em segundos. (D) réplica de leitura não resolve pico de CPU na writer.

---

### Questão 59
Um ERP industrial tem 1 writer Aurora MySQL e os relatórios de BI consomem 70% das queries, podendo tolerar 4 minutos de atraso. A fatura de I/O chegou a USD 3.400 e o time quer separar a carga sem dobrar a conta de forma descontrolada. Qual arranjo responde ao requisito é ao custo?

A) Aumentar a capacidade provisionada da writer para o dobro dos ACU que ela usa hoje
B) Migrar o cluster para Aurora I/O-Optimized, que troca a cobrança por IOs por GB
C) Rodar os relatórios na própria writer com leitura consistente e cache de 1 hora no BI
D) Uma réplica de leitura em outra região, com instância e storage cobrados a parte

**Resposta: D**
**Explicação:** (D) acerta: a réplica de leitura e uma instância completa, com o próprio storage e os próprios IOs, então esse custo existe e precisa entrar no cálculo; em troca ela entrega o atraso tolerado de 4 minutos e libera a writer para o ERP. (A) capacidade maior na writer encarece o mês inteiro e não separa a carga. (B) I/O-Optimized troca a unidade de cobrança, mas não dispensa a réplica. (C) relatório na writer consome o ERP e o cache viola o prazo.

---

### Questão 60
Um sistema de pedidos roda 30 tarefas idênticas 24x7, cada uma com 4 vCPU, 30 GB de memória e um volume EBS de 500 GB que precisa preservar os arquivos do cliente. O sistema operacional e Windows Server e o time não quer administrar patch de SO nos nos. Qual backend do ECS atende?

A) Fargate, que entrega o SO gerenciado e cobra por vCPU e por GB enquanto a task roda
B) ECS sobre EC2 com Windows, AMI atualizada por imagem e volume EBS anexado por tarefa
C) Lambda, empacotando cada tarefa como imagem de contêiner com concorrência reservada
D) Fargate com EFS montado nas 30 tarefas, no lugar do volume EBS que cada uma precisa

**Resposta: B**
**Explicação:** (B) acerta: o requisito que decide e o volume EBS de 500 GB por tarefa, e o Fargate não anexa EBS; o caminho que entrega esse volume e o ECS sobre EC2, com AMI de Windows atualizada por imagem, de modo que o patch de SO não vira tarefa do time. (A) e (D) atendem ao SO gerenciado, mas não tem como anexar o volume exigido. (C) Lambda tem timeout máximo e não oferece volume.

---

### Questão 61
Um ERP legado roda em 40 instâncias Windows Server m5.2xlarge, com 8 vCPU cada, e a empresa tem licenças de SQL Server Standard compradas por núcleo, com 10 anos de validade. A fatura cresce junto com o número de vCPU e o time suspeita de pagar duas vezes a mesma licença. Qual ação reduz o custo sem perder o direito de uso?

A) Migrar as 40 instâncias para Linux, que não tem taxa de licença de sistema operacional
B) Reduzir de 8 para 4 vCPU por instância, cortando a taxa de licença pela metade
C) Aplicar Bring Your Own License com License Manager e reetiquetar as instâncias
D) Comprar licenças AWS novas por vCPU, sem trazer as licenças que a empresa já tem

**Resposta: C**
**Explicação:** (C) acerta: as AMIs da AWS com Windows e SQL Server já incluem licença cobrada por vCPU, e o BYOL com License Manager reaproveita as licenças de 10 anos que a empresa já possui, reduzindo a fatura sem dar cobertura falsa. (A) O ERP não roda no Linux e o SQL Server continua licenciado. (B) 4 vCPU derrubam a capacidade do banco e a licença por núcleo continua. (D) comprar licença nova é o caminho mais caro e duplica o investimento.

---

### Questão 62
Depois que o app duplicou o número de usuários, o cache Redis de sessão ficou com 3 GB de 4 GB e 62% de evictions por minuto, e a camada de aplicação teve de subir de 12 para 46 instâncias EC2 para recompor as sessões perdidas. O orçamento de EC2 dobrou sem nenhum recurso novo no cache. Qual ação mexe na causa do custo?

A) Dimensionar a memória do cache e revisar o TTL das sessões, reduzindo instâncias da aplicação
B) Subir mais 34 instâncias EC2, mantendo o cache como está para absorver a demanda
C) Trocar o cache por um nó único maior, sem mexer no TTL das chaves de sessão
D) Reduzir o TTL das sessões para 60 segundos, o que libera memória sem tocar no cache

**Resposta: A**
**Explicação:** (A) acerta: as 46 instâncias existem para recompor o que 3 GB de cache não guardam, então o custo nasce do cache subdimensionado; dimensionar a memória e revisar o TTL devolve as instâncias ociosas e derruba o número de EC2. (B) mais EC2 custa mais pelo mesmo sintoma. (C) nó único maior é ponto único de falha e não resolve o giro de chaves. (D) TTL menor aumenta as leituras na base e não libera memória de forma previsível.

---

### Questão 63
O time de dados roda 20 consultas diárias no Athena sobre a mesma tabela de 40 TB em Parquet no S3, sem filtro de colunas, e a fatura de varredura passou de USD 4.200 no mês. Cada consulta leva 4 minutos e apenas 6 pessoas usam o resultado. Qual ação reduz o custo sem trocar de ferramenta?

A) Converter a tabela para CSV, o que faz o Athena varrer menos colunas por consulta
B) Gravar o resultado de cada consulta no S3 e consultá-lo depois, em vez de varrer a tabela
C) Aumentar a concorrência configurada no Athena, que derruba o preço por TB varrido
D) Migrar a tabela para Redshift, com o processamento entregue pelo cluster, fora do escopo da equipe

**Resposta: B**
**Explicação:** (B) acerta: o Athena cobra por TB varrido a cada consulta, e 20 consultas sobre a tabela inteira pagam 20 varreduras; gravar o resultado no S3 e consultá-lo depois troca varredura por leitura de objeto, o que derruba a despesa sem sair do Athena. (A) em CSV cada linha traz todas as colunas, piorando a varredura. (C) concorrência muda o tempo de espera, não o preço por TB. (D) trocar de engine e decisão de plataforma, não a menor ação aqui.

---

### Questão 64
Um pipeline de analytics grava 96.000 objetos de 250 KB por dia em Parquet, consulta cada arquivo 4 vezes e a empresa concorda que os dados podem ficar em uma única AZ. Hoje a fatura do S3 mostra USD 1.900 quase só de requisições. Qual classe entrega o menor custo nesse caso?

A) S3 Standard-IA, que reduz o preço por GB e mantém a cobrança por requisição
B) S3 Glacier Flexible Retrieval aos 30 dias, para tirar o tráfego do preço quente
C) S3 One Zone-Standard, que tem tarifa de requisição menor que a da classe regional
D) S3 Express One Zone, que dispensa a tarifa por requisição acima de 128 KB por objeto

**Resposta: D**
**Explicação:** (D) acerta: o S3 Express One Zone é o único que não cobra por requisição em objetos de 128 KB ou mais, e 250 KB passa do mínimo; o preço é por TB-hora, o que derruba a fatura que era quase toda de request. (A) Standard-IA continua cobrando por requisição e tem 30 dias mínimos. (B) Glacier cobra taxa de restore e não serve a consulta frequente do pipeline. (C) One Zone-Standard e da região, e a tarifa de requisição continua.

---

### Questão 65
Um pipeline de auditoria ingeriu 2 TB por dia no ano passado e hoje usa 40 shards provisioned, com 30% de ocupação média, pagando USD 1.900 por mês de stream. Os picos são imprevisíveis e o orçamento de rede caiu 40%. Qual arranjo troca o modelo de preço da ingestão?

A) Manter os 40 shards provisioned e usar auto scaling de shard count nos picos da campanha
B) Reduzir para 8 shards, aceitando perder parte do volume nos dias de pico do ano
C) Migrar a ingestão para o Kinesis Data Firehose, que escala sem contagem de shards
D) Gravar os eventos direto no S3 com prefixo por hora e ler com Athena depois

**Resposta: C**
**Explicação:** (C) acerta: o Firehose não tem contagem de shards para dimensionar, escala sozinho com o volume ingerido e cobra por GB recebido, o que troca uma despesa fixa de 1.900 por mês por um valor ligado ao que realmente entra. (A) shards provisioned cobrados o mês inteiro não caem sozinhos com o auto scaling. (B) 8 shards estouram o limite e a perda de evento quebra a auditoria. (D) S3 com Athena cria custo de varredura por consulta e não é streaming.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**
