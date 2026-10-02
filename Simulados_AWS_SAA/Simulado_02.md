# AWS Certified Solutions Architect - Simulado 02 (SAA-C03)
## Total: 65 Questoes | Tempo Recomendado: 130 minutos

---

## DOMINIO 1: Design Secure Architectures (30%)

### Questao 01
Um ALB em subnets publicas recebe 8.000 conexoes por segundo da internet e encaminha para 6 targets em subnets privadas na porta 8080. A NACL dessas subnets tem entrada liberada para 10.10.0.0/16 na 8080 e nenhuma regra de saida. Os targets respondem 200 OK nos testes internos, mas o access log do ALB so registra timeout. Qual alteracao devolve o trafego?

A) Habilitar rastreamento de conexao no security group dos targets para a porta 8080 do ALB
B) Adicionar na NACL uma regra de entrada liberando 1024-65535 da subrede do ALB para as subnets privadas
C) Adicionar na NACL uma regra de saida liberando 1024-65535 com destino na subrede do ALB
D) Reduzir de 60 para 5 segundos o tempo de keep-alive do listener do ALB

**Resposta: C**
**Explicacao:** (C) autoriza a saida: o security group e stateful e libera o retorno sozinho, mas a NACL e stateless, entao cada resposta do target sai com porta efemera na faixa 1024-65535. Sem isso o SYN-ACK e descartado e o ALB registra timeout. (A) rastreio de conexao serve ao Path MTU e nao altera a NACL. (B) abre a camada errada, a entrada do trafego de resposta no ALB ja esta liberada. (D) encurtar o keep-alive cria mais conexoes e nenhuma regra.

---

### Questao 02
Uma aplicacao em subnets privadas de uma VPC de 3 AZs grava 4 TB por dia em um bucket S3 e hoje sai por tres NAT Gateways, que custam USD 980 por mes. A empresa proibe trafego de saida para a internet fora de uma lista de dominios e exige que o trafego para o S3 nao passe por NAT. Qual desenho entrega o requisito com menor custo?

A) Criar um VPC endpoint do tipo gateway para S3 e apontar a tabela de rotas das subnets privadas para ele
B) Criar um VPC endpoint do tipo interface para S3, com private DNS habilitado, e remover as rotas de saida do NAT
C) Manter os tres NAT Gateways e substituir a rota 0.0.0.0/0 por um prefix list do bucket em cada tabela de rotas
D) Manter o acesso pela internet e reduzir o trafego com uma policy de ciclo de vida que apaga objetos com 7 dias

**Resposta: A**
**Explicacao:** (A) resolve pelo custo: o endpoint do tipo gateway nao cobra por hora nem por GB, usa prefix list e e escolhido pela tabela de rotas, entao o trafego do S3 nao passa por NAT nem sai para a internet. (B) interface endpoint cobra por hora e por AZ, e o S3 tem o tipo gateway para ser gratuito. (C) prefix list so vale para o tipo gateway, e a rota do NAT mantem o trafego exposto. (D) mexe no armazenamento, nao no caminho; o NAT segue cobrando.

---

### Questao 03
A organizacao tem a VPC de producao, a de homologacao, a de dados e a de TI, com 18 subnets cada, e quer que homologacao e TI alcancem dados sem passar por producao. O desenho atual e peering em estrela com producao no centro, e a producao nao pode ser removida. Qual alternativa atende ao requisito sem rotear homologacao por producao?

A) Manter o peering atual, espelhar as rotas de producao nas outras VPCs e permitir o transito pela tabela de producao
B) Conectar cada par de VPCs com peering direto e propagar as rotas manualmente nas quatro tabelas de rotas
C) Isolar producao em uma VPC sem peering e abrir rota direta de homologacao e TI para dados por VPN de site
D) Conectar as quatro VPCs ao mesmo Transit Gateway e associar todas a uma unica tabela de rotas

**Resposta: D**
**Explicacao:** (D) entrega o requisito: o Transit Gateway roteia entre os attachments conectados de forma direta, entao homologacao fala com dados sem passar por producao. (A) e o desenho recusado, que cria dependencia de producao. (B) propagar rotas nao cria conectividade que o peering ponto a ponto nao tem, e exigiria um par novo de conexoes. (C) VPN de site acrescenta latencia e nao existe entre VPCs sem equipamento do cliente.

---

### Questao 04
A empresa usa intranet.grupo.com em tres ambientes: homologacao em 10.40.0.0/16, producao em 10.10.0.0/16 e o site publico, que resolve para a distribuicao de CDN. As aplicacoes dentro da VPC devem alcancar os enderecos internos, e o escritorio, que so tem acesso publico, deve continuar alcancando o site. Qual configuracao atende aos dois lados?

A) Um hosted zone publico com registros A para os tres ambientes e um alias apontando para a VPC
B) Um hosted zone privado associado as subnets de producao e homologacao, com um registro publico separado para a CDN
C) Um hosted zone publico com alias A para o balanceador interno e um hosted zone privado com o mesmo nome
D) Um alias A do tipo weighted no hosted zone publico, com 50% para o balanceador interno e 50% para a CDN

**Resposta: B**
**Explicacao:** (B) cria a visao split-horizon: quem consulta de dentro da VPC recebe o IP interno, enquanto o zone publico mantem o registro para a CDN e o escritorio continua alcancando o site. (A) sem zona privada nao existe visao interna, e resolver o nome publico para endereco privado derruba o escritorio. (C) os dois zone devolvem o mesmo destino interno, entao o acesso publico para. (D) peso 50/50 sorteia o destino a cada consulta.

---

### Questao 05
A NACL da subnet de DMZ 10.60.0.0/24 tem as regras: 100 nega 0.0.0.0/0 na porta 3306, 110 permite 10.10.0.0/16 na 3306, 120 permite 0.0.0.0/0 na 443 e 130 nega 0.0.0.0/0. O web da DMZ precisa falar com o MySQL apenas vindo de 10.10.0.0/16, e hoje recebe timeout, enquanto o HTTPS funciona de qualquer origem. Qual mudanca corrige sem mexer no HTTPS?

A) Mover a regra 110 para antes da regra 100 e empurrar o nega geral para a ultima posicao
B) Trocar a regra 100 por um nega apenas para as faixas publicas e manter a regra 130 valida
C) Criar uma regra 105 que nega 10.0.0.0/8 na 3306 e outra 115 que nega 0.0.0.0/0 na 3306
D) Criar uma regra 90 que nega a porta 3306 e delegar a liberacao por origem ao security group da subnet

**Resposta: A**
**Explicacao:** (A) e a unica reordenacao que funciona: a NACL avalia em ordem crescente de numero e para na primeira regra que casa, mesmo quando nega, por isso a 100 barra 10.10.0.0/16 antes da 110 ser lida. (B) resolve o timeout, mas abre a 3306 para outras faixas internas. (C) a 105 nega 10.0.0.0/8, que inclui 10.10.0.0/16, e vem antes da 110. (D) a NACL e avaliada antes do security group, entao o allow do SG nao vence um nega da NACL.

---

### Questao 06
Um cluster EKS em 3 AZs le segredos no Secrets Manager e hoje usa tres NAT Gateways, com custo de USD 1.400 por mes. O codigo usa os nomes de endpoint padrao de cada regiao, e o DNS da empresa responde 192.168.0.2 a partir das subnets. Qual configuracao tira o NAT do caminho sem alterar o codigo?

A) Criar um endpoint do tipo interface para Secrets Manager com private DNS desabilitado e resolver o nome completo do endpoint
B) Criar um endpoint do tipo gateway para Secrets Manager e apontar a tabela de rotas das subnets para ele
C) Criar um endpoint do tipo interface com private DNS habilitado e fazer o resolver da empresa encaminhar para o AmazonProvidedDNS
D) Manter os tres NAT Gateways e substituir a rota de saida por uma unica rota 0.0.0.0/0 apontando para um deles

**Resposta: C**
**Explicacao:** (C) mantem o codigo intacto e tira o NAT do caminho: com private DNS o AmazonProvidedDNS responde pelos nomes de endpoint padrao, o trafego sai pelo IP do prefix do endpoint e o resolver da empresa encaminha para ele. (A) sem private DNS o cluster teria de resolver o nome com o prefixo. (B) endpoint do tipo gateway so existe para S3 e DynamoDB. (D) o NAT continua cobrando por GB e a saida pela internet continua aberta.

---

### Questao 07
Um ALB na frente do portal de cadastro responde 6.000 requisicoes por segundo em horario comercial, e 4 IPs distintos responderam por 38% do trafego chamando GET /api/cotacao em laco, o que consome a CPU do time de aplicacao. A empresa quer barrar so o abusive, manter a evidencia para auditoria e nao pode alterar o codigo. Qual controle resolve?

A) Um security group no ALB com regra que bloqueia origens que passam de 5.000 requisicoes em 1 minuto
B) Uma web ACL com regra rate-based de 1.000 requisicoes em 5 minutos por IP, associada ao ALB e com logging ativo
C) Uma assinatura do AWS Shield Advanced para acionar a mitigacao de camada 7 no balanceador
D) Uma regra de geobloqueio no WAF liberando so os pais onde ficam 90% dos usuarios registrados

**Resposta: B**
**Explicacao:** (B) resolve os dois pedidos: a regra rate-based conta por chave, que pode ser o IP, numa janela de 5 minutos, devolve 403 para quem estoura o limite e o logging guarda a requisicao para auditoria. (A) security group nao conta requisicoes, ele filtra origem e porta. (C) o Shield Advanced mitiga volumetria e nao oferece esse limite por IP nem o registro. (D) geobloqueio derruba usuario leal em viagem e nao mira o loop do endpoint de cotacao.

---

### Questao 08
Na VPC de TI o bastioniao aceita 22 somente do IP de jump box 10.70.0.5, e a subnet de servidores tem um security group que so aceita trafego do bastioniao na 22. O time quer manter a origem real como criterio e reduzir o numero de objetos gerenciados. Qual desenho aplica menor privilegio?

A) Um security group por servidor, com entrada 10.70.0.5/32 na 22, e um segundo grupo so para a saida irrestrita
B) Um unico security group com entrada 22 de 0.0.0.0/0, apoiado em uma NACL que restringe a origem do jump box
C) Um security group de origem referenciado na entrada do grupo dos servidores na 22, sem liberar a faixa 10.70.0.0/16
D) Uma NACL por servidor com a faixa do jump box na 22 e nenhuma regra de entrada de security group

**Resposta: C**
**Explicacao:** (C) e o desenho de menor privilegio com menos objetos: a referencia entre security groups mantem a origem no objeto do jump box, entao trocar o IP do bastioniao e uma edicao de regra. (A) multiplica objetos e repete a mesma regra em cada servidor. (B) 22 liberado para 0.0.0.0/0 expoe o servidor, e a NACL nao corrige excesso. (D) NACL e stateless e sem regra de retorno em 1024-65535 a sessao morre.

---

### Questao 09
Depois de um acesso indevido, a equipe precisa provar que uma conexao foi barrada antes de chegar a subnet, com origem, destino, porta e acao. Hoje so existe CloudTrail, que registra chamada de API e nada de pacote. Qual desenho gera a evidencia exigida?

A) Habilitar VPC Flow Logs na subnet, publicando no bucket S3 com retencao de 90 dias e filtro no campo REJECT
B) Habilitar CloudTrail com validacao de evento de log de dados e uploading dos arquivos para o bucket da conta
C) Habilitar o Reachability Analyzer na rota 0.0.0.0/0 e o Config no recurso de subnet da DMZ
D) Habilitar Flow Logs na interface do tipo gateway do endpoint e apontar o destino para o grupo de logs

**Resposta: A**
**Explicacao:** (A) e a unica fonte com metadados de pacote: o campo REJECT isola o trafego barrado na subnet, com origem, destino, porta e acao, e os 90 dias no S3 dao janela para a investigacao. (B) CloudTrail so registra chamada de API, nao pacote. (C) Reachability Analyzer avalia rota e configuracao, sem historico de trafego negado. (D) o log do endpoint ve trafego de interface, e nao o movimento entre a DMZ e a origem.

---

### Questao 10
Uma loja quer colocar uma distribuicao na frente do ALB que roda em sa-east-1, com HTTPS, WAF e bloqueio de acesso direto a origem. O certificado de *.loja.com.br foi emitido no ACM de sa-east-1. Qual condicao e necessaria para o desenho funcionar?

A) A distribuicao aceita o certificado atual, e a web ACL vale tanto na distribuicao quanto no ALB
B) A distribuicao aceita o certificado atual, e a web ACL precisa ser criada na regiao do ALB para valer
C) A distribuicao exige certificado emitido no ACM us-east-1, e a web ACL e criada e associada nela
D) A distribuicao aceita certificado de qualquer regiao, e a web ACL precisa estar em us-east-1 para proteger a origem

**Resposta: C**
**Explicacao:** (C) e a condicao necessaria: a distribuicao usa certificado do ACM na regiao us-east-1 para dominio proprio, e a web ACL e um recurso global associado a ela, enquanto a origem so aceita trafego com OAC. (A) a web ACL global e a regional nao tem o mesmo efeito, a regional so ve o trafego direto no ALB. (B) certificado de sa-east-1 nao e aceito pela distribuicao. (D) trocar as responsabilidades de regiao nao resolve nenhum dos dois itens.

---

### Questao 11
A empresa e dual-stack: as subnets tem 10.80.0.0/24 e 2001:db8:cafe:80::/64, e o time descobre que uma regra de security group escrita como 0.0.0.0/0 nao liberou o trafego IPv6 da DMZ. Qual leitura correta do comportamento dos filtros?

A) O security group trata 0.0.0.0/0 como qualquer origem, e por isso o IPv6 continuou barrado ate o roteador
B) A NACL unifica as duas versoes de IP na mesma regra, e o security group exige prefixo /0 explicito por versao
C) A NACL mantem as versoes separadas e e stateless, e o security group cobre as duas versoes com uma unica regra
D) O security group mantem as versoes separadas, e a NACL tambem, ainda que a NACL seja stateless

**Resposta: D**
**Explicacao:** (D) e a leitura correta: no security group 0.0.0.0/0 cobre so IPv4 e ::/0 cobre so IPv6, mesmo sendo stateful, e a NACL, que e stateless, mantem listas separadas de regras por versao, com retorno em 1024-65535. (A) 0.0.0.0/0 nao significa qualquer origem, apenas IPv4, e roteador nao muda isso. (B) a NACL nao unifica versoes e o SG nao exige prefixo unico. (C) inverte o papel, e quem separa versoes e a NACL.

---

### Questao 12
Uma transportadora oferece uma API de consulta de prazo que roda em conta de terceiro e nao aceita trafego publico. O cliente precisa consumir o servico de 4 subnets privadas, sem expor a propria aplicacao na internet e sem mexer no codigo que hoje usa o nome publico. Qual desenho atende as duas condicoes?

A) A transportadora publica o servico como endpoint service e o cliente cria um interface endpoint para o ARN desse servico
B) O cliente cria um NAT Gateway com rota 0.0.0.0/0 e um security group liberando 443 de 0.0.0.0/0 para a internet
C) A transportadora divulga o IP elastico do backend e o cliente o cadastra como record A em zona publica
D) A transportadora anexa a VPC dela a um Transit Gateway compartilhado e o cliente adiciona rota para o CIDR do servico

**Resposta: A**
**Explicacao:** (A) e o desenho do PrivateLink que atende as duas condicoes: o consumidor cria o endpoint dentro da propria VPC, com resolucao pelo nome, e o trafego do backend de terceiro nunca entra na internet. (B) o NAT com 443 liberado expoe a aplicacao do cliente. (C) IP elastico publico exige caminho pela internet e nao isola o consumidor. (D) Transit Gateway serve VPCs da mesma organizacao, nao backend de terceiro.

---

### Questao 13
O portal de uma operadora de saude sofreu, em dois meses, um pico de 3,5 Tbps que derrubou o site por 40 minutos, e hoje ele responde por um ALB publico sem CDN. Qual combinacao responde a esse incidente sem ampliar a superficie exposta da origem?

A) CloudFront na frente do ALB com o plano Standard, que ja cobre ataques de volumetria no plano gratuito
B) Auto Scaling do ALB com target tracking de CPU, para atender a demanda assim que ela chegar na origem
C) Shield Advanced sozinho, com o ALB permanecendo publico e sem CDN, para nao alterar a resolucao de nome
D) CloudFront com o plano Advanced, mais WAF e Health Checks, e o ALB original mantido em subnets privadas

**Resposta: D**
**Explicacao:** (D) e a combinacao que responde: a edge da CloudFront absorve o pico volumetrico antes de chegar a origem, o plano Advanced do Shield soma deteccao e resposta a incidente, e Health Checks tiram do ar a origem que falha. (A) o plano Standard nao traz deteccao de ataque nem painel de eventos. (B) Auto Scaling adiciona origem, e nao evita que ela seja inundada. (C) sem CDN o trafego ainda chega ao ALB publico antes de ser mitigado.

---

### Questao 14
Uma subrede 2600:db8:cafe:100::/64 foi criada apenas com IPv6, em uma VPC sem nenhuma subnet IPv4, e os servidores precisam chamar APIs publicas de terceiros e atualizar pacotes. A empresa proibe rota de entrada vinda da internet nas subnets. Qual configuracao libera a saida sem abrir caminho de entrada?

A) Anexar um internet gateway a VPC e criar a rota ::/0 para ele, mantendo a tabela sem nenhuma rota IPv4
B) Anexar um egress-only internet gateway a VPC e criar a rota ::/0 apontando para ele nas subnets IPv6
C) Anexar um internet gateway e um egress-only internet gateway, com ::/0 para o primeiro e 0.0.0.0/0 para o segundo
D) Criar uma subnet IPv4 publica com NAT Gateway e rotear o trafego IPv6 por traducao de endereco

**Resposta: B**
**Explicacao:** (B) da saida IPv6 sem abrir entrada: o egress-only internet gateway so deixa a resposta voltar na sessao iniciada de fora para dentro, e conexoes iniciadas de dentro sao bloqueadas. (A) o internet gateway torna a subnet publica tambem para entrada. (C) os dois em conjunto anulam a protecao, ja que o IGW aceita trafego de dentro. (D) o NAT Gateway traduz IPv4 e nao converte IPv6 em IPv4.

---

### Questao 15
A organizacao quer inspecionar todo o trafego leste-oeste entre 6 VPCs, incluindo portas nao padrao, com politica versionada e auditavel pelo time de seguranca, sem comprar appliance dedicado. Qual servico atende a esse desenho?

A) NACLs nas subnets, com uma regra por porta usada pelas 6 VPCs e nega padrao no fim da lista
B) Security groups encadeados, com referencia cruzada entre os grupos das 6 VPCs e revisao trimestral
C) AWS Network Firewall, com firewall policy versionada e endpoint em cada AZ, com as subnets roteadas para ele
D) AWS WAF, com uma web ACL associada a um ALB central colocado antes das subnets das 6 VPCs

**Resposta: C**
**Explicacao:** (C) e o servico feito para esse desenho: o Network Firewall e stateful, faz inspecao de pacote, permite filtro por dominio TLS e tem endpoint em cada AZ, com uma politica unica versionada e auditavel. (A) NACL e stateless e nao inspeciona conteudo nem mantem estado. (B) security group so rastreia conexao permitidas e nao gera log de pacote. (D) WAF protege HTTP e HTTPS em ALB, API Gateway e CloudFront, e nao ve trafego entre workloads.

---

### Questao 16
A matriz tem 4 contas, 9 VPCs de produto e uma conta de servicos compartilhados. As 9 VPCs precisam falar com 3 servicos centrais, e nenhuma VPC deve enxergar as VPCs das outras contas de produto. Qual desenho entrega o isolamento e o compartilhamento?

A) Um Transit Gateway em cada conta de produto, com peering entre os quatro e uma tabela de rotas unica em todos
B) VPC peering em estrela a partir da conta de servicos, com as 9 VPCs de produto asociadas ao mesmo conjunto de rotas
C) Um Transit Gateway unico na conta de servicos, com uma tabela so para os servicos e uma tabela por conta de produto
D) Um Transit Gateway na conta de servicos compartilhado por RAM, com uma tabela de rotas por conta de produto e uma de servicos

**Resposta: D**
**Explicacao:** (D) entrega isolamento e compartilhamento: o RAM permite que a conta dona do Transit Gateway o compartilhe, e as tabelas separadas impedem que uma conta de produto alcance a outra, pois a tabela define quem ve qual attachment. (A) tabela unica torna todo VPC visivel para todo VPC. (B) peering em estrela com as 9 VPCs no mesmo conjunto de rotas expoe os produtos entre si. (C) sem RAM o compartilhamento entre contas nao se estabelece por essa via.

---

### Questao 17
Uma API de pedidos atende 3.000 requisicoes por segundo de 4 aplicativos moveis e de um portal web, e o time quer barrar chamadas de uma ASN especifica e limitar a 500 requisicoes por minuto por chave de API, sem mexer no codigo. A API e regional, em us-east-1. Qual controle cobre os dois requisitos?

A) Uma web ACL regional em us-east-1 com regra por asn-not-organization, regra rate-based por chave de API e cache no stage
B) Uma distribuicao CloudFront na frente do endpoint invoke, com web ACL global, uma regra por ASN e outra rate-based
C) Uma web ACL regional com regra de expressao regular no corpo da requisicao e limite de 5.000 requisicoes por minuto
D) Um throttle de 5.000 requisicoes por segundo no stage, com Retry-After configurado e geobloqueio no WAF global

**Resposta: A**
**Explicacao:** (A) cobre os dois requisitos: a web ACL regional se associa ao stage, e as regras de asn-not-organization e rate-based por chave sao aplicadas antes da chamada ao backend, e o cache corta repeticoes. (B) web ACL global so existe em CloudFront e nao cobre uma API regional. (C) o limite e por conta e nao por chave, e 5.000 por minuto corta trafego legitimo de 3.000 TPS. (D) throttle no stage responde 429 ao cliente e nao bloqueia o abusive.

---

### Questao 18
A seguranca descobriu que 60 das 900 AMI em uso na conta foram construidas ha 3 anos e nunca foram atualizadas, e a politica exige descobrir vulnerabilidades sem interromper a aplicacao e com evidencia continua. Qual desenho atende os dois pontos?

A) Executar um pipeline semanal de AMI Builder que recria todas as imagens a partir da imagem base mais recente
B) Instalar um agente de varredura de terceiros nas 6.000 instancias e agendar uma varredura completa todo mes
C) Usar o Config com a regra de comparacao com golden image e notificar quando a instancia divergir do modelo
D) Ativar o Inspector v2 com scanning de imagem nas AMI registradas e scanning de pacote nas instancias, com findings no Security Hub

**Resposta: D**
**Explicacao:** (D) atende os dois pontos: o Inspector v2 varre continuamente CVEs nas imagens registradas, inclusive AMI compartilhadas, e nos pacotes da instancia, sem agendar janela, e o Security Hub agrega a evidencia. (A) recriar imagens custa pipeline e nao encontra CVE no que ja roda. (B) exige instalar agente em 6.000 maquinas e nao cobre a imagem antes de subir. (C) o Config compara configuracao com um modelo, e nao mede vulnerabilidade de pacote.

---

### Questao 19
A organizacao tem 260 contas e um CIS Benchmark que proibe leitura de trafego fora de duas contas de seguranca, mantendo o restante sem gaste de consulta. O time quer deteccao de uso indevido de credenciais e acesso a recursos de risco em toda a organizacao, com um unico painel. Qual desenho atende?

A) Ativar o GuardDuty em cada uma das 260 contas e consolidar os achados em planilhas geradas por script mensal
B) Ativar o GuardDuty como admin delegado na conta de seguranca, cobrindo a organizacao e enviando findings ao Security Hub
C) Ativar o GuardDuty apenas na conta de producao e copiar as IAM policies das demais contas para o painel
D) Ativar o GuardDuty com free trial de 30 dias nas contas membro e renovar a assinatura manualmente a cada mes

**Resposta: B**
**Explicacao:** (B) e o desenho com um unico painel: com o GuardDuty como admin delegado em uma conta da organizacao, uma assinatura cobre as contas membro e os achados vao para o Security Hub da conta de seguranca. (A) 260 assinaturas e planilhas manuais nao dao painel unico nem tempo real. (C) copiar IAM policy nao produz deteccao de uso indevido de credencial. (D) free trial nao cobre a organizacao e exige acao manual a cada mes.

---

## DOMINIO 2: Design Resilient Architectures (26%)

### Questao 20
O processador de pagamentos recebe 45.000 eventos por dia de 4 sistemas legados, com picos de 1.200 eventos por segundo, e precisa respeitar a ordem de captura de um mesmo pedido e nunca processar um evento duas vezes. A fila atual e standard e ja perdeu a ordem em 3 auditorias. Qual opcao entrega os dois requisitos?

A) Manter a fila standard, aumentar o visibility timeout para 12 horas e ordenar no consumidor pelo numero do pedido
B) Trocar para a fila FIFO, enviar MessageDeduplicationId no evento e agrupar por ID de pedido com batch de 10 mensagens
C) Manter a fila standard e gravar o numero do evento na chave de particao do DynamoDB para recuperar a ordem na consulta
D) Publicar em um topico SNS FIFO e consumir de uma fila standard, usando MessageGroupId igual ao ID do pedido

**Resposta: B**
**Explicacao:** (B) entrega os dois: FIFO garante ordem dentro do grupo de mensagens e entrega exatamente uma vez na janela de 5 minutos, e com batch de 10 vai de 300 para 3.000 TPS, cobrindo o pico de 1.200. (A) visibilidade de 12 horas trava a fila e nao restaura ordem. (C) a standard nao garante ordem e o dado no DynamoDB informa sem reordenar. (D) SNS FIFO nao entrega ordem quando o assinante le de uma fila standard.

---

### Questao 21
O consumidor de uma fila SQS standard processa mensagens de um ERP que rejeita 3% dos registros por erro de schema. Depois de 4 tentativas a mensagem cai na DLQ, e o time descobre o problema 48 horas depois, quando o cliente pergunta por um pedido sumido. Qual desenho corta essa janela?

A) Configurar a DLQ com redrive que permite 2 envios automaticos e alertar quando a profundidade da DLQ for maior que zero
B) Elevar o maxReceiveCount para 50 e manter a mensagem na fila principal ate o time corrigir o schema do ERP
C) Criar um consumidor Lambda que le a fila principal e, ao falhar, republica a mensagem na mesma fila com atraso de 15 minutos
D) Gravar cada tentativa em um bucket S3 com versionamento e reconciliar as mensagens da fila em um script diario

**Resposta: A**
**Explicacao:** (A) corta a janela de 48 horas: o redrive devolve a mensagem da DLQ para a fila original apos N envios, e o alerta por profundidade maior que zero muda a descoberta de dias para minutos. (B) com maxReceiveCount alto a mensagem fica presa e so aparece como atraso, sem isolar a falha. (C) republicar na mesma fila reinicia o contador e cria laco, e nao existe DLQ. (D) reconciliacao manual depende de gente e o S3 nao devolve a mensagem.

---

### Questao 22
Um consumidor em EC2 leva 4 minutos para processar cada mensagem, e a fila tem visibility timeout de 30 segundos. Em picos a aplicacao de cobranca gravou 3 vezes o mesmo registro, porque a mensagem reapareceu enquanto ainda era processada. Qual alteracao resolve sem abrir mao para processamento duplicado?

A) Trocar a fila para FIFO, que entrega exatamente uma vez e torna o visibility timeout irrelevante
B) Configurar ReceiveMessageWaitTimeSeconds em 20 e manter o visibility timeout em 30 segundos
C) Reduzir o visibility timeout para 5 segundos, para a mensagem voltar a fila antes de ser processada
D) Estender o visibility timeout para 12 minutos ou usar ChangeMessageVisibility durante o processamento

**Resposta: D**
**Explicacao:** (D) resolve sem abrir mao: enquanto invisivel a mensagem nao aparece para outro consumidor, e 30 segundos de visibilidade para 4 minutos de trabalho fazem a expiracao devolver a mensagem e a cobranca repetir. (A) FIFO so garante exatamente uma vez na janela de 5 minutos e tem teto de Throughput. (B) o tempo de espera so muda quanto tempo o consumidor fica parado. (C) 5 segundos piora, devolvendo a mensagem ainda mais vezes.

---

### Questao 23
Uma Lambda consome a fila SQS com batch de 10 mensagens e valida 10.000 registros por segundo contra um servico que rejeita duplicados. Em um lote, 2 mensagens falham por ConflictException e as outras 8 foram gravadas com sucesso. Como evitar que as 8 voltem a ser processadas?

A) Configurar a fila como FIFO e usar MessageGroupId igual ao identificador do lote, para as mensagens voltarem agrupadas
B) Habilitar ReportBatchItemFailures no evento da fila e devolver apenas os IDs das 2 mensagens que falharam
C) Ler o lote inteiro novamente e gravar os 10 registros com a mesma chave de idempotencia, ignorando o resultado anterior
D) Mover a validacao para uma funcao separada e aumentar o batch de 10 para 20 mensagens por invocacao

**Resposta: B**
**Explicacao:** (B) e o mecanismo do relatorio parcial: a fila apaga da tela apenas as mensagens listadas como falha, entao as 8 bem-sucedidas sao confirmadas e so as 2 rejeitadas voltam ao inicio da fila. (A) FIFO agruparia em ordem, mas nao isola falhas dentro do lote. (C) reler tudo reexecuta as 8 e so seria inofensivo com idempotencia real no destino. (D) batch maior alonga a execucao e amplia o bloco reprocessado.

---

### Questao 24
Um coletor de telemetria de 14.000 sensores gera ate 18.000 mensagens por segundo no pico, e os payloads ficaram em 30 KB depois de um upgrade de firmware. A empresa aceita perder no maximo 1% das leituras e nao exige ordem. Qual desenho da fila absorve o pico?

A) Uma unica fila SQS FIFO, que tem capacidade maior que a standard e entrega exatamente uma vez
B) Uma unica fila SQS standard, com visibility timeout de 60 segundos e leitura sem batching
C) Varias filas SQS standard em paralelo, com roteamento por sensor e evento de fonte configurado com batch de 10
D) Uma unica fila SQS FIFO, com ContentBasedDeduplication e batch de 10 mensagens por invocacao do consumidor

**Resposta: C**
**Explicacao:** (C) e o desenho que absorve o pico: a standard nao tem o teto de 300 TPS da FIFO, com batch de 10 as 18.000 mensagens viram 1.800 invocacoes por segundo, e varias filas em paralelo aumentam a taxa de leitura. (A) e (D) esbarram no limite de 300 TPS por fila FIFO, que chega a 3.000 com batching e ainda fica abaixo do pico. (B) sem batch e sem paralelismo, cada mensagem vira uma invocacao e o custo de requests dispara.

---

### Questao 25
Um mercado precisa publicar 2.400 eventos por minuto de alteracao de preco e exige que o consumidor A e o consumidor B vejam os eventos na mesma ordem, com deduplicacao de 5 minutos, para recalcular o mesmo indice. Qual combinacao e a correta?

A) Um topico SNS FIFO com ContentBasedDeduplication e assinaturas de filas SQS FIFO
B) Um topico SNS standard com MessageGroupId em cada mensagem e assinaturas de filas SQS standard
C) Um topico SNS FIFO com assinaturas de filas SQS standard e ordenacao reconstructada no consumidor
D) Um topico SNS standard com filtro por atributo e uma unica fila FIFO assinada pelo topic

**Resposta: A**
**Explicacao:** (A) e a unica combinacao coerente: SNS FIFO so entrega ordem quando os assinantes tambem sao FIFO, e o ContentBasedDeduplication descarta conteudo identico na janela de 5 minutos, dando o mesmo indice aos dois. (B) MessageGroupId e ignorado no topico standard e nao ha promessa de ordem. (C) a fila standard perde a ordem que o topico poderia entregar. (D) filtro escolhe assinante, mas topico standard nao ordena nem deduplica.

---

### Questao 26
O sistema de pedidos emite 8.000 eventos por hora e cada evento dispara 6 acoes independentes: cobrar, emitir nota, atualizar estoque, notificar o cliente, publicar no analytics e recalcular o risco. Um desses consumidores pode ficar 3 dias fora do ar. Qual desenho e o mais resiliente nesse caso?

A) Um topico SNS com filtro por atributo, uma assinatura SQS por acao e a acao de estoque executada dentro do processo
B) Um barramento EventBridge com uma regra por acao, destino SQS para cada uma e uma regra de catch-all no fim
C) Um topico SNS com seis assinaturas SQS e um consumidor que executa as seis acoes em sequencia na mesma funcao
D) Um barramento EventBridge com seis regras, uma fila SQS por acao, DLQ e redrive em cada consumidor

**Resposta: D**
**Explicacao:** (D) e o mais resiliente: fila e DLQ por acao deixam o atraso de um consumidor contido na fila dele, e o redrive devolve as mensagens depois sem travar as outras cinco acoes. (A) executar uma acao dentro do processo recria o ponto unico de falha. (B) a regra de catch-all concentra tudo em uma unica fila e volta a serializar. (C) rodar as seis em sequencia faz a falha da terceira bloquear as demais.

---

### Questao 27
A integracao do ERP com o data lake passa por uma regra do EventBridge que grava 600 eventos por minuto no S3. Depois de uma falha de schema no consumidor, o time precisa reprocessar 2 dias de eventos sem duplicar efeitos no destino. Qual recurso entrega isso?

A) Um dead-letter de Lambda no consumo, com alerta de erro de desserializacao e reprocessamento manual da noite anterior
B) Um archive do EventBridge com retencao de 14 dias e um replay desses eventos para a mesma regra
C) Um bucket S3 com versionamento e um job que reprocessa todo o prefixo alterado a cada falha de schema
D) Uma fila SQS entre a regra e o consumidor, com visibility timeout de 1 hora e redrive apos 3 tentativas

**Resposta: B**
**Explicacao:** (B) e o recurso que recupera o historico: o archive guarda os eventos com a retencao configurada e o replay os entrega de novo a mesma regra, mantendo o roteamento e a deduplicacao por chave no consumidor. (A) DLQ e por mensagem e nao devolve o conjunto de 2 dias de forma ordenada. (C) reprocessar o prefixo reentrega eventos ja aplicados e depende de script proprio. (D) a fila resolve falha futura, nao recupera o que ja foi consumido.

---

### Questao 28
Um fluxo Standard do Step Functions chama uma API de terceiros que devolve ThrottlingException em 9% das chamadas. O time quer que o estado aguente 3 tentativas com espera crescente, sem que a transicao de estado falhe. Qual campo resolve?

A) Retry no estado com ErrorEquals para ThrottlingException, IntervalSeconds 2, MaxAttempts 3 e BackoffRate 2
B) TimeoutSeconds 30 no estado e um Catch no proprio passo apontando para o estado de erro do fluxo
C) Um loop while com 3 iteracoes e um Choice dentro dele verificando o codigo de retorno da chamada
D) Um Step Function do tipo Express com Retry no Catch, MaxAttempts 10 e BackoffRate igual a 1

**Resposta: A**
**Explicacao:** (A) e o campo que faz o passo se recuperar sozinho: o Retry define quantas vezes a chamada e reexecutada e o BackoffRate dobra o intervalo a cada tentativa, e so depois de esgotar o Catch entra. (B) TimeoutSeconds limita a duracao do passo, mas nao repete a chamada. (C) o Choice avanca para o proximo passo em vez de repetir, e cada iteracao gasta transicao. (D) dez tentativas com intervalo constante piora o throttling da API de terceiros.

---

### Questao 29
O provisionamento cria 6 recursos: 4 sao lancados em paralelo e, se 2 falharem, o time quer devolver os 4 ja criados e registrar o erro para reprocessamento manual. Qual construcao do Step Functions atende a esse fluxo?

A) Executar os 4 em sequencia, com um Choice depois de cada um para decidir o proximo passo e a proxima regiao
B) Executar os 4 em paralelo dentro de um unico Task, com Retry de 3 tentativas e alerta do CloudWatch
C) Executar os 4 em paralelo, usar Wait com Path sobre o resultado e um Catch que chama a compensacao e o estado de falha
D) Executar os 4 em paralelo e confiar no retry do proprio servico de provisionamento, sem compensar nem interceptar erro

**Resposta: C**
**Explicacao:** (C) implementa o rollback: o Parallel devolve o resultado de cada branch, o Wait com ResultPath le esse array, e o Catch no escopo do Parallel dispara a compensacao quando qualquer branch falha, sem repetir os que deram certo. (A) sequencial aumenta o tempo total e o Choice nao desfaz o que ja foi criado. (B) um unico Task nao expoe qual branch falhou nem compensa. (D) o retry do fornecedor cobre falha transitoria e nao devolve recurso criado.

---

### Questao 30
A funcao de enriquecimento consulta um sistema legado que aceita 250 requisicoes por segundo. A fila SQS recebe rajadas de 20.000 mensagens, e a Lambda esta sem limite de concorrencia, o que gera 4.000 throttles por minuto. Qual ajuste protege o legado e ainda esvazia a fila?

A) Aumentar a memoria da funcao para 1.792 MB, para que cada execucao processe mais mensagens por lote
B) Elevar o timeout para 900 segundos e confiar na concorrencia padrao da conta para o picco
C) Habilitar batch de 10 mensagens no evento da fila e reduzir o tempo de execucao para 5 segundos
D) Reservar concorrencia de 250, com visibility timeout maior na fila e alarme de profundidade

**Resposta: D**
**Explicacao:** (D) impoe o teto e ainda esvazia a fila: a concorrencia reservada roda 250 execucoes em paralelo, o excedente espera na fila e o legado deixa de receber rajada, com o alarme mostrando o acumulo. (A) memoria maior nao cria paralelismo garantido. (B) timeout longo segura a slot por mais tempo e reduz ainda mais o throughput do legado. (C) batch de 10 corta invocacoes, mas nao limita a concorrencia nem o ritmo das chamadas.

---

### Questao 31
O portal interno chama um API Gateway com throttle de stage de 300 requisicoes por segundo e sofre com 80.000 requisicoes no pico. Os clientes recebem 429 e tentam de novo em laco, consumindo a cota ate chegar na integracao que consulta o DynamoDB. Qual desenho reduz o 429?

A) Elevar o throttle do stage para 1.000 requisicoes por segundo e habilitar cache no stage para as leituras repetidas
B) Manter o throttle em 300 e tornar o cliente resiliente, com espera exponencial e leitura do cabecalho Retry-After
C) Distribuir a carga entre 2 API Gateways e balancear por registro ponderado no Route 53
D) Mover a integracao para Lambda Function URLs e remover o API Gateway do caminho da aplicacao

**Resposta: B**
**Explicacao:** (B) e a correcao do lado do cliente: o 429 traz Retry-After, e quem respeita a espera exponencial com jitter para de consumir cota em laco, deixando o throttle de stage virar controle de custo e nao de disponibilidade. (A) 1.000 por segundo ainda fica longe das 80.000 requisicoes do pico. (C) dois stages tem throttle proprio e dobram a cota sem tratar a rajada. (D) Function URL nao tem throttle nativo nem cache de stage.

---

### Questao 32
O app de um banco envia 1,2 milhao de push por semana para 340.000 dispositivos, e 62% das entregas sao rejeitadas por token invalido. A empresa quer continuar notificando, limpar os tokens mortos e ter confirmacao de entrega. Qual desenho atende?

A) Publicar em topico SNS com entrega de mobile push e uma assinatura SQS para persistir a confirmacao, com limpeza dos tokens rejeitados
B) Publicar em topico SNS com mobile push e uma assinatura de e-mail, reenviando depois de 3 horas para o mesmo token
C) Chamar a API de push de cada sistema operacional a partir de uma unica funcao Lambda, com retry interno
D) Publicar os eventos no EventBridge com destino de push e uma regra de agendamento para reenvio

**Resposta: A**
**Explicacao:** (A) entrega as tres coisas: o SNS faz fan-out, cada assinante recebe a copia, e a assinatura SQS da um registro consultavel de cada entrega, o que permite remover os tokens com falha permanente. (B) reenviar para o mesmo token invalido nao limpa o cadastro nem da confirmacao. (C) fan-out manual nao escala para 340.000 dispositivos e concentra o risco. (D) EventBridge nao tem entrega de push nativa e depende de passar pelo topico.

---

### Questao 33
Um consumidor recebe webhooks de cobranca do gateway, que reenvia o mesmo evento ate 5 vezes, e cada tentativa hoje cria um registro duplicado no banco, o que gerou 900 cobrancas a mais em 2 meses. Qual desenho torna o consumidor seguro sem depender do provedor?

A) Gravar o evento em uma tabela antes do processamento e apagar o registro se a mesma chave chegar em menos de 1 hora
B) Gravar a chave do evento com restricao de unicidade antes do efeito e responder sucesso quando a chave ja existir
C) Descartar todo evento com data anterior a 15 minutos e aceitar sem registro o que chegar depois disso
D) Validar a assinatura do webhook com a chave publica do provedor e descartar o que nao passar na verificacao

**Resposta: B**
**Explicacao:** (B) e o desenho seguro: a restricao de unicidade e o ponto de deduplicacao, entao a segunda entrega do mesmo evento colide e vira no-op, e apenas a primeira produz efeito no banco. (A) gravar antes e apagar depois cria janela de corrida e apaga historico legitimo. (C) a janela de 15 minutos deixa passar as 5 tentativas e descarta entregas validas. (D) assinatura prova autenticidade do remetente, nao unicidade do evento.

---

### Questao 34
Uma funcao grava 900 arquivos por invocacao e roda com timeout de 60 segundos. Em um pico, 12% das invocacoes foram cortadas com Task timed out, sem alteracao de codigo, e os arquivos aparecem duplicados no destino. Qual leitura explica o que aconteceu?

A) O timeout da Lambda reprocessa a invocacao por conta propria, e a duplicata vem do versionamento do bucket de destino
B) A duplicata vem da resposta lenta do servico de destino, e a correcao e aumentar o tamanho do lote
C) O evento reaparece porque nao houve confirmacao da mensagem a tempo, e a funcao deve elevar o timeout ou reduzir o lote
D) A funcao so pode duplicar se o produtor enviar o mesmo evento duas vezes, o que nao foi observado no caso

**Resposta: C**
**Explicacao:** (C) explica o fenomeno: quando a funcao e cortada o evento volta a aparecer na origem, e a gravacao parcial da primeira tentativa somada a nova tentativa produz os dois conjuntos de arquivos. (A) o Lambda nao reprocessa sozinho e o versionamento guarda versoes, nao cria duplicata. (B) a resposta do destino nao cria o par, quem repete e a propria execucao. (D) um evento unico gera duas execucoes quando a primeira nao conclui.

---

### Questao 35
Um worker que gerencia o phasing de 900 contratos roda em uma instancia EC2 e ficou 6 horas fora por indisponibilidade, acumulando 2,4 milhoes de mensagens na fila. O negocio exige que as mensagens voltem sem perda quando o worker voltar. Qual desenho atende?

A) Colocar a fila em modo de entrega exactly-once com ContentBasedDeduplication e aumentar o batch do consumidor para 20
B) Migrar o worker para Fargate com politica de reinicio nao interrompida e manter a leitura direta da fila
C) Mover o processamento para uma Lambda com evento da fila, fila standard, DLQ e redrive de ate 5 envios
D) Reduzir o volume com janela de 15 minutos e acumular o excedente em uma tabela de staging antes da fila

**Resposta: C**
**Explicacao:** (C) e o desenho que sobrevive aos 6 dias de indisponibilidade: o consumidor serverless escala quando volta, a DLQ retem o que falha repetidamente e o redrive devolve sem intervencao manual, sem perder as 2,4 milhoes. (A) deduplicacao nao recupera as 6 horas de trabalho. (B) Fargate com reinicio mantem o acoplamento e a disponibilidade de instancia unica. (D) a staging reduz o pico da fila, mas exige o worker de volta para drenar o volume.

---

### Questao 36
Um pipeline recebe 20.000 arquivos por hora de cameras. Hoje cada upload dispara uma funcao que processa um arquivo e grava em disco temporario, e quando o S3 responde devagar a funcao estoura o timeout e o time perde arquivos. Qual desenho deixa o pipeline resiliente?

A) Ler a fila em uma Lambda com batch de 1 e timeout de 900 segundos, sem alteracao de codigo
B) Trocar a fila por uma tabela no DynamoDB e fazer polling a cada 5 segundos para pegar os arquivos
C) Manter o evento da fila com batch de 10 e timeout de 900, deixando o processamento de um arquivo por vez
D) Manter a Lambda consumindo a fila com ReportBatchItemFailures, gravar direto no S3 com upload multipart

**Resposta: D**
**Explicacao:** (D) fecha a perda de arquivo: com o relatorio de falha por item so os arquivos que falharam voltam a fila, e o upload multipart no S3 tolera resposta lenta sem estourar o timeout de 60 segundos. (A) timeout de 900 segura a slot por mais tempo e multiplica o reprocessamento. (B) o DynamoDB nao tem semantica de fila nem redrive nativo. (C) batch de 10 mantem o processamento um a um e reprocessa o lote inteiro a cada falha.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**

## DOMINIO 3: Design High-Performing Architectures (24%)

### Questao 37
Uma emissora guarda 900 TB de masters de video que a edicao consulta 3 vezes por ano, e o SLA de recuperacao permite esperar ate 1 hora, mas nao 12 horas. Hoje tudo esta em S3 Standard e a fatura de armazenamento e de USD 21.200 por mes. Qual classe de armazenamento atende ao SLA com o menor preco por GB?

A) S3 Glacier Deep Archive, com restore de 1 a 12 horas e o menor preco por GB do portfolio
B) S3 Glacier Flexible Retrieval, com restore em minutos e preco por GB abaixo do S3 Standard
C) S3 Glacier Instant Retrieval, com restore em milissegundos e preco por GB acima do Flexible
D) S3 Standard-Infrequent Access, com taxa por requisicao e duracao minima de 30 dias por objeto

**Resposta: B**
**Explicacao:** O SLA de 1 hora com 3 leituras por ano aponta para (B): Flexible e a classe mais barata que ainda devolve o objeto em minutos. (A) Deep Archive leva ate 12 horas e quebra o prazo acordado com a edicao. (C) Instant Retrieval tambem cumpre o SLA, mas custa mais por GB que Flexible e nao se paga nesse padrao de acesso. (D) Standard-IA e mais cara que Flexible e ainda cobra 30 dias minimos por objeto.

---

### Questao 38
Um cartorio guarda 90 TB de contratos juridicos lidos 2 vezes por mes por 30 usuarios, e a empresa proibe que um evento de perda de AZ apague o acervo. A conta paga hoje USD 2.120 por mes so com armazenamento em S3 Standard. Qual classe reduz a conta mantendo essa exigencia de disponibilidade?

A) S3 Standard-Infrequent Access, que reduz o preco por GB e continua replicado dentro da regiao
B) S3 One Zone-Infrequent Access, com copia manual por CRR para uma segunda regiao
C) S3 Glacier Instant Retrieval, que dispensa taxa de restore e custa menos que a classe padrao
D) S3 Standard em regiao unica, porque a classe de acesso infrequente tem taxa de requisicao

**Resposta: A**
**Explicacao:** (A) acerta: Standard-IA reduz o preco por GB para acesso esporadico e segue sendo armazenamento de regiao, com dados replicados dentro dela, o que atende a exigencia do acervo. (B) One Zone-IA perde tudo se a AZ cair, e a CRR leva apenas a versao atual. (C) Glacier Instant ainda cobra restore por GB e nao serve a 2 leituras por mes. (D) Standard e a classe mais cara do bucket.

---

### Questao 39
Um data lake de IoT cresce 1,8 PB por ano: os 90 primeiros dias servem a analise diaria, depois disso ninguem abre o dado, mas a norma do setor exige guardar 7 anos. O time quer automatizar a mudanca de classe sem estimar o padrao de acesso. Qual politica entrega isso?

A) Versionamento no bucket com expiracao das versoes nao atuais aos 90 dias
B) Regra de Lifecycle que so expira aos 7 anos, sem transicao entre classes
C) Regra de Lifecycle com transicao para Glacier Deep Archive aos 90 dias e expiracao aos 7 anos
D) Copia noturna para um bucket de arquivamento na mesma regiao, sem regra de expiracao

**Resposta: C**
**Explicacao:** (C) acerta porque a regra de Lifecycle age pela idade do objeto, sem previsao: aos 90 dias o dado vai para a classe mais barata e aos 7 anos sai do bucket, automatizando as duas etapas da norma. (A) versionamento protege contra sobrescrita, mas mantem os bytes em Standard e nao derruba o preco por GB. (B) sem transicao, quase 7 anos de arquivo seguem no preco da classe padrao. (D) copia dentro da regiao nao muda a classe e nao aplica a retencao.

---

### Questao 40
Um pipeline de ML sobrescreve 40 TB por dia de particoes e liga o versionamento ha 8 meses; o bucket chegou a 210 TB, dos quais so 26 TB sao versao atual. O requisito e recuperar qualquer dia dos ultimos 30 dias. Qual mudanca mantem a garantia e aproxima o armazenamento do volume real?

A) Mover as versoes antigas para outro bucket com S3 Batch Operations, sem mudar a retencao
B) Desligar o versionamento e gravar cada dia em um prefixo novo, aceitando perder a sobrescrita
C) Reduzir o bucket para 30 TB e reescrever as particoes comprimidas com gzip
D) Regra de Lifecycle que expira versoes nao atuais e delete markers 30 dias apos a criacao

**Resposta: D**
**Explicacao:** (D) acerta: apagar um objeto nao devolve espaco, cada sobrescrita deixa uma versao antiga ocupando bytes, e a expiracao de versoes nao atuais e de delete markers aos 30 dias devolve o bucket ao tamanho da versao atual sem furar a janela pedida. (A) mover para outro bucket mantem os 184 TB ocupados e ainda paga a copia. (B) sem versionamento, o erro de sobrescrita vira perda definitiva. (C) gzip nao apaga versao existente.

---

### Questao 41
Uma seguradora guarda o arquivo de apolices em Sao Paulo e precisa de copia recuperavel em 12 horas na regiao de Ohio, sem que um DELETE errado na origem apague a replica. A politica de residencia permite espelhar o acervo brasileiro nos EUA, mas proibe enviar contratos de clientes ingleses para o Brasil. Qual desenho atende aos dois requisitos?

A) CRR com delete marker replication desativado e replication time control de 15 minutos
B) SRR entre dois buckets da regiao de Sao Paulo, separados por prefixo de cliente
C) CRR nos dois sentidos entre Sao Paulo e Ohio, com delete replication ativado
D) Backup manual diario, copiando para Ohio apenas os objetos alterados no dia

**Resposta: A**
**Explicacao:** (A) acerta: a CRR replica a versao atual para a outra regiao em 15 minutos e, com o delete marker replication desativado, a replica ignora exclusoes da origem; Ohio recebe so o acervo brasileiro, o que respeita a residencia. (B) SRR fica na mesma regiao e nao serve de recuperacao de desastre. (C) em dois sentidos, Ohio replicaria de volta para o Brasil. (D) backup de 24 h nao entrega o RPO de 12 h.

---

### Questao 42
Um portal de noticias entrega 2,4 TB por mes de audio e imagem a partir de um bucket privado, com Block Public Access ativo, e o time nao pode expor os arquivos pela URL do S3. Qual configuracao leva esse trafego pelo CloudFront com o bucket fechado?

A) Tornar o bucket public-read e usar a URL https do proprio objeto como origem
B) Origin Access Control, com a distribuicao assinado as requisicoes do bucket privado
C) Origin Access Identity, apoiada em ACL publica no objeto e validada a cada GET
D) Route 53 com alias para o endpoint regional do bucket, sem distribuicao no caminho

**Resposta: B**
**Explicacao:** (B) acerta porque o OAC e o mecanismo atual para o CloudFront falar com bucket privado: a distribuicao assina a requisicao e o bucket continua fechado pelo Block Public Access. (A) abrir o bucket entrega a URL do S3 a qualquer um e quebra o controle de acesso. (C) a OAI e o recurso legado, apoiado em ACL, que vem desabilitado em contas novas. (D) o alias do Route 53 resolve o nome, mas nao entrega conteudo com controle de acesso do edge.

---

### Questao 43
Uma loja troca as fotos de 12.000 produtos sempre no mesmo caminho /img/produto.jpg, e o TTL padrao da distribuicao e de 24 horas. O marketing publica todo dia e espera a troca visivel em minutos, sem inflar a fatura. Qual opcao entrega os dois requisitos?

A) Invalidar /* a cada publicacao, aceitando a cobranca por caminho invalido
B) Reduzir o TTL padrao da distribuicao para 60 segundos no mesmo caminho
C) Versionar o nome do objeto e invalidar apenas o path pattern da versao nova
D) Desativar a distribuicao e responder pelo endpoint do bucket com TTL 0

**Resposta: C**
**Explicacao:** (C) acerta: com o nome versionado o edge busca uma chave nova, e a invalidacao por path pattern custa um unico caminho por publicacao em vez de varrer o catalogo inteiro, enquanto o TTL longo continua valendo. (A) invalidacao e cobrada por caminho e o catalogo completo pesa na fatura. (B) TTL de 60 s multiplica as requisicoes ao S3 sem necessidade. (D) sem CloudFront nao existe cache de borda.

---

### Questao 44
Um e-commerce monta a resposta HTML por usuario logado, com nome, carrinho e cupom no corpo da pagina. A distribuicao hoje serve a rota /checkout com TTL de 600 segundos e dois clientes relataram ver o carrinho de outra pessoa. Qual ajuste corrige o problema sem perder o ganho do cache?

A) Manter o TTL de 600 s na rota dinamica e separar o cache pelo cabecalho de cookie do usuario
B) Reduzir o TTL de /checkout para 30 segundos e manter max-age alto em /static
C) Acrescentar um hash do usuario na URL da pagina e manter o TTL de 600 segundos
D) Servir a resposta dinamica sem cache no edge e aplicar max-age longo apenas em /static

**Resposta: D**
**Explicacao:** (D) acerta: conteudo que muda por usuario nao pode ficar em cache de borda, entao /checkout passa a vir direto da origem, enquanto /static e imutavel e aproveita o max-age longo, o que preserva o ganho no trafego que domina. (A) o edge nao varia o cache por cookie, entao o carrinho alheio continua sendo servido. (B) 30 s ainda entrega a versao de outro usuario na janela. (C) hash na URL nao diferencia dois acessos do mesmo usuario.

---

### Questao 45
Um aplicativo de musica roda em uma unica distribuicao criada em us-east-1, e 74% das 2,6 milhoes de requisicoes vem do Brasil, com p95 de primeiro byte em 1,7 s e taxa de acerto de cache de 41%. Qual acao age na causa dessa latencia?

A) Aumentar o numero de origins e o keep-alive do ALB que fica atras da distribuicao
B) Implantar uma segunda distribuicao em Sao Paulo e rotear por geolocation no Route 53
C) Elevar o TTL padrao de 24 horas para 30 dias, para aumentar a taxa de acerto
D) Habilitar o S3 Transfer Acceleration no bucket de origem da distribuicao

**Resposta: B**
**Explicacao:** (B) acerta: um edge mais proximo do usuario encurta o caminho ate o cache, e o roteamento por geolocation do Route 53 escolhe a distribuicao certa para cada origem da requisicao, o que derruba o p95 sem depender de acertar mais cache. (A) otimiza a origem, chamada so nos cache miss. (C) TTL longo piora a propagacao e nao muda a latencia fisica. (D) Transfer Acceleration afeta envio ao S3, nao a entrega ao usuario final.

---

### Questao 46
Uma plataforma de relatorios vende arquivos privados que vivem em bucket com Block Public Access. O link de download precisa expirar em 10 minutos, valer para um unico objeto e ser emitido pelo backend a cada compra. Qual distribuicao atende a esse contrato?

A) Assinar cookies personalizados no CloudFront e repassar o link sem parametro na URL
B) Habilitar OAC no CloudFront e entregar ao cliente uma presigned URL emitida pelo S3
C) Gerar signed URL com politica personalizada no CloudFront, com expiracao de 10 minutos
D) Colocar o bucket como origem publica e assinar a chave do objeto com a data de fim

**Resposta: C**
**Explicacao:** (C) acerta: a signed URL carrega na propria URL a politica que restringe o acesso a um objeto e o vencimento, que e exatamente o contrato de um link por compra, sem afrouxar a politica do bucket. (A) cookie assinado e a via para varios arquivos restritos e depende de o cliente aceita-lo. (B) presigned URL e valida, mas a assinatura e do S3 e nao responde a mudanca de regra no edge. (D) origem publica contraria a exigencia do bucket fechado.

---

### Questao 47
Uma fabrica em Campinas envia 900 GB por noite de arquivos de video para um bucket em us-east-1 por um link contratado de 60 Mbps. Cada upload comecado as 2h so termina perto das 11h, e a montagem do dia seguinte atrasa por causa disso. Qual opcao encurta o envio sem reescrever a aplicacao?

A) Habilitar o S3 Transfer Acceleration no bucket e manter o codigo de PUT existente
B) Contratar link de 1 Gbps e manter o envio sequencial em um unico PUT
C) Gravar os arquivos em EBS com 4.000 MB/s de throughput na instancia de upload
D) Criar um bucket em Sao Paulo e configurar CRR para popular o bucket de origem

**Resposta: A**
**Explicacao:** (A) acerta: o Transfer Acceleration entrega o upload ao edge mais proximo e roteia pela rede interna da AWS, o que vence a rota publica de miles de kilometros sem mudanca no codigo do PUT. (B) depender de link novo nao resolve dentro do contrato de banda ja contratado. (C) EBS e volume Attached e nao recebe PUT remoto. (D) CRR cria uma segunda copia e cobra transferencia entre regioes.

---

### Questao 48
Um estudio de montagem tem 400 maquinas Linux acessando o mesmo acervo de 9 milhoes de arquivos pequenos por NFSv4.1, e o time nao pode instalar cliente novo em nenhuma delas. Qual servico atende sem mudar protocolo nem sistema operacional das maquinas?

A) EBS io2 com multi-attach, montado como sistema de arquivos nas 400 maquinas
B) FSx for Windows File Server, com unidade SMB mapeada por letra de drive
C) FSx for Lustre, com o cliente proprio de Lustre instalado nas 400 maquinas
D) EFS com NFSv4.1, montado nas 400 maquinas e dimensionado elasticamente

**Resposta: D**
**Explicacao:** (D) acerta: o EFS entrega sistema de arquivos POSIX distribuido por NFSv4.1, monta nas 400 maquinas sem instalar nada e cresce elasticamente para 9 milhoes de arquivos pequenos. (A) multi-attach entrega bloco, nao caminho de arquivo, e o volume fica preso a uma AZ. (B) SMB e Windows, o que contraria o SO do acervo. (C) Lustre exige cliente proprio e foi desenhado para HPC com capacidade provisionada.

---

### Questao 49
Um editor de video abre um projeto de 320 GB, salta para o meio do arquivo a cada 20 segundos, grava por 2 horas e precisa encontrar o projeto intacto depois de reiniciar a maquina. O time nao pode mudar o software. Qual armazenamento atende ao cenario?

A) S3 Standard com GET por faixa, regravando o objeto inteiro a cada salvamento
B) S3 Glacier Flexible Retrieval, que devolve o projeto completo em minutos
C) EBS gp3 Attached a instancia, na mesma familia, sem alteracao no software
D) Instance store NVMe da familia i3, com checkpoint do projeto a cada 20 segundos

**Resposta: C**
**Explicacao:** (C) acerta: o cenario e escrita aleatoria com sobrescrita parcial, que e o que o EBS entrega, e o conteudo sobrevive ao reinicio porque o volume permanece Attached a instancia. (A) objeto no S3 e imutavel, entao cada gravacao exigiria regravar 320 GB e o GET por faixa so le. (B) Glacier e classe de arquivo, com restore em minutos e taxa por GB recuperado. (D) instance store e efemero, e um checkpoint de 20 s nao cobre a perda do arquivo.

---

### Questao 50
Uma governanca de video envia arquivos de 1,4 TB pela internet, e a conexao da filial cai em media 3 vezes por upload, obrigando o time a recomecar do zero. O PUT unico e barrado pelo limite de 5 GB por operacao do S3. Qual mecanismo entrega o objeto completo e recuperavel?

A) Comprimir o arquivo com gzip antes do PUT unico, ate ficar abaixo de 5 GB
B) Multipart upload com partes de 200 MB, reenviando apenas as partes interrompidas
C) PUT unico em Glacier Flexible Retrieval, que aceita ate 4,5 TB por operacao
D) Gravar o arquivo em EBS e gerar um snapshot como se fosse o objeto final

**Resposta: B**
**Explicacao:** (B) acerta: o multipart upload aceita ate 5 TB, fatia o arquivo e reenvia apenas a parte que caiu, o que resolve ao mesmo tempo o limite de tamanho e a perda de progresso sem trocar o destino. (A) compressao nao cabe em video e nao sobrevive a queda de link. (C) Glacier e classe de armazenamento, e o PUT continua sujeito ao mesmo limite de tamanho. (D) snapshot de EBS nao e objeto de S3 e nao serve a quem baixa pela internet.

---

### Questao 51
Aplicacao de BI consulta 4 arquivos de 2 GB por consulta, 800 vezes por dia, e hoje baixa os 2 GB inteiros para filtrar 2% das colunas em memoria. O time nao pode contratar data warehouse nem trocar a linguagem do servico. Qual opcao corta o trafego de saida sem montar infraestrutura?

A) S3 Select, com expressao SQL e serializacao de saida em CSV
B) S3 Batch Operations, copiando os arquivos para a regiao de quem consulta
C) Range GET do primeiro e do ultimo trecho do objeto, filtrando o miolo no cliente
D) Glue Data Catalog, criando tabela externa com consulta por motor gerenciado

**Resposta: A**
**Explicacao:** (A) acerta: o S3 Select empurra a expressao de filtro para o S3, que devolve apenas as colunas pedidas, derrubando a saida de 2 GB para poucos MB por consulta sem cluster e sem mudanca de linguagem. (B) S3 Batch Operations automatiza COPY e outras acoes em lote, nao filtra leitura. (C) sem indice, o miolo do arquivo e justamente onde esta o dado consultado. (D) Glue cria o catalogo, mas a consulta roda em um motor que a empresa teria de operar.

---

### Questao 52
A API de catalogo responde 1.400 leituras por segundo no pico e 98% delas repetem os 40 itens mais vistos, com capacidade da tabela hoje travada. O orcamento nao permite aumentar a capacidade provisionada. Qual camada entrega o trafego repetido sem crescer a tabela?

A) Provisionar o dobro de capacidade de leitura, elevando a despesa fixa do mes
B) Criar um segundo indice global por categoria, distribuindo as leituras da busca
C) Migrar a tabela para Aurora Serverless v2, que faz cache de leitura embutido
D) ElastiCache for Redis em cluster mode, como cache read-through na frente da tabela

**Resposta: D**
**Explicacao:** (D) acerta: 98% de repeticao e o caso em que cache read-through na frente do DynamoDB resolve, com resposta em microsegundos e sem consumir capacidade nova a cada pico. (A) capacidade dobra a despesa fixa da tabela e nao remove a latencia da origem. (B) indice global consome capacidade de leitura e escrita, e nao e cache. (C) Aurora e relacional e trocar de engine nao cabe no requisito.

---

## DOMINIO 4: Design Cost-Optimized Architectures (20%)

### Questao 53
Uma plataforma de relatorios baixa 6 TB por mes da aplicacao para clientes na internet e recebe 9 TB de upload de terceiros na mesma conta. O time monta a fatura assumindo que 100 GB por mes sao gratis e que entrada e saida usam a mesma tarifa. Qual leitura do modelo de preco esta correta?

A) Os 100 GB do Free Tier cobrem 100 GB de entrada e 100 GB de saida, zerando 200 GB do mes
B) A entrada de dados e gratis e os 100 GB do Free Tier valem apenas para transferencia de saida
C) O trafego entre o ALB e as instancias na mesma regiao e a unica faixa isenta da fatura
D) A saida fica gratis quando o trafego passa por CloudFront, porque a AWS assume a tarifa

**Resposta: B**
**Explicacao:** (B) acerta: a AWS nao cobra pelo que entra na conta, e o credito de 100 GB do Free Tier e de saida para a internet, o que mantem os 9 TB de upload fora da fatura e deixa os 5,9 TB de download no preco cheio. (A) trata os dois sentidos como se tivessem a mesma tarifa. (C) trafego entre recursos da propria conta e cobrado quando atravessa AZ, mas nao e o item medido. (D) CloudFront nao torna a saida gratuita.

---

### Questao 54
Um arquivo historico de 300 TB perde 40 TB por semana e hoje e copiado inteiro para Ohio por um job semanal, custando USD 6.100 por mes de transferencia entre regioes. A exigencia e ter a versao de ate 2 dias atras disponivel no destino. Qual acao mantem o RPO e derruba a tarifa?

A) Habilitar CRR com filtro de prefixo, que replica apenas os 40 TB alterados por semana
B) Manter o job semanal e aumentar a retencao do bucket de origem para 7 anos
C) Replicar o bucket dentro da propria regiao de Sao Paulo, usando SRR
D) Replicar as versoes nao atuais para a mesma classe em Ohio, antecipar a economia

**Resposta: A**
**Explicacao:** (A) acerta: a CRR envia apenas o que mudou, 40 TB por semana em vez dos 300 TB que o job leva, e a versao de ate 2 dias atras continua disponivel em Ohio, o que preserva o RPO exigido. (B) repetir a copia semanal mantem os 6.100 e ainda aumenta a retencao. (C) SRR deixa a copia em Sao Paulo, o que elimina a tarifa mas quebra o requisito de recuperacao em outra regiao. (D) replicar versoes nao atuais multiplica o trafego sem servir ao RPO.

---

### Questao 55
Um portal de noticias entrega 180 requisicoes de estatico por visita e 450 mil visitas por mes, com os 40 GB de assets em um bucket S3 privado. A fatura de requisicoes do S3 passou de USD 2.900 e o cache na borda responde por menos de 30% das visitas. Qual mudanca age na causa desse custo?

A) Aumentar o cache de instancia das maquinas que servem os arquivos estaticos
B) Gravar os 40 GB em EBS e servi-los pelo ALB, evitando o acesso ao S3
C) Habilitar Lifecycle movendo os assets para Glacier Instant Retrieval apos 30 dias
D) Servir os assets por uma distribuicao CloudFront, elevando a taxa de acerto do cache

**Resposta: D**
**Explicacao:** (D) acerta: o S3 cobra por requisicao, e 81 milhoes de GET de arquivos pequenos dominam a fatura; resolver no edge corta a requisicao de origem e a saida de dados na maioria das 450 mil visitas. (A) cache de instancia nao evita a chamada ao S3 sempre que o arquivo muda. (B) EBS exige replicar os 40 GB e nao serve o componente estatico do portal. (C) Glacier Instant tem taxa de restore e nao serve entrega de conteudo quente.

---

### Questao 56
Um escritorio de advocacia guarda 420 TB de contratos em S3 Standard a USD 9.660 por mes, lidos 2 vezes por ano por 30 pessoas, e o compromisso com o cliente e recuperar o documento em ate 1 hora. Qual classe entrega o menor preco por TB dentro desse acordo?

A) S3 Standard-Infrequent Access, que reduz o preco por GB e nao cobra taxa de restore
B) S3 One Zone-Infrequent Access, a mais barata entre as classes de acesso infrequente
C) S3 Glacier Flexible Retrieval, com restore em minutos e o menor preco dentro do prazo
D) S3 Glacier Deep Archive, com o menor preco por GB e restore de 1 a 12 horas

**Resposta: C**
**Explicacao:** (C) acerta: com 2 leituras por ano, a Glacier Flexible entrega o menor preco por GB entre as classes que devolvem o objeto em minutos, o que cabe no acordo de 1 hora com o cliente. (A) Standard-IA e mais cara que Flexible nesse volume de leitura e ainda tem 30 dias minimos por objeto. (B) One Zone-IA perde o acervo se a AZ cair, o que nao se aceita em guarda de contrato. (D) Deep Archive pode levar 12 horas e viola o prazo acordado.

---

### Questao 57
Um arquivo historico arquivou 100 TB em Glacier Flexible e, 60 dias depois, um auditor exigiu a restauracao de 8 TB; em seguida a area juridica mandou apagar o lote por decisao judicial. Qual cobranca aparece na fatura e por que ela aparece?

A) Taxa por requisicao de DELETE, cobrada sobre cada objeto apagado do lote
B) Duracao minima de 90 dias, cobrada sobre os 100 TB removidos no dia 60
C) Taxa de restore antecipado, cobrada sobre os 8 TB recuperados antes do prazo
D) Transferencia de saida dos 8 TB restaurados da regiao do arquivo para a regiao de origem

**Resposta: B**
**Explicacao:** (B) acerta: a Glacier Flexible cobra no minimo 90 dias de armazenamento, e a remocao no dia 60 gera cobranca proporcional pelos 30 dias restantes sobre os 100 TB, mesmo com o dado apagado. (A) o S3 nao cobra por DELETE. (C) nao existe taxa de restore antecipado, o restore e cobrado por GB recuperado. (D) restaurar dentro da mesma regiao nao gera transferencia de saida, e o restore nao sai do bucket.

---

### Questao 58
Um data lake de 1,2 PB recebe 96.000 arquivos de 1 KB por hora, e a regra de Lifecycle transiciona tudo para Deep Archive 40 dias depois e expira aos 1.000 dias. A fatura de transicao chegou a USD 1.400 por mes e o arquivo e lido 2 vezes por ano. Qual mudanca mexe na causa do custo?

A) Compactar os arquivos de 1 KB em arquivos horarios unicos antes da transicao
B) Mover a primeira transicao de 40 para 180 dias, reduzindo a repeticao das transicoes
C) Expirar os objetos aos 90 dias em vez de 1.000 dias, reduzindo os bytes guardados
D) Trocar o destino da transicao para One Zone-IA, que tem taxa menor por requisicao

**Resposta: A**
**Explicacao:** (A) acerta: a transicao e cobrada por lote de 1.000 objetos, entao 96.000 arquivos de 1 KB por hora geram 100x mais requests que 960 arquivos horarios com o mesmo byte total, e o custo por objeto domina a fatura. (B) mudar a data nao reduz o numero de transicoes, so o momento delas. (C) expirar aos 90 dias viola a retencao de 7 anos do arquivo. (D) One Zone-IA custa mais por GB e nao muda a tarifa de request.

---

### Questao 59
Uma empresa tem 300 TB em S3 Standard: 10% dos objetos sao lidos todo dia, 25% uma vez por mes e 65% nunca foram abertos depois do upload. Nao existe previsao confiavel de acesso e o orcamento nao comporta erro de classe. Qual configuracao entrega o menor custo esperado?

A) Regra de Lifecycle que leva tudo para Glacier Deep Archive 30 dias apos o upload
B) Regra de Lifecycle que leva tudo para Glacier Flexible aos 90 dias, cobrando restore
C) S3 Intelligent-Tiering, que classifica por objeto e cobra taxa por GB monitorado
D) Manter os 300 TB em S3 Standard e revisar a classe manualmente a cada trimestre

**Resposta: C**
**Explicacao:** (C) acerta: com tres padroes de acesso ao mesmo tempo, o Intelligent-Tiering classifica cada objeto e cobra so a taxa de monitoramento, evitando o restore caro de dado quente e o preco de Standard em dado morto. (A) Deep Archive aos 30 dias penaliza os 10% lidos todo dia com restore de ate 12 horas. (B) Flexible aos 90 dias cobra restore por leitura e tem 90 dias minimos. (D) Standard mantem o preco cheio do dado morto.

---

### Questao 60
Um processador de pedidos trabalha com fila FIFO e hoje envia 80 milhoes de mensagens por dia, uma por chamada, e cada uma gera 1 SendMessage, 1 ReceiveMessage e 1 DeleteMessage. A fatura de SQS chegou a USD 3.600 por mes e a ordem tem de ser mantida. Qual mudanca corta a despesa?

A) Trocar a fila FIFO por uma standard, que cobra menos por requisicao
B) Provisionar capacidade fixa de mensagens por segundo, pagando por hora reservada
C) Aumentar a retencao da mensagem para 14 dias, reduzindo as chamadas de receive
D) Enviar e receber em lote de 10 mensagens por chamada, com long polling no consumidor

**Resposta: D**
**Explicacao:** (D) acerta: o SQS cobra por requisicao e nao por mensagem, entao agrupar 10 mensagens em uma chamada de envio e uma de recebimento divide por dez o numero de requisicoes, e o long polling elimina os receives vazios. (A) a standard perde a ordem e a entrega exatamente uma vez, que sao os requisitos. (B) SQS e serverless e nao tem modo de capacidade reservada. (C) retencao maior nao elimina nenhuma chamada.

---

### Questao 61
Uma tabela de pedidos opera com 900 RCU e 200 WCU estaveis 20 horas por dia, gasta USD 1.450 so de capacidade no mes e sofre picos de 6x nas 3 horas de campanha, com throttle no pico. O time nao quer derrubar a aplicacao nem perder o desconto do horario estavel. Qual arranjo mantem o desempenho nos dois momentos?

A) On-demand desde o primeiro dia, pagando por cada leitura e escrita consumida
B) Provisioned em 6.000 RCU fixas, cobrindo a campanha todos os dias do mes
C) Provisioned no patamar atual, com retry exponencial no SDK e sem mexer no auto scaling
D) Provisioned com auto scaling e scheduled scaling, subindo no inicio da campanha

**Resposta: D**
**Explicacao:** (D) acerta: scheduled scaling antecipa a capacidade da campanha, que tem horario marcado, e o auto scaling reage ao resto, entao o pico de 6x e coberto sem throttling e sem pagar 6.000 RCU o dia inteiro. (A) on-demand cobra por request e joga fora o desconto do horario estavel. (B) 6.000 RCU todos os dias custa quase 6 vezes mais pelo que so acontece em 3 horas. (C) retry mantem o throttle, porque o gargalo e a capacidade.

---

### Questao 62
O catalogo de uma loja gera 120 milhoes de leituras por mes de itens de 4 KB, e 98% delas vao para a busca, que tolera 5 minutos de atraso; o checkout exige leitura consistente. Qual combinacao entrega o menor custo mantendo a exigencia do checkout?

A) Leitura eventualmente consistente na busca e consistencia forte apenas no checkout
B) Um segundo indice global por filtro de busca, reduzindo a consistencia necessaria
C) Leitura transacional em todas as consultas, garantindo a mesma visao do carrinho
D) Tabela em on-demand, que cobra menos por leitura do que o modo provisionado

**Resposta: A**
**Explicacao:** (A) acerta: a leitura eventualmente consistente custa metade da unidade de leitura da consistente, e o indice da busca so aceita esse tipo, entao 98% do volume cai pela metade sem tocar no checkout, que permanece forte. (B) cada indice global duplica a escrita e consome capacidade de escrita. (C) leitura transacional custa o dobro e nao e necessaria na busca. (D) on-demand muda a cobranca da capacidade, nao o preco da leitura.

---

### Questao 63
Um aplicativo movel ja publicado em loja chama uma REST API do API Gateway 1,2 bilhao de vezes por mes, e o time nao pode publicar versao nova do cliente por 6 meses. A fatura de chamadas chegou a USD 1.500 e 4 das 5 rotas devolvem o mesmo JSON do dia. Qual acao mantem o cliente antigo e derruba a chamada?

A) Habilitar cache de resposta no stage, com TTL de 300 segundos nas cinco rotas
B) Consolidar as 4 rotas de catalogo em uma unica, com filtro por query string
C) Colocar WAF na frente da API, filtrando as requisicoes repetidas por IP de origem
D) Migrar a REST API para HTTP API, que tem tarifa menor por chamada

**Resposta: D**
**Explicacao:** (D) acerta: o aplicativo continua chamando a mesma URL e pode ser apontado para a nova API, e a HTTP API cobra menos por chamada que a REST, o que derruba a despesa em 1,2 bilhao de requisicoes. (A) cache de stage nao vale para resposta que varia por usuario autenticado. (B) consolidar rotas exige mudanca no cliente, proibida pelo enunciado por 6 meses. (C) WAF bloqueia trafego, nao elimina chamada de API.

---

### Questao 64
Sessenta microservices em subnets privadas falam com S3, DynamoDB, Bedrock, SageMaker e Secrets Manager, e a equipe criou um endpoint de interface para cada um dos 12 servicos em 3 AZs, gastando USD 260 so de horas de endpoint. Qual arranjo entrega a mesma rota privada pelo menor custo?

A) Manter os 12 endpoints de interface e apontar as 3 AZs para um endpoint so
B) Trocar todos por NAT Gateway nas 3 AZs, pagando por hora e por GB processado
C) Usar endpoint de gateway para S3 e DynamoDB e interface so nos servicos sem rota
D) Mover as 60 microservices para subnets publicas e remover todos os endpoints

**Resposta: C**
**Explicacao:** (C) acerta: o endpoint do tipo gateway, usado por S3 e DynamoDB, nao cobra por hora, e os servicos que nao tem rota de gateway ficam com endpoint de interface nos 2 casos restantes, derrubando as 36 horas de endpoint do mes. (A) um endpoint por servico continua custando hora em cada AZ. (B) NAT Gateway cobra por hora e por GB e reintroduz a saida para internet. (D) subnets publicas tiram o controle de saida e nao reduzem tarifa de endpoint.

---

### Questao 65
Um bucket com versionamento guarda 3 TB, e o cliente mandou apagar 900 GB de objetos antigos que nao serao mais usados. A juridica tambem exigiu uma copia identica de 200 GB na conta de um parceiro. Qual leitura do preco do S3 esta correta?

A) O S3 cobra por DELETE e por COPY, e as versoes antigas deixam de contar no armazenamento
B) DELETE nao e cobrado, mas todo COPY conta como transferencia e o versioning segura o espaco
C) DELETE e COPY sao gratuitos, e a unica tarifa da conta e a saida para a internet
D) COPY entre contas nao gera tarifa, e a cobranca aparece apenas em outra regiao

**Resposta: B**
**Explicacao:** (B) acerta: o S3 nao cobra por apagar versao nem por remover delete marker, entao o DELETE do cliente sai de graca; ja o COPY de 200 GB para a conta do parceiro e cobrado como transferencia de dados, e o versioning so libera o espaco quando as versoes expiram. (A) inverte as duas cobrancas. (C) ignora a transferencia gerada pelo COPY. (D) nao existe isencao por conta: o que define a tarifa e a regiao de origem e o destino dos dados.

---

**Pontuacao para aprovacao: 720/1000 (pontuacao escalada) - aproximadamente 72% de acertos**
