# AWS Certified Solutions Architect - Simulado 02 (SAA-C03)
## Total: 65 Questões | Tempo Recomendado: 130 minutos

---

## DOMÍNIO 1: Design Secure Architectures (30%)

### Questão 01
Um ALB em subnets públicas recebe 8.000 conexões por segundo da internet e encaminha para 6 targets em subnets privadas na porta 8080. A NACL dessas subnets têm entrada liberada para 10.10.0.0/16 na 8080 e nenhuma regra de saída. Os targets respondem 200 OK nos testes internos, mas o access log do ALB só registra timeout. Qual alteração devolve o tráfego?

A) Habilitar rastreiamento de conexão no security group dos targets para a porta 8080 do ALB
B) Adicionar na NACL uma regra de entrada liberando 1024-65535 da sub-rede do ALB para as subnets privadas
C) Adicionar na NACL uma regra de saída liberando 1024-65535 com destino na sub-rede do ALB
D) Reduzir de 60 para 5 segundos o tempo de keep-alive do listener do ALB

**Resposta: C**
**Explicação:** (C) autoriza a saída: o security group é stateful e libera o retorno sozinho, mas a NACL é stateless, então cada resposta do target sai com porta efêmera na faixa 1024-65535. Sem isso o SYN-ACK é descartado e o ALB registra timeout. (A) rastreio de conexão serve ao Path MTU e não altera a NACL. (B) abre a camada errada, a entrada do tráfego de resposta no ALB já está liberada. (D) encurtar o keep-alive cria mais conexões e nenhuma regra.

---

### Questão 02
Uma aplicação em subnets privadas de uma VPC de 3 AZs grava 4 TB por dia em um bucket S3 e hoje sai por três NAT Gateways, que custam USD 980 por mês. A empresa proíbe tráfego de saída para a internet fora de uma lista de domínios e exige que o tráfego para o S3 não passe por NAT. Qual arquitetura entrega o requisito com menor custo?

A) Criar um VPC endpoint do tipo gateway para S3 e apontar a tabela de rotas das subnets privadas para ele
B) Criar um VPC endpoint do tipo interface para S3, com private DNS habilitado, e remover as rotas de saída do NAT
C) Manter os três NAT Gateways e substituir a rota 0.0.0.0/0 por um prefix list do bucket em cada tabela de rotas
D) Manter o acesso pela internet e reduzir o tráfego com uma policy de ciclo de vida que apaga objetos com 7 dias

**Resposta: A**
**Explicação:** (A) resolve pelo custo: o endpoint do tipo gateway não cobra por hora nem por GB, usa prefix list e é escolhido pela tabela de rotas, então o tráfego do S3 não passa por NAT nem sai para a internet. (B) interface endpoint cobra por hora e por AZ, e o S3 tem o tipo gateway para ser gratuito. (C) prefix list só vale para o tipo gateway, e a rota do NAT mantém o tráfego exposto. (D) mexe no armazenamento, não no caminho; o NAT segue cobrando.

---

### Questão 03
A organização tem a VPC de produção, a de homologação, a de dados e a de TI, com 18 subnets cada, e quer que homologação e TI alcancem dados sem passar por produção. O desenho atual e peering em estrela com produção no centro, e a produção não pode ser removida. Qual alternativa atende ao requisito sem rotear homologação por produção?

A) Manter o peering atual, espelhar as rotas de produção nas outras VPCs e permitir o trânsito pela tabela de produção
B) Conectar cada par de VPCs com peering direto e propagar as rotas manualmente nas quatro tabelas de rotas
C) Isolar produção em uma VPC sem peering e abrir rota direta de homologação e TI para dados por VPN de site
D) Conectar as quatro VPCs ao mesmo Transit Gateway e associar todas a uma única tabela de rotas

**Resposta: D**
**Explicação:** (D) entrega o requisito: o Transit Gateway roteia entre os attachments conectados de forma direta, então homologação fala com dados sem passar por produção. (A) é o desenho recusado, que cria dependência de produção. (B) propagar rotas não cria conectividade que o peering ponto a ponto não tem, e exigiria um par novo de conexões. (C) VPN de site acrescenta latência e não existe entre VPCs sem equipamento do cliente.

---

### Questão 04
A empresa usa intranet.grupo.com em três ambientes: homologação em 10.40.0.0/16, produção em 10.10.0.0/16 e o site público, que resolve para a distribuição de CDN. As aplicações dentro da VPC devem alcançar os endereços internos, e o escritório, que só tem acesso público, deve continuar alcançando o site. Qual configuração atende aos dois lados?

A) Uma zona hospedada pública com registros A para os três ambientes e um alias apontando para a VPC
B) Um hosted zone privado associado às subnets de produção e homologação, com um registro público separado para a CDN
C) Uma zona hospedada pública com alias A para o balanceador interno e uma zona hospedada privada com o mesmo nome
D) Um alias A do tipo weighted na zona hospedada público, com 50% para o balanceador interno e 50% para a CDN

**Resposta: B**
**Explicação:** (B) cria a visão split-horizon: quem consulta de dentro da VPC recebe o IP interno, enquanto o zone público mantém o registro para a CDN e o escritório continua alcançando o site. (A) sem zona privada não existe visão interna, e resolver o nome público para endereço privado derruba o escritório. (C) Os dois zone devolvem o mesmo destino interno, então o acesso público para. (D) peso 50/50 sorteia o destino a cada consulta.

---

### Questão 05
A NACL da subnet de DMZ 10.60.0.0/24 tem as regras: 100 nega 0.0.0.0/0 na porta 3306, 110 permite 10.10.0.0/16 na 3306, 120 permite 0.0.0.0/0 na 443 e 130 nega 0.0.0.0/0. O web da DMZ precisa falar com o MySQL apenas vindo de 10.10.0.0/16, e hoje recebe timeout, enquanto o HTTPS funciona de qualquer origem. Qual mudança corrige sem mexer no HTTPS?

A) Mover a regra 110 para antes da regra 100 e empurrar o nega geral para a última posição
B) Trocar a regra 100 por um nega apenas para as faixas públicas e manter a regra 130 válida
C) Criar uma regra 105 que nega 10.0.0.0/8 na 3306 e outra 115 que nega 0.0.0.0/0 na 3306
D) Criar uma regra 90 que nega a porta 3306 e delegar a liberação por origem ao security group da subnet

**Resposta: A**
**Explicação:** (A) é a única reordenação que funciona: a NACL avalia em ordem crescente de número e para na primeira regra que casa, mesmo quando nega, por isso a 100 barra 10.10.0.0/16 antes da 110 ser lida. (B) resolve o timeout, mas abre a 3306 para outras faixas internas. (C) A 105 nega 10.0.0.0/8, que inclui 10.10.0.0/16, e vem antes da 110. (D) A NACL é avaliada antes do security group, então o allow do SG não vence um nega da NACL.

---

### Questão 06
Um cluster EKS em 3 AZs lê segredos no Secrets Manager e hoje usa três NAT Gateways, com custo de USD 1.400 por mês. O código usa os nomes de endpoint padrão de cada região, e o DNS da empresa responde 192.168.0.2 a partir das subnets. Qual configuração tira o NAT do caminho sem alterar o código?

A) Criar um endpoint do tipo interface para Secrets Manager com private DNS desabilitado e resolver o nome completo do endpoint
B) Criar um endpoint do tipo gateway para Secrets Manager e apontar a tabela de rotas das subnets para ele
C) Criar um endpoint do tipo interface com private DNS habilitado e fazer o resolver da empresa encaminhar para o AmazonProvidedDNS
D) Manter os três NAT Gateways e substituir a rota de saída por uma única rota 0.0.0.0/0 apontando para um deles

**Resposta: C**
**Explicação:** (C) mantém o código intacto e tira o NAT do caminho: com private DNS o AmazonProvidedDNS responde pelos nomes de endpoint padrão, o tráfego sai pelo IP do prefix do endpoint e o resolver da empresa encaminha para ele. (A) sem private DNS o cluster teria de resolver o nome com o prefixo. (B) endpoint do tipo gateway só existe para S3 e DynamoDB. (D) O NAT continua cobrando por GB e a saída pela internet continua aberta.

---

### Questão 07
Um ALB na frente do portal de cadastro responde 6.000 requisições por segundo em horário comercial, e 4 IPs distintos responderam por 38% do tráfego chamando GET /api/cotacao em laço, o que consome a CPU do time de aplicação. A empresa quer barrar só o abusive, manter a evidência para auditoria e não pode alterar o código. Qual controle resolve?

A) Um security group no ALB com regra que bloqueia origens que passam de 5.000 requisições em 1 minuto
B) Uma web ACL com regra rate-based de 1.000 requisições em 5 minutos por IP, associada ao ALB e com logging ativo
C) Uma assinatura do AWS Shield Advanced para acionar a mitigação de camada 7 no balanceador
D) Uma regra de geobloqueio no WAF liberando só os país onde ficam 90% dos usuários registrados

**Resposta: B**
**Explicação:** (B) resolve os dois pedidos: a regra rate-based conta por chave, que pode ser o IP, numa janela de 5 minutos, devolve 403 para quem estoura o limite e o logging guarda a requisição para auditoria. (A) security group não conta requisições, ele filtra origem e porta. (C) O Shield Advanced mitiga volumetria e não oferece esse limite por IP nem o registro. (D) geobloqueio derruba usuário leal em viagem e não mira o loop do endpoint de cotação.

---

### Questão 08
Na VPC de TI o bastião aceita 22 somente do IP de jump box 10.70.0.5, e a subnet de servidores tem um security group que só aceita tráfego do bastião na 22. O time quer manter a origem real como critério e reduzir o número de objetos gerenciados. Qual arquitetura aplica menor privilégio?

A) Um security group por servidor, com entrada 10.70.0.5/32 na 22, e um segundo grupo só para a saída irrestrita
B) Um único security group com entrada 22 de 0.0.0.0/0, apoiado em uma NACL que restringe a origem do jump box
C) Um security group de origem referenciado na entrada do grupo dos servidores na 22, sem liberar a faixa 10.70.0.0/16
D) Uma NACL por servidor com a faixa do jump box na 22 e nenhuma regra de entrada de security group

**Resposta: C**
**Explicação:** (C) é o desenho de menor privilégio com menos objetos: a referência entre security groups mantêm a origem no objeto do jump box, então trocar o IP do bastião e uma edição de regra. (A) multiplica objetos e repete a mesma regra em cada servidor. (B) 22 liberado para 0.0.0.0/0 expõe o servidor, e a NACL não corrige excesso. (D) NACL é stateless e sem regra de retorno em 1024-65535 a sessão morre.

---

### Questão 09
Depois de um acesso indevido, a equipe precisa provar que uma conexão foi barrada antes de chegar a subnet, com origem, destino, porta e ação. Hoje só existe CloudTrail, que registra chamada de API e nada de pacote. Qual arquitetura gera a evidência exigida?

A) Habilitar VPC Flow Logs na subnet, publicando no bucket S3 com retenção de 90 dias e filtro no campo REJECT
B) Habilitar CloudTrail com validação de evento de log de dados e uploading dos arquivos para o bucket da conta
C) Habilitar o Reachability Analyzer na rota 0.0.0.0/0 e o Config no recurso de subnet da DMZ
D) Habilitar Flow Logs na interface do tipo gateway do endpoint e apontar o destino para o grupo de logs

**Resposta: A**
**Explicação:** (A) é a única fonte com metadados de pacote: o campo REJECT isola o tráfego barrado na subnet, com origem, destino, porta e ação, e os 90 dias no S3 dão janela para a investigação. (B) CloudTrail só registra chamada de API, não pacote. (C) Reachability Analyzer avalia rota e configuração, sem histórico de tráfego negado. (D) O log do endpoint vê tráfego de interface, e não o movimento entre a DMZ e a origem.

---

### Questão 10
Uma loja quer colocar uma distribuição na frente do ALB que roda em sa-east-1, com HTTPS, WAF e bloqueio de acesso direto a origem. O certificado de *.loja.com.br foi emitido no ACM de sa-east-1. Qual condição é necessária para o desenho funcionar?

A) A distribuição aceita o certificado atual, e a web ACL vale tanto na distribuição quanto no ALB
B) A distribuição aceita o certificado atual, e a web ACL precisa ser criada na região do ALB para valer
C) A distribuição exige certificado emitido no ACM us-east-1, e a web ACL é criada e associada nela
D) A distribuição aceita certificado de qualquer região, e a web ACL precisa estar em us-east-1 para proteger a origem

**Resposta: C**
**Explicação:** (C) é a condição necessária: a distribuição usa certificado do ACM na região us-east-1 para domínio próprio, e a web ACL é um recurso global associado a ela, enquanto a origem só aceita tráfego com OAC. (A) A web ACL global e a regional não tem o mesmo efeito, a regional só vê o tráfego direto no ALB. (B) certificado de sa-east-1 não é aceito pela distribuição. (D) trocar as responsabilidades de região não resolve nenhum dos dois itens.

---

### Questão 11
A empresa e dual-stack: as subnets têm 10.80.0.0/24 e 2001:db8:cafe:80::/64, e o time descobre que uma regra de security group escrita como 0.0.0.0/0 não liberou o tráfego IPv6 da DMZ. Qual leitura correta do comportamento dos filtros?

A) O security group trata 0.0.0.0/0 como qualquer origem, e por isso o IPv6 continuou barrado até o roteador
B) A NACL unifica as duas versões de IP na mesma regra, e o security group exige prefixo /0 explícito por versão
C) A NACL mantém as versões separadas e é stateless, e o security group cobre as duas versões com uma única regra
D) O security group mantém as versões separadas, e a NACL também, ainda que a NACL seja stateless

**Resposta: D**
**Explicação:** (D) é a leitura correta: no security group 0.0.0.0/0 cobre só IPv4 e ::/0 cobre só IPv6, mesmo sendo stateful, e a NACL, que é stateless, mantém listas separadas de regras por versão, com retorno em 1024-65535. (A) 0.0.0.0/0 não significa qualquer origem, apenas IPv4, e roteador não muda isso. (B) A NACL não unifica versões e o SG não exige prefixo único. (C) inverte o papel, e quem separa versões e a NACL.

---

### Questão 12
Uma transportadora oferece uma API de consulta de prazo que roda em conta de terceiro e não aceita tráfego público. O cliente precisa consumir o serviço de 4 subnets privadas, sem expor a própria aplicação na internet e sem mexer no código que hoje usa o nome público. Qual arquitetura atende às duas condições?

A) A transportadora publica o serviço como endpoint service e o cliente cria um endpoint de interface para o ARN desse serviço
B) O cliente cria um NAT Gateway com rota 0.0.0.0/0 e um security group liberando 443 de 0.0.0.0/0 para a internet
C) A transportadora divulga o IP elástico do backend e o cliente o cadastra como record A em zona pública
D) A transportadora anexa a VPC dela a um Transit Gateway compartilhado e o cliente adiciona rota para o CIDR do serviço

**Resposta: A**
**Explicação:** (A) é o desenho do PrivateLink que atende às duas condições: o consumidor cria o endpoint dentro da própria VPC, com resolução pelo nome, e o tráfego do backend de terceiro nunca entra na internet. (B) O NAT com 443 liberado expõe a aplicação do cliente. (C) IP elástico público exige caminho pela internet e não isola o consumidor. (D) Transit Gateway serve VPCs da mesma organização, não backend de terceiro.

---

### Questão 13
O portal de uma operadora de saúde sofreu, em dois meses, um pico de 3,5 Tbps que derrubou o site por 40 minutos, e hoje ele responde por um ALB público sem CDN. Qual combinação responde a esse incidente sem ampliar a superfície exposta da origem?

A) CloudFront na frente do ALB com o plano Standard, que já cobre ataques de volumetria no plano gratuito
B) Auto Scaling do ALB com target tracking de CPU, para atender à demanda assim que ela chegar na origem
C) Shield Advanced sozinho, com o ALB permanecendo público e sem CDN, para não alterar a resolução de nome
D) CloudFront com o plano Advanced, mais WAF e Health Checks, e o ALB original mantido em subnets privadas

**Resposta: D**
**Explicação:** (D) é a combinação que responde: a edge da CloudFront absorve o pico volumétrico antes de chegar a origem, o plano Advanced do Shield soma detecção e resposta a incidente, e Health Checks tiram do ar a origem que falha. (A) O plano Standard não traz detecção de ataque nem painel de eventos. (B) Auto Scaling adiciona origem, e não evita que ela seja inundada. (C) sem CDN o tráfego ainda chega ao ALB público antes de ser mitigado.

---

### Questão 14
Uma sub-rede 2600:db8:cafe:100::/64 foi criada apenas com IPv6, em uma VPC sem nenhuma subnet IPv4, e os servidores precisam chamar APIs públicas de terceiros e atualizar pacotes. A empresa proíbe rota de entrada vinda da internet nas subnets. Qual configuração libera a saída sem abrir caminho de entrada?

A) Anexar um internet gateway à VPC e criar a rota ::/0 para ele, mantendo a tabela sem nenhuma rota IPv4
B) Anexar um egress-only internet gateway à VPC e criar a rota ::/0 apontando para ele nas subnets IPv6
C) Anexar um internet gateway e um egress-only internet gateway, com ::/0 para o primeiro e 0.0.0.0/0 para o segundo
D) Criar uma subnet IPv4 pública com NAT Gateway e rotear o tráfego IPv6 por tradução de endereço

**Resposta: B**
**Explicação:** (B) da saída IPv6 sem abrir entrada: o egress-only internet Gateway só deixa a resposta voltar na sessão iniciada de fora para dentro, e conexões iniciadas de dentro são bloqueadas. (A) O internet Gateway torna a subnet pública também para entrada. (C) Os dois em conjunto anulam a proteção, já que o IGW aceita tráfego de dentro. (D) O NAT Gateway traduz IPv4 e não converte IPv6 em IPv4.

---

### Questão 15
A organização quer inspecionar todo o tráfego leste-oeste entre 6 VPCs, incluindo portas não padrão, com política versionada e auditável pelo time de segurança, sem comprar appliance dedicado. Qual serviço atende a esse desenho?

A) NACLs nas subnets, com uma regra por porta usada pelas 6 VPCs e nega padrão no fim da lista
B) Security groups encadeados, com referência cruzada entre os grupos das 6 VPCs e revisão trimestral
C) AWS Network Firewall, com firewall policy versionada e endpoint em cada AZ, com as subnets roteadas para ele
D) AWS WAF, com uma web ACL associada a um ALB central colocado antes das subnets das 6 VPCs

**Resposta: C**
**Explicação:** (C) é o serviço feito para esse desenho: o Network Firewall é stateful, faz inspeção de pacote, permite filtro por domínio TLS e tem endpoint em cada AZ, com uma política única versionada e auditável. (A) NACL é stateless e não inspeciona conteúdo nem mantém estado. (B) security group só rastreia conexão permitidas e não gera log de pacote. (D) WAF protege HTTP e HTTPS em ALB, API Gateway e CloudFront, e não vê tráfego entre workloads.

---

### Questão 16
A matriz tem 4 contas, 9 VPCs de produto e uma conta de serviços compartilhados. As 9 VPCs precisam falar com 3 serviços centrais, e nenhuma VPC deve enxergar as VPCs das outras contas de produto. Qual arquitetura entrega o isolamento e o compartilhamento?

A) Um Transit Gateway em cada conta de produto, com peering entre os quatro e uma tabela de rotas única em todos
B) VPC peering em estrela a partir da conta de serviços, com as 9 VPCs de produto associadas ao mesmo conjunto de rotas
C) Um Transit Gateway único na conta de serviços, com uma tabela só para os serviços e uma tabela por conta de produto
D) Um Transit Gateway na conta de serviços compartilhado por RAM, com uma tabela de rotas por conta de produto e uma de serviços

**Resposta: D**
**Explicação:** (D) entrega isolamento e compartilhamento: o RAM permite que a conta dona do Transit Gateway o compartilhe, e as tabelas separadas impedem que uma conta de produto alcance a outra, pois a tabela define quem vê qual attachment. (A) tabela única torna todo VPC visível para todo VPC. (B) peering em estrela com as 9 VPCs no mesmo conjunto de rotas expõe os produtos entre si. (C) sem RAM o compartilhamento entre contas não se estabelece por essa via.

---

### Questão 17
Uma API de pedidos atende 3.000 requisições por segundo de 4 aplicativos móveis e de um portal web, e o time quer barrar chamadas de um ASN específica e limitar a 500 requisições por minuto por chave de API, sem mexer no código. A API é regional, em us-east-1. Qual controle cobre os dois requisitos?

A) Uma web ACL regional em us-east-1 com regra por asn-not-organization, regra rate-based por chave de API e cache no stage
B) Uma distribuição CloudFront na frente do endpoint invoke, com web ACL global, uma regra por ASN e outra rate-based
C) Uma web ACL regional com regra de expressão regular no corpo da requisição e limite de 5.000 requisições por minuto
D) Um throttle de 5.000 requisições por segundo no stage, com Retry-After configurado e geobloqueio no WAF global

**Resposta: A**
**Explicação:** (A) cobre os dois requisitos: a web ACL regional se associa ao stage, e as regras de asn-not-organization e rate-based por chave são aplicadas antes da chamada ao backend, e o cache corta repetições. (B) web ACL global só existe em CloudFront e não cobre uma API regional. (C) O limite é por conta e não por chave, e 5.000 por minuto corta tráfego legítimo de 3.000 TPS. (D) throttle no stage responde 429 ao cliente e não bloqueia o abusive.

---

### Questão 18
A segurança descobriu que 60 das 900 AMI em uso na conta foram construídas há 3 anos e nunca foram atualizadas, e a política exige descobrir vulnerabilidades sem interromper a aplicação e com evidência continua. Qual arquitetura atende os dois pontos?

A) Executar um pipeline semanal de AMI Builder que recria todas as imagens a partir da imagem base mais recente
B) Instalar um agente de varredura de terceiros nas 6.000 instâncias e agendar uma varredura completa todo mês
C) Usar o Config com a regra de comparação com golden image e notificar quando a instância divergir do modelo
D) Ativar o Inspector v2 com scanning de imagem nas AMI registradas e scanning de pacote nas instâncias, com findings no Security Hub

**Resposta: D**
**Explicação:** (D) atende os dois pontos: o Inspector v2 varre continuamente CVEs nas imagens registradas, inclusive AMI compartilhadas, e nos pacotes da instância, sem agendar janela, e o Security Hub agrega a evidência. (A) recriar imagens custa pipeline e não encontra CVE no que já roda. (B) exige instalar agente em 6.000 máquinas e não cobre a imagem antes de subir. (C) O Config compara configuração com um modelo, e não mede vulnerabilidade de pacote.

---

### Questão 19
A organização tem 260 contas e um CIS Benchmark que proíbe leitura de tráfego fora de duas contas de segurança, mantendo o restante sem gaste de consulta. O time quer detecção de uso indevido de credenciais e acesso a recursos de risco em toda a organização, com um único painel. Qual arquitetura atende?

A) Ativar o GuardDuty em cada uma das 260 contas e consolidar os achados em planilhas geradas por script mensal
B) Ativar o GuardDuty como admin delegado na conta de segurança, cobrindo a organização e enviando findings ao Security Hub
C) Ativar o GuardDuty apenas na conta de produção e copiar as IAM policies das demais contas para o painel
D) Ativar o GuardDuty com free trial de 30 dias nas contas-membro e renovar a assinatura manualmente a cada mês

**Resposta: B**
**Explicação:** (B) é o desenho com um único painel: com o GuardDuty como admin delegado em uma conta da organização, uma assinatura cobre as contas-membro e os achados vão para o Security Hub da conta de segurança. (A) 260 assinaturas e planilhas manuais não dão painel único nem tempo real. (C) copiar IAM policy não produz detecção de uso indevido de credencial. (D) free trial não cobre a organização e exige ação manual a cada mês.

---

## DOMÍNIO 2: Design Resilient Architectures (26%)

### Questão 20
O processador de pagamentos recebe 45.000 eventos por dia de 4 sistemas legados, com picos de 1.200 eventos por segundo, e precisa respeitar a ordem de captura de um mesmo pedido e nunca processar um evento duas vezes. A fila atual e standard e já perdeu a ordem em 3 auditorias. Qual opção entrega os dois requisitos?

A) Manter a fila standard, aumentar o visibility timeout para 12 horas e ordenar no consumidor pelo número do pedido
B) Trocar para a fila FIFO, enviar MessageDeduplicationId no evento e agrupar por ID de pedido com batch de 10 mensagens
C) Manter a fila standard e gravar o número do evento na chave de partição do DynamoDB para recuperar a ordem na consulta
D) Publicar em um tópico SNS FIFO e consumir de uma fila standard, usando MessageGroupId igual ao ID do pedido

**Resposta: B**
**Explicação:** (B) entrega os dois: FIFO garante ordem dentro do grupo de mensagens e entrega exatamente uma vez na janela de 5 minutos, e com batch de 10 vai de 300 para 3.000 TPS, cobrindo o pico de 1.200. (A) visibilidade de 12 horas trava a fila e não restaura ordem. (C) A standard não garante ordem e o dado no DynamoDB informa sem reordenar. (D) SNS FIFO não entrega ordem quando o assinante lê de uma fila standard.

---

### Questão 21
O consumidor de uma fila SQS standard processa mensagens de um ERP que rejeita 3% dos registros por erro de schema. Depois de 4 tentativas a mensagem cai na DLQ, e o time descobre o problema 48 horas depois, quando o cliente pergunta por um pedido sumido. Qual arquitetura corta essa janela?

A) Configurar a DLQ com redrive que permite 2 envios automáticos e alertar quando a profundidade da DLQ for maior que zero
B) Elevar o maxReceiveCount para 50 e manter a mensagem na fila principal até o time corrigir o schema do ERP
C) Criar um consumidor Lambda que lê a fila principal e, ao falhar, republica a mensagem na mesma fila com atraso de 15 minutos
D) Gravar cada tentativa em um bucket S3 com versionamento e reconciliar as mensagens da fila em um script diário

**Resposta: A**
**Explicação:** (A) corta a janela de 48 horas: o redrive devolve a mensagem da DLQ para a fila original após N envios, e o alerta por profundidade maior que zero muda a descoberta de dias para minutos. (B) com maxReceiveCount alto a mensagem fica presa e só aparece como atraso, sem isolar a falha. (C) republicar na mesma fila reinicia o contador e cria laço, e não existe DLQ. (D) reconciliação manual depende de gente e o S3 não devolve a mensagem.

---

### Questão 22
Um consumidor em EC2 leva 4 minutos para processar cada mensagem, e a fila tem visibility timeout de 30 segundos. Em picos a aplicação de cobrança gravou 3 vezes o mesmo registro, porque a mensagem reapareceu enquanto ainda era processada. Qual alteração resolve sem abrir mão para processamento duplicado?

A) Trocar a fila para FIFO, que entrega exatamente uma vez e torna o visibility timeout irrelevante
B) Configurar ReceiveMessageWaitTimeSeconds em 20 e manter o visibility timeout em 30 segundos
C) Reduzir o visibility timeout para 5 segundos, para a mensagem voltar a fila antes de ser processada
D) Estender o visibility timeout para 12 minutos ou usar ChangeMessageVisibility durante o processamento

**Resposta: D**
**Explicação:** (D) resolve sem abrir mão: enquanto invisível a mensagem não aparece para outro consumidor, e 30 segundos de visibilidade para 4 minutos de trabalho fazem a expiração devolver a mensagem e a cobrança repetir. (A) FIFO só garante exatamente uma vez na janela de 5 minutos e tem teto de Throughput. (B) O tempo de espera só muda quanto tempo o consumidor fica parado. (C) 5 segundos piora, devolvendo a mensagem ainda mais vezes.

---

### Questão 23
Uma Lambda consome a fila SQS com batch de 10 mensagens e valida 10.000 registros por segundo contra um serviço que rejeita duplicados. Em um lote, 2 mensagens falham por ConflictException e as outras 8 foram gravadas com sucesso. Como evitar que as 8 voltem a ser processadas?

A) Configurar a fila como FIFO e usar MessageGroupId igual ao identificador do lote, para as mensagens voltarem agrupadas
B) Habilitar ReportBatchItemFailures no evento da fila e devolver apenas os IDs das 2 mensagens que falharam
C) Ler o lote inteiro novamente e gravar os 10 registros com a mesma chave de idempotência, ignorando o resultado anterior
D) Mover a validação para uma função separada e aumentar o batch de 10 para 20 mensagens por invocação

**Resposta: B**
**Explicação:** (B) é o mecanismo do relatório parcial: a fila apaga da tela apenas as mensagens listadas como falha, então as 8 bem-sucedidas são confirmadas e só as 2 rejeitadas voltam ao início da fila. (A) FIFO agruparia em ordem, mas não isola falhas dentro do lote. (C) reler tudo reexecuta as 8 e só seria inofensivo com idempotência real no destino. (D) batch maior alonga a execução e amplia o bloco reprocessado.

---

### Questão 24
Um coletor de telemetria de 14.000 sensores gera até 18.000 mensagens por segundo no pico, e os payloads ficaram em 30 KB depois de um upgrade de firmware. A empresa aceita perder no máximo 1% das leituras e não exige ordem. Qual arquitetura da fila absorve o pico?

A) Uma única fila SQS FIFO, que tem capacidade maior que a standard e entrega exatamente uma vez
B) Uma única fila SQS standard, com visibility timeout de 60 segundos e leitura sem batching
C) Várias filas SQS standard em paralelo, com roteamento por sensor e evento de fonte configurado com batch de 10
D) Uma única fila SQS FIFO, com ContentBasedDeduplication e batch de 10 mensagens por invocação do consumidor

**Resposta: C**
**Explicação:** (C) é a arquitetura que absorve o pico: a standard não tem o teto de 300 TPS da FIFO, com batch de 10 as 18.000 mensagens viram 1.800 invocações por segundo, e várias filas em paralelo aumentam a taxa de leitura. (A) e (D) esbarram no limite de 300 TPS por fila FIFO, que chega a 3.000 com batching e ainda fica abaixo do pico. (B) sem batch e sem paralelismo, cada mensagem vira uma invocação e o custo de requests dispara.

---

### Questão 25
Um mercado precisa publicar 2.400 eventos por minuto de alteração de preço e exige que o consumidor A e o consumidor B vejam os eventos na mesma ordem, com deduplicação de 5 minutos, para recalcular o mesmo índice. Qual combinação é a correta?

A) Um tópico SNS FIFO com ContentBasedDeduplication e assinaturas de filas SQS FIFO
B) Um tópico SNS standard com MessageGroupId em cada mensagem e assinaturas de filas SQS standard
C) Um tópico SNS FIFO com assinaturas de filas SQS standard e ordenação reconstruída no consumidor
D) Um tópico SNS standard com filtro por atributo e uma única fila FIFO assinada pelo tópico

**Resposta: A**
**Explicação:** (A) é a única combinação coerente: SNS FIFO só entrega ordem quando os assinantes também são FIFO, e o ContentBasedDeduplication descarta conteúdo idêntico na janela de 5 minutos, dando o mesmo índice aos dois. (B) MessageGroupId é ignorado no tópico standard e não há promessa de ordem. (C) A fila standard perde a ordem que o tópico poderia entregar. (D) filtro escolhe assinante, mas tópico standard não ordena nem deduplica.

---

### Questão 26
O sistema de pedidos emite 8.000 eventos por hora e cada evento dispara 6 ações independentes: cobrar, emitir nota, atualizar estoque, notificar o cliente, publicar no analytics e recalcular o risco. Um desses consumidores pode ficar 3 dias fora do ar. Qual arquitetura é a mais resiliente nesse caso?

A) Um tópico SNS com filtro por atributo, uma assinatura SQS por ação e a ação de estoque executada dentro do processo
B) Um barramento EventBridge com uma regra por ação, destino SQS para cada uma e uma regra de catch-all no fim
C) Um tópico SNS com seis assinaturas SQS e um consumidor que executa as seis ações em sequência na mesma função
D) Um barramento EventBridge com seis regras, uma fila SQS por ação, DLQ e redrive em cada consumidor

**Resposta: D**
**Explicação:** (D) é a opção mais resiliente: uma fila e uma DLQ por ação deixamm o atraso de um consumidor contido na fila dele, e o redrive devolve as mensagens depois sem travar as outras cinco ações. (A) executar uma ação dentro do processo recria o ponto único de falha. (B) A regra de catch-all concentra tudo em uma única fila e volta a serializar. (C) rodar as seis em sequência faz a falha da terceira bloquear as demais.

---

### Questão 27
A integração do ERP com o data lake passa por uma regra do EventBridge que grava 600 eventos por minuto no S3. Depois de uma falha de schema no consumidor, o time precisa reprocessar 2 dias de eventos sem duplicar efeitos no destino. Qual recurso entrega isso?

A) Um dead-letter de Lambda no consumo, com alerta de erro de desserialização e reprocessamento manual da noite anterior
B) Um archive do EventBridge com retenção de 14 dias e um replay desses eventos para a mesma regra
C) Um bucket S3 com versionamento e um job que reprocessa todo o prefixo alterado a cada falha de schema
D) Uma fila SQS entre a regra e o consumidor, com visibility timeout de 1 hora e redrive após 3 tentativas

**Resposta: B**
**Explicação:** (B) é o recurso que recupera o histórico: o archive guarda os eventos com a retenção configurada e o replay os entrega de novo a mesma regra, mantendo o roteamento e a deduplicação por chave no consumidor. (A) DLQ é por mensagem e não devolve o conjunto de 2 dias de forma ordenada. (C) reprocessar o prefixo reentrega eventos já aplicados e depende de script próprio. (D) A fila resolve falha futura, não recupera o que já foi consumido.

---

### Questão 28
Um fluxo Standard do Step Functions chama uma API de terceiros que devolve ThrottlingException em 9% das chamadas. O time quer que o estado aguente 3 tentativas com espera crescente, sem que a transição de estado falhe. Qual campo resolve?

A) Retry no estado com ErrorEquals para ThrottlingException, IntervalSeconds 2, MaxAttempts 3 e BackoffRate 2
B) TimeoutSeconds 30 no estado e um Catch no próprio passo apontando para o estado de erro do fluxo
C) Um loop while com 3 iterações e um Choice dentro dele verificando o código de retorno da chamada
D) Um Step Function do tipo Express com Retry no Catch, MaxAttempts 10 e BackoffRate igual a 1

**Resposta: A**
**Explicação:** (A) é o campo que faz o passo se recuperar sozinho: o Retry define quantas vezes a chamada é reexecutada e o BackoffRate dobra o intervalo a cada tentativa, e só depois de esgotar o Catch entra. (B) TimeoutSeconds limita a duração do passo, mas não repete a chamada. (C) O Choice avança para o próximo passo em vez de repetir, e cada iteração gasta transição. (D) dez tentativas com intervalo constante piora o throttling da API de terceiros.

---

### Questão 29
O provisionamento cria 6 recursos: 4 são lançados em paralelo e, se 2 falharem, o time quer devolver os 4 já criados e registrar o erro para reprocessamento manual. Qual construção do Step Functions atende a esse fluxo?

A) Executar os 4 em sequência, com um Choice depois de cada um para decidir o próximo passo e a próxima região
B) Executar os 4 em paralelo dentro de um único Task, com Retry de 3 tentativas e alerta do CloudWatch
C) Executar os 4 em paralelo, usar Wait com Path sobre o resultado é um Catch que chama a compensação e o estado de falha
D) Executar os 4 em paralelo e confiar no retry do próprio serviço de provisionamento, sem compensar nem interceptar erro

**Resposta: C**
**Explicação:** (C) implementa o rollback: o Parallel devolve o resultado de cada branch, o Wait com ResultPath lê esse array, e o Catch no escopo do Parallel dispara a compensação quando qualquer branch falha, sem repetir os que deram certo. (A) sequencial aumenta o tempo total e o Choice não desfaz o que já foi criado. (B) Um único Task não expõe qual branch falhou nem compensa. (D) O retry do fornecedor cobre falha transitória e não devolve recurso criado.

---

### Questão 30
A função de enriquecimento consulta um sistema legado que aceita 250 requisições por segundo. A fila SQS recebe rajadas de 20.000 mensagens, e a Lambda está sem limite de concorrência, o que gera 4.000 throttles por minuto. Qual ajuste protege o legado e ainda esvazia a fila?

A) Aumentar a memória da função para 1.792 MB, para que cada execução processe mais mensagens por lote
B) Elevar o timeout para 900 segundos e confiar na concorrência padrão da conta para o pico
C) Habilitar batch de 10 mensagens no evento da fila e reduzir o tempo de execução para 5 segundos
D) Reservar concorrência de 250, com visibility timeout maior na fila e alarme de profundidade

**Resposta: D**
**Explicação:** (D) impõe o teto e ainda esvazia a fila: a concorrência reservada roda 250 execuções em paralelo, o excedente espera na fila e o legado deixa de receber rajada, com o alarme mostrando o acúmulo. (A) memória maior não cria paralelismo garantido. (B) timeout longo segura a slot por mais tempo e reduz ainda mais o throughput do legado. (C) batch de 10 corta invocações, mas não limita a concorrência nem o ritmo das chamadas.

---

### Questão 31
O portal interno chama um API Gateway com throttle de stage de 300 requisições por segundo e sofre com 80.000 requisições no pico. Os clientes recebem 429 e tentam de novo em laço, consumindo a cota até chegar na integração que consulta o DynamoDB. Qual arquitetura reduz o 429?

A) Elevar o throttle do stage para 1.000 requisições por segundo e habilitar cache no stage para as leituras repetidas
B) Manter o throttle em 300 e tornar o cliente resiliente, com espera exponencial e leitura do cabeçalho Retry-After
C) Distribuir a carga entre 2 API Gateways e balancear por registro ponderado no Route 53
D) Mover a integração para Lambda Function URLs e remover o API Gateway do caminho da aplicação

**Resposta: B**
**Explicação:** (B) é a correção do lado do cliente: o 429 traz Retry-After, e quem respeita a espera exponencial com jitter para de consumir cota em laço, deixando o throttle de stage virar controle de custo e não de disponibilidade. (A) 1.000 por segundo ainda fica longe das 80.000 requisições do pico. (C) dois stages têm throttle próprio e dobram a cota sem tratar a rajada. (D) Function URL não tem throttle nativo nem cache de stage.

---

### Questão 32
O app de um banco envia 1,2 milhão de push por semana para 340.000 dispositivos, e 62% das entregas são rejeitadas por token inválido. A empresa quer continuar notificando, limpar os tokens mortos e ter confirmação de entrega. Qual arquitetura atende?

A) Publicar em tópico SNS com entrega de mobile push e uma assinatura SQS para persistir a confirmação, com limpeza dos tokens rejeitados
B) Publicar em tópico SNS com mobile push e uma assinatura de e-mail, reenviando depois de 3 horas para o mesmo token
C) Chamar a API de push de cada sistema operacional a partir de uma única função Lambda, com retry interno
D) Publicar os eventos no EventBridge com destino de push e uma regra de agendamento para reenvio

**Resposta: A**
**Explicação:** (A) entrega as três coisas: o SNS faz fan-out, cada assinante recebe a cópia, e a assinatura SQS dá um registro consultável de cada entrega, o que permite remover os tokens com falha permanente. (B) reenviar para o mesmo token inválido não limpa o cadastro nem da confirmação. (C) fan-out manual não escala para 340.000 dispositivos e concentra o risco. (D) EventBridge não tem entrega de push nativa e depende de passar pelo tópico.

---

### Questão 33
Um consumidor recebe webhooks de cobrança do gateway, que reenvia o mesmo evento até 5 vezes, e cada tentativa hoje cria um registro duplicado no banco, o que gerou 900 cobranças a mais em 2 meses. Qual arquitetura torna o consumidor seguro sem depender do provedor?

A) Gravar o evento em uma tabela antes do processamento e apagar o registro se a mesma chave chegar em menos de 1 hora
B) Gravar a chave do evento com restrição de unicidade antes do efeito e responder sucesso quando a chave já existir
C) Descartar todo evento com data anterior a 15 minutos e aceitar sem registro o que chegar depois disso
D) Validar a assinatura do webhook com a chave pública do provedor e descartar o que não passar na verificação

**Resposta: B**
**Explicação:** (B) é o desenho seguro: a restrição de unicidade é o ponto de deduplicação, então a segunda entrega do mesmo evento colide e vira no-op, e apenas a primeira produz efeito no banco. (A) gravar antes e apagar depois cria janela de corrida e apaga histórico legítimo. (C) A janela de 15 minutos deixa passar as 5 tentativas e descarta entregas válidas. (D) assinatura prova autenticidade do remetente, não unicidade do evento.

---

### Questão 34
Uma função grava 900 arquivos por invocação e roda com timeout de 60 segundos. Em um pico, 12% das invocações foram cortadas com Task timed out, sem alteração de código, e os arquivos aparecem duplicados no destino. Qual leitura explica o que aconteceu?

A) O timeout da Lambda reprocessa a invocação por conta própria, e a duplicata vem do versionamento do bucket de destino
B) A duplicata vem da resposta lenta do serviço de destino, e a correção é aumentar o tamanho do lote
C) O evento reaparece porque não houve confirmação da mensagem a tempo, e a função deve elevar o timeout ou reduzir o lote
D) A função só pode duplicar se o produtor enviar o mesmo evento duas vezes, o que não foi observado no caso

**Resposta: C**
**Explicação:** (C) explica o fenômeno: quando a função é cortada o evento volta a aparecer na origem, e a gravação parcial da primeira tentativa somada a nova tentativa produz os dois conjuntos de arquivos. (A) O Lambda não reprocessa sozinho e o versionamento guarda versões, não cria duplicata. (B) A resposta do destino não cria o par, quem repete e a própria execução. (D) Um evento único gera duas execuções quando a primeira não conclui.

---

### Questão 35
Uma aplicação que processa 900 contratos em etapas ficou indisponível por seis horas em uma instância EC2. Nesse período, 2,4 milhões de mensagens se acumularam na fila. A empresa precisa retomar o processamento sem perder mensagens. Qual arquitetura atende a esse requisito?

A) Colocar a fila em modo de entrega exactly-once com ContentBasedDeduplication e aumentar o batch do consumidor para 20
B) Migrar o worker para Fargate com política de reinício não interrompida e manter a leitura direta da fila
C) Mover o processamento para uma Lambda com evento da fila, fila standard, DLQ e redrive de até 5 envios
D) Reduzir o volume com janela de 15 minutos e acumular o excedente em uma tabela de staging antes da fila

**Resposta: C**
**Explicação:** A função Lambda pode ampliar o processamento das mensagens acumuladas quando o serviço volta a operar. A fila de mensagens não processadas (DLQ) retém as que falham repetidamente e permite reprocessá-las. A tabela intermediária (D) ainda depende do consumidor original. A deduplicação (A) não resolve o acúmulo de mensagens. Reiniciar um único consumidor no Fargate (B) mantém um ponto único de falha.

---

### Questão 36
Um pipeline recebe 20.000 arquivos por hora de câmeras. Hoje cada upload dispara uma função que processa um arquivo e grava em disco temporário, e quando o S3 responde devagar a função estoura o timeout e o time perde arquivos. Qual arquitetura deixa o pipeline resiliente?

A) Ler a fila em uma Lambda com batch de 1 e timeout de 900 segundos, sem alteração de código
B) Trocar a fila por uma tabela no DynamoDB e fazer polling a cada 5 segundos para pegar os arquivos
C) Manter o evento da fila com batch de 10 e timeout de 900, deixando o processamento de um arquivo por vez
D) Manter a Lambda consumindo a fila com ReportBatchItemFailures, gravar direto no S3 com upload multipart

**Resposta: D**
**Explicação:** (D) fecha a perda de arquivo: com o relatório de falha por item só os arquivos que falharam voltam a fila, e o upload multipart no S3 tolera resposta lenta sem estourar o timeout de 60 segundos. (A) timeout de 900 segura a slot por mais tempo e multiplica o reprocessamento. (B) O DynamoDB não tem semântica de fila nem redrive nativo. (C) batch de 10 mantém o processamento um a um e reprocessa o lote inteiro a cada falha.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**

## DOMÍNIO 3: Design High-Performing Architectures (24%)

### Questão 37
Uma emissora guarda 900 TB de masters de vídeo que a edição consulta 3 vezes por ano, e o SLA de recuperação permite esperar até 1 hora, mas não 12 horas. Hoje tudo está em S3 Standard e a fatura de armazenamento é de USD 21.200 por mês. Qual classe de armazenamento atende ao SLA com o menor preço por GB?

A) S3 Glacier Deep Archive, com restore de 1 a 12 horas e o menor preço por GB do portfólio
B) S3 Glacier Flexible Retrieval, com restore em minutos e preço por GB abaixo do S3 Standard
C) S3 Glacier Instant Retrieval, com restore em milissegundos e preço por GB acima do Flexible
D) S3 Standard-Infrequent Access, com taxa por requisição e duração mínima de 30 dias por objeto

**Resposta: B**
**Explicação:** O SLA de 1 hora com 3 leituras por ano aponta para (B): Flexible é a classe mais barata que ainda devolve o objeto em minutos. (A) Deep Archive leva até 12 horas e quebra o prazo acordado com a edição. (C) Instant Retrieval também cumpre o SLA, mas custa mais por GB que Flexible e não se paga nesse padrão de acesso. (D) Standard-IA é mais cara que Flexible e ainda cobra 30 dias mínimos por objeto.

---

### Questão 38
Um cartório guarda 90 TB de contratos jurídicos lidos 2 vezes por mês por 30 usuários, e a empresa proíbe que um evento de perda de AZ apague o acervo. A conta paga hoje USD 2.120 por mês só com armazenamento em S3 Standard. Qual classe reduz a conta mantendo essa exigência de disponibilidade?

A) S3 Standard-Infrequent Access, que reduz o preço por GB e continua replicado dentro da região
B) S3 One Zone-Infrequent Access, com cópia manual por CRR para uma segunda região
C) S3 Glacier Instant Retrieval, que dispensa taxa de restore e custa menos que a classe padrão
D) S3 Standard em região única, porque a classe de acesso infrequente tem taxa de requisição

**Resposta: A**
**Explicação:** (A) acerta: Standard-IA reduz o preço por GB para acesso esporádico e segue sendo armazenamento de região, com dados replicados dentro dela, o que atende à exigência do acervo. (B) One Zone-IA perde tudo se a AZ cair, e a CRR leva apenas a versão atual. (C) Glacier Instant ainda cobra restore por GB e não serve a 2 leituras por mês. (D) Standard é a classe mais cara do bucket.

---

### Questão 39
Um data lake de IoT cresce 1,8 PB por ano: os 90 primeiros dias servem a análise diária, depois disso ninguém abre o dado, mas a norma do setor exige guardar 7 anos. O time quer automatizar a mudança de classe sem estimar o padrão de acesso. Qual política entrega isso?

A) Versionamento no bucket com expiração das versões não atuais aos 90 dias
B) Regra de Lifecycle que só expira aos 7 anos, sem transição entre classes
C) Regra de Lifecycle com transição para Glacier Deep Archive aos 90 dias e expiração aos 7 anos
D) Cópia noturna para um bucket de arquivamento na mesma região, sem regra de expiração

**Resposta: C**
**Explicação:** (C) acerta porque a regra de Lifecycle age pela idade do objeto, sem previsão: aos 90 dias o dado vai para a classe mais barata e aos 7 anos sai do bucket, automatizando as duas etapas da norma. (A) versionamento protege contra sobrescrita, mas mantém os bytes em Standard e não derruba o preço por GB. (B) sem transição, quase 7 anos de arquivo seguem no preço da classe padrão. (D) cópia dentro da região não muda a classe e não aplica a retenção.

---

### Questão 40
Um pipeline de ML sobrescreve 40 TB por dia de partições e liga o versionamento há 8 meses; o bucket chegou a 210 TB, dos quais só 26 TB são versão atual. O requisito é recuperar qualquer dia dos últimos 30 dias. Qual mudança mantém a garantia e aproxima o armazenamento do volume real?

A) Mover as versões antigas para outro bucket com S3 Batch Operations, sem mudar a retenção
B) Desligar o versionamento e gravar cada dia em um prefixo novo, aceitando perder a sobrescrita
C) Reduzir o bucket para 30 TB e reescrever as partições comprimidas com gzip
D) Regra de Lifecycle que expira versões não atuais e delete markers 30 dias após a criação

**Resposta: D**
**Explicação:** (D) acerta: apagar um objeto não devolve espaço, cada sobrescrita deixa uma versão antiga ocupando bytes, e a expiração de versões não atuais e de delete markers aos 30 dias devolve o bucket ao tamanho da versão atual sem furar a janela pedida. (A) mover para outro bucket mantém os 184 TB ocupados e ainda paga a cópia. (B) sem versionamento, o erro de sobrescrita vira perda definitiva. (C) gzip não apaga versão existente.

---

### Questão 41
Uma seguradora guarda o arquivo de apólices em São Paulo e precisa de cópia recuperável em 12 horas na região de Ohio, sem que um DELETE errado na origem apague a réplica. A política de residência permite espelhar o acervo brasileiro nos EUA, mas proíbe enviar contratos de clientes ingleses para o Brasil. Qual arquitetura atende aos dois requisitos?

A) CRR com delete marker replication desativado e replication time control de 15 minutos
B) SRR entre dois buckets da região de São Paulo, separados por prefixo de cliente
C) CRR nos dois sentidos entre São Paulo e Ohio, com delete replication ativado
D) Backup manual diário, copiando para Ohio apenas os objetos alterados no dia

**Resposta: A**
**Explicação:** (A) acerta: a CRR replica a versão atual para a outra região em 15 minutos e, com o delete marker replication desativado, a réplica ignora exclusões da origem; Ohio recebe só o acervo brasileiro, o que respeita a residência. (B) SRR fica na mesma região e não serve de recuperação de desastre. (C) em dois sentidos, Ohio replicaria de volta para o Brasil. (D) backup de 24 h não entrega o RPO de 12 h.

---

### Questão 42
Um portal de notícias entrega 2,4 TB por mês de áudio e imagem a partir de um bucket privado, com Block Public Access ativo, e o time não pode expor os arquivos pela URL do S3. Qual configuração leva esse tráfego pelo CloudFront com o bucket fechado?

A) Tornar o bucket public-read e usar a URL https do próprio objeto como origem
B) Origin Access Control, com a distribuição assinado as requisições do bucket privado
C) Origin Access Identity, apoiada em ACL pública no objeto é validada a cada GET
D) Route 53 com alias para o endpoint regional do bucket, sem distribuição no caminho

**Resposta: B**
**Explicação:** (B) acerta porque o OAC é o mecanismo atual para o CloudFront falar com bucket privado: a distribuição assina a requisição e o bucket continua fechado pelo Block Public Access. (A) abrir o bucket entrega a URL do S3 a qualquer um e quebra o controle de acesso. (C) A OAI é o recurso legado, apoiado em ACL, que vem desabilitado em contas novas. (D) O alias do Route 53 resolve o nome, mas não entrega conteúdo com controle de acesso do edge.

---

### Questão 43
Uma loja troca as fotos de 12.000 produtos sempre no mesmo caminho /img/produto.jpg, e o TTL padrão da distribuição é de 24 horas. O marketing publica todo dia e espera a troca visível em minutos, sem inflar a fatura. Qual opção entrega os dois requisitos?

A) Invalidar /* a cada publicação, aceitando a cobrança por caminho inválido
B) Reduzir o TTL padrão da distribuição para 60 segundos no mesmo caminho
C) Versionar o nome do objeto e invalidar apenas o path pattern da versão nova
D) Desativar a distribuição e responder pelo endpoint do bucket com TTL 0

**Resposta: C**
**Explicação:** (C) acerta: com o nome versionado o edge busca uma chave nova, e a invalidação por path pattern custa um único caminho por publicação em vez de varrer o catálogo inteiro, enquanto o TTL longo continua valendo. (A) invalidação é cobrada por caminho e o catálogo completo pesa na fatura. (B) TTL de 60 s multiplica as requisições ao S3 sem necessidade. (D) sem CloudFront não existe cache de borda.

---

### Questão 44
Um e-commerce monta a resposta HTML por usuário logado, com nome, carrinho e cupom no corpo da página. A distribuição hoje serve a rota /checkout com TTL de 600 segundos e dois clientes relataram ver o carrinho de outra pessoa. Qual ajuste corrige o problema sem perder o ganho do cache?

A) Manter o TTL de 600 s na rota dinâmica e separar o cache pelo cabeçalho de cookie do usuário
B) Reduzir o TTL de /checkout para 30 segundos e manter max-age alto em /static
C) Acrescentar um hash do usuário na URL da página e manter o TTL de 600 segundos
D) Servir a resposta dinâmica sem cache no edge e aplicar max-age longo apenas em /static

**Resposta: D**
**Explicação:** (D) acerta: conteúdo que muda por usuário não pode ficar em cache de borda, então /checkout passa a vir direto da origem, enquanto /static é imutável e aproveita o max-age longo, o que preserva o ganho no tráfego que domina. (A) O edge não varia o cache por cookie, então o carrinho alheio continua sendo servido. (B) 30 s ainda entrega a versão de outro usuário na janela. (C) hash na URL não diferencia dois acessos do mesmo usuário.

---

### Questão 45
Um aplicativo de música roda em uma única distribuição criada em us-east-1, e 74% das 2,6 milhões de requisições vem do Brasil, com p95 de primeiro byte em 1,7 s e taxa de acerto de cache de 41%. Qual ação age na causa dessa latência?

A) Aumentar o número de origins e o keep-alive do ALB que fica atrás da distribuição
B) Implantar uma segunda distribuição em São Paulo e rotear por geolocation no Route 53
C) Elevar o TTL padrão de 24 horas para 30 dias, para aumentar a taxa de acerto
D) Habilitar o S3 Transfer Acceleration no bucket de origem da distribuição

**Resposta: B**
**Explicação:** (B) acerta: um edge mais próximo do usuário encurta o caminho até o cache, e o roteamento por geolocation do Route 53 escolhe a distribuição certa para cada origem da requisição, o que derruba o p95 sem depender de acertar mais cache. (A) otimiza a origem, chamada só nos cache miss. (C) TTL longo piora a propagação e não muda a latência física. (D) Transfer Acceleration afeta envio ao S3, não a entrega ao usuário final.

---

### Questão 46
Uma plataforma de relatórios vende arquivos privados que vivem em bucket com Block Public Access. O link de download precisa expirar em 10 minutos, valer para um único objeto e ser emitido pelo backend a cada compra. Qual distribuição atende a esse contrato?

A) Assinar cookies personalizados no CloudFront e repassar o link sem parâmetro na URL
B) Habilitar OAC no CloudFront e entregar ao cliente uma presigned URL emitida pelo S3
C) Gerar signed URL com política personalizada no CloudFront, com expiração de 10 minutos
D) Colocar o bucket como origem pública e assinar a chave do objeto com a data de fim

**Resposta: C**
**Explicação:** (C) acerta: a signed URL carrega na própria URL a política que restringe o acesso a um objeto e o vencimento, que é exatamente o contrato de um link por compra, sem afrouxar a política do bucket. (A) cookie assinado é a via para vários arquivos restritos e depende de o cliente aceitá-lo. (B) presigned URL é válida, mas a assinatura e do S3 e não responde a mudança de regra no edge. (D) origem pública contraria a exigência do bucket fechado.

---

### Questão 47
Uma fabrica em Campinas envia 900 GB por noite de arquivos de vídeo para um bucket em us-east-1 por um link contratado de 60 Mbps. Cada upload começado as 2h só termina perto das 11h, e a montagem do dia seguinte atrasa por causa disso. Qual opção encurta o envio sem reescrever a aplicação?

A) Habilitar o S3 Transfer Acceleration no bucket e manter o código de PUT existente
B) Contratar link de 1 Gbps e manter o envio sequencial em um único PUT
C) Gravar os arquivos em EBS com 4.000 MB/s de throughput na instância de upload
D) Criar um bucket em São Paulo e configurar CRR para popular o bucket de origem

**Resposta: A**
**Explicação:** (A) acerta: o Transfer Acceleration entrega o upload ao edge mais próximo e roteia pela rede interna da AWS, o que vence a rota pública de milhares de quilômetros sem mudança no código do PUT. (B) depender de link novo não resolve dentro do contrato de banda já contratado. (C) EBS é um volume anexado e não recebe PUT remoto. (D) CRR cria uma segunda cópia e cobra transferência entre regiões.

---

### Questão 48
Um estúdio de montagem tem 400 máquinas Linux acessando o mesmo acervo de 9 milhões de arquivos pequenos por NFSv4.1, e o time não pode instalar cliente novo em nenhuma delas. Qual serviço atende sem mudar protocolo nem sistema operacional das máquinas?

A) EBS io2 com multi-attach, montado como sistema de arquivos nas 400 máquinas
B) FSx for Windows File Server, com unidade SMB mapeada por letra de drive
C) FSx for Lustre, com o cliente próprio de Lustre instalado nas 400 máquinas
D) EFS com NFSv4.1, montado nas 400 máquinas é dimensionado elasticamente

**Resposta: D**
**Explicação:** (D) acerta: o EFS entrega sistema de arquivos POSIX distribuído por NFSv4.1, monta nas 400 máquinas sem instalar nada e cresce elasticamente para 9 milhões de arquivos pequenos. (A) multi-attach entrega bloco, não caminho de arquivo, e o volume fica preso a uma AZ. (B) SMB e Windows, o que contraria o SO do acervo. (C) Lustre exige cliente próprio e foi desenhado para HPC com capacidade provisionada.

---

### Questão 49
Um editor de vídeo abre um projeto de 320 GB, salta para o meio do arquivo a cada 20 segundos, grava por 2 horas e precisa encontrar o projeto intacto depois de reiniciar a máquina. O time não pode mudar o software. Qual armazenamento atende ao cenário?

A) S3 Standard com GET por faixa, regravando o objeto inteiro a cada salvamento
B) S3 Glacier Flexible Retrieval, que devolve o projeto completo em minutos
C) EBS gp3 Attached a instância, na mesma família, sem alteração no software
D) Instance store NVMe da família i3, com checkpoint do projeto a cada 20 segundos

**Resposta: C**
**Explicação:** (C) acerta: o cenário envolve escrita aleatória com sobrescrita parcial, que é o que o EBS entrega, e o conteúdo sobrevive ao reinício porque o volume permanece Attached a instância. (A) objeto no S3 é imutável, então cada gravação exigiria regravar 320 GB e o GET por faixa só lê. (B) Glacier e classe de arquivo, com restore em minutos e taxa por GB recuperado. (D) instance store é efêmero, e um checkpoint de 20 s não cobre a perda do arquivo.

---

### Questão 50
Uma governança de vídeo envia arquivos de 1,4 TB pela internet, e a conexão da filial cai em média 3 vezes por upload, obrigando o time a recomeçar do zero. O PUT único é barrado pelo limite de 5 GB por operação do S3. Qual mecanismo entrega o objeto completo e recuperável?

A) Comprimir o arquivo com gzip antes do PUT único, até ficar abaixo de 5 GB
B) Multipart upload com partes de 200 MB, reenviando apenas as partes interrompidas
C) PUT único em Glacier Flexible Retrieval, que aceita até 4,5 TB por operação
D) Gravar o arquivo em EBS e gerar um snapshot como se fosse o objeto final

**Resposta: B**
**Explicação:** (B) acerta: o multipart upload aceita até 5 TB, fatia o arquivo e reenvia apenas a parte que caiu, o que resolve ao mesmo tempo o limite de tamanho e a perda de progresso sem trocar o destino. (A) compressão não cabe em vídeo e não sobrevive a queda de link. (C) Glacier e classe de armazenamento, e o PUT continua sujeito ao mesmo limite de tamanho. (D) snapshot de EBS não é objeto de S3 e não serve a quem baixa pela internet.

---

### Questão 51
Aplicação de BI consulta 4 arquivos de 2 GB por consulta, 800 vezes por dia, e hoje baixa os 2 GB inteiros para filtrar 2% das colunas em memória. O time não pode contratar data warehouse nem trocar a linguagem do serviço. Qual opção corta o tráfego de saída sem montar infraestrutura?

A) S3 Select, com expressão SQL e serialização de saída em CSV
B) S3 Batch Operations, copiando os arquivos para a região de quem consulta
C) Range GET do primeiro e do último trecho do objeto, filtrando o miolo no cliente
D) Glue Data Catalog, criando tabela externa com consulta por motor gerenciado

**Resposta: A**
**Explicação:** (A) acerta: o S3 Select empurra a expressão de filtro para o S3, que devolve apenas as colunas pedidas, derrubando a saída de 2 GB para poucos MB por consulta sem cluster e sem mudança de linguagem. (B) S3 Batch Operations automatiza COPY e outras ações em lote, não filtra leitura. (C) sem índice, o miolo do arquivo é justamente onde está o dado consultado. (D) Glue cria o catálogo, mas a consulta roda em um motor que a empresa teria de operar.

---

### Questão 52
A API de catálogo responde 1.400 leituras por segundo no pico e 98% delas repetem os 40 itens mais vistos, com capacidade da tabela hoje travada. O orçamento não permite aumentar a capacidade provisionada. Qual camada entrega o tráfego repetido sem crescer a tabela?

A) Provisionar o dobro de capacidade de leitura, elevando a despesa fixa do mês
B) Criar um segundo índice global por categoria, distribuindo as leituras da busca
C) Migrar a tabela para Aurora Serverless v2, que faz cache de leitura embutido
D) ElastiCache for Redis em cluster mode, como cache read-through na frente da tabela

**Resposta: D**
**Explicação:** (D) acerta: 98% de repetição é o caso em que cache read-through na frente do DynamoDB resolve, com resposta em microssegundos e sem consumir capacidade nova a cada pico. (A) capacidade dobra a despesa fixa da tabela e não remove a latência da origem. (B) índice global consome capacidade de leitura e escrita, e não é cache. (C) Aurora e relacional e trocar de engine não cabe no requisito.

---

## DOMÍNIO 4: Design Cost-Optimized Architectures (20%)

### Questão 53
Uma plataforma de relatórios baixa 6 TB por mês da aplicação para clientes na internet e recebe 9 TB de upload de terceiros na mesma conta. O time monta a fatura assumindo que 100 GB por mês são grátis e que entrada e saída usam a mesma tarifa. Qual leitura do modelo de preço está correta?

A) Os 100 GB do Free Tier cobrem 100 GB de entrada e 100 GB de saída, zerando 200 GB do mês
B) A entrada de dados é grátis e os 100 GB do Free Tier valem apenas para transferência de saída
C) O tráfego entre o ALB e as instâncias na mesma região é a única faixa isenta da fatura
D) A saída fica grátis quando o tráfego passa por CloudFront, porque a AWS assume a tarifa

**Resposta: B**
**Explicação:** (B) acerta: a AWS não cobra pelo que entra na conta, e o crédito de 100 GB do Free Tier e de saída para a internet, o que mantém os 9 TB de upload fora da fatura e deixa os 5,9 TB de download no preço cheio. (A) trata os dois sentidos como se tivessem a mesma tarifa. (C) tráfego entre recursos da própria conta é cobrado quando atravessa AZ, mas não é o item medido. (D) CloudFront não torna a saída gratuita.

---

### Questão 54
Um arquivo histórico de 300 TB perde 40 TB por semana e hoje é copiado inteiro para Ohio por um job semanal, custando USD 6.100 por mês de transferência entre regiões. A exigência é ter a versão de até 2 dias atrás disponível no destino. Qual ação mantém o RPO e derruba a tarifa?

A) Habilitar CRR com filtro de prefixo, que replica apenas os 40 TB alterados por semana
B) Manter o job semanal e aumentar a retenção do bucket de origem para 7 anos
C) Replicar o bucket dentro da própria região de São Paulo, usando SRR
D) Replicar as versões não atuais para a mesma classe em Ohio, antecipar a economia

**Resposta: A**
**Explicação:** (A) acerta: a CRR envia apenas o que mudou, 40 TB por semana em vez dos 300 TB que o job leva, e a versão de até 2 dias atrás continua disponível em Ohio, o que preserva o RPO exigido. (B) repetir a cópia semanal mantém os 6.100 e ainda aumenta a retenção. (C) SRR deixa a cópia em São Paulo, o que elimina a tarifa mas quebra o requisito de recuperação em outra região. (D) replicar versões não atuais multiplica o tráfego sem servir ao RPO.

---

### Questão 55
Um portal de notícias entrega 180 requisições de estático por visita e 450 mil visitas por mês, com os 40 GB de assets em um bucket S3 privado. A fatura de requisições do S3 passou de USD 2.900 e o cache na borda responde por menos de 30% das visitas. Qual mudança age na causa desse custo?

A) Aumentar o cache de instância das máquinas que servem os arquivos estáticos
B) Gravar os 40 GB em EBS e servi-los pelo ALB, evitando o acesso ao S3
C) Habilitar Lifecycle movendo os assets para Glacier Instant Retrieval após 30 dias
D) Servir os assets por uma distribuição CloudFront, elevando a taxa de acerto do cache

**Resposta: D**
**Explicação:** (D) acerta: o S3 cobra por requisição, e 81 milhões de GET de arquivos pequenos dominam a fatura; resolver no edge corta a requisição de origem e a saída de dados na maioria das 450 mil visitas. (A) cache de instância não evita a chamada ao S3 sempre que o arquivo muda. (B) EBS exige replicar os 40 GB e não serve o componente estático do portal. (C) Glacier Instant tem taxa de restore e não serve entrega de conteúdo quente.

---

### Questão 56
Um escritório de advocacia guarda 420 TB de contratos em S3 Standard a USD 9.660 por mês, lidos 2 vezes por ano por 30 pessoas, e o compromisso com o cliente e recuperar o documento em até 1 hora. Qual classe entrega o menor preço por TB dentro desse acordo?

A) S3 Standard-Infrequent Access, que reduz o preço por GB e não cobra taxa de restore
B) S3 One Zone-Infrequent Access, a mais barata entre as classes de acesso infrequente
C) S3 Glacier Flexible Retrieval, com restore em minutos e o menor preço dentro do prazo
D) S3 Glacier Deep Archive, com o menor preço por GB e restore de 1 a 12 horas

**Resposta: C**
**Explicação:** (C) acerta: com 2 leituras por ano, a Glacier Flexible entrega o menor preço por GB entre as classes que devolvem o objeto em minutos, o que cabe no acordo de 1 hora com o cliente. (A) Standard-IA é mais cara que Flexible nesse volume de leitura e ainda tem 30 dias mínimos por objeto. (B) One Zone-IA perde o acervo se a AZ cair, o que não se aceita em guarda de contrato. (D) Deep Archive pode levar 12 horas e viola o prazo acordado.

---

### Questão 57
Um arquivo histórico arquivou 100 TB em Glacier Flexible e, 60 dias depois, um auditor exigiu a restauração de 8 TB; em seguida a área jurídica mandou apagar o lote por decisão judicial. Qual cobrança aparece na fatura e por que ela aparece?

A) Taxa por requisição de DELETE, cobrada sobre cada objeto apagado do lote
B) Duração mínima de 90 dias, cobrada sobre os 100 TB removidos no dia 60
C) Taxa de restore antecipado, cobrada sobre os 8 TB recuperados antes do prazo
D) Transferência de saída dos 8 TB restaurados da região do arquivo para a região de origem

**Resposta: B**
**Explicação:** (B) acerta: a Glacier Flexible cobra no mínimo 90 dias de armazenamento, e a remoção no dia 60 gera cobrança proporcional pelos 30 dias restantes sobre os 100 TB, mesmo com o dado apagado. (A) O S3 não cobra por DELETE. (C) não existe taxa de restore antecipado, o restore é cobrado por GB recuperado. (D) restaurar dentro da mesma região não gera transferência de saída, e o restore não sai do bucket.

---

### Questão 58
Um data lake de 1,2 PB recebe 96.000 arquivos de 1 KB por hora, e a regra de Lifecycle transiciona tudo para Deep Archive 40 dias depois e expira aos 1.000 dias. A fatura de transição chegou a USD 1.400 por mês e o arquivo é lido 2 vezes por ano. Qual mudança mexe na causa do custo?

A) Compactar os arquivos de 1 KB em arquivos horários únicos antes da transição
B) Mover a primeira transição de 40 para 180 dias, reduzindo a repetição das transições
C) Expirar os objetos aos 90 dias em vez de 1.000 dias, reduzindo os bytes guardados
D) Trocar o destino da transição para One Zone-IA, que tem taxa menor por requisição

**Resposta: A**
**Explicação:** (A) acerta: a transição é cobrada por lote de 1.000 objetos, então 96.000 arquivos de 1 KB por hora geram 100x mais requests que 960 arquivos horários com o mesmo byte total, e o custo por objeto domina a fatura. (B) mudar a data não reduz o número de transições, só o momento delas. (C) expirar aos 90 dias viola a retenção de 7 anos do arquivo. (D) One Zone-IA custa mais por GB e não muda a tarifa de request.

---

### Questão 59
Uma empresa tem 300 TB em S3 Standard: 10% dos objetos são lidos todo dia, 25% uma vez por mês e 65% nunca foram abertos depois do upload. não existe previsão confiável de acesso e o orçamento não comporta erro de classe. Qual configuração entrega o menor custo esperado?

A) Regra de Lifecycle que leva tudo para Glacier Deep Archive 30 dias após o upload
B) Regra de Lifecycle que leva tudo para Glacier Flexible aos 90 dias, cobrando restore
C) S3 Intelligent-Tiering, que classifica por objeto e cobra taxa por GB monitorado
D) Manter os 300 TB em S3 Standard e revisar a classe manualmente a cada trimestre

**Resposta: C**
**Explicação:** (C) acerta: com três padrões de acesso ao mesmo tempo, o Intelligent-Tiering classifica cada objeto e cobra só a taxa de monitoramento, evitando o restore caro de dado quente e o preço de Standard em dado morto. (A) Deep Archive aos 30 dias penaliza os 10% lidos todo dia com restore de até 12 horas. (B) Flexible aos 90 dias cobra restore por leitura e tem 90 dias mínimos. (D) Standard mantém o preço cheio do dado morto.

---

### Questão 60
Um processador de pedidos trabalha com fila FIFO e hoje envia 80 milhões de mensagens por dia, uma por chamada, e cada uma gera 1 SendMessage, 1 ReceiveMessage e 1 DeleteMessage. A fatura de SQS chegou a USD 3.600 por mês e a ordem tem de ser mantida. Qual mudança corta a despesa?

A) Trocar a fila FIFO por uma standard, que cobra menos por requisição
B) Provisionar capacidade fixa de mensagens por segundo, pagando por hora reservada
C) Aumentar a retenção da mensagem para 14 dias, reduzindo as chamadas de receive
D) Enviar e receber em lote de 10 mensagens por chamada, com long polling no consumidor

**Resposta: D**
**Explicação:** (D) acerta: o SQS cobra por requisição e não por mensagem, então agrupar 10 mensagens em uma chamada de envio e uma de recebimento divide por dez o número de requisições, e o long polling elimina os receives vazios. (A) A standard perde a ordem e a entrega exatamente uma vez, que são os requisitos. (B) SQS é serverless e não tem modo de capacidade reservada. (C) retenção maior não elimina nenhuma chamada.

---

### Questão 61
Uma tabela de pedidos opera com 900 RCU e 200 WCU estáveis 20 horas por dia, gasta USD 1.450 só de capacidade no mês e sofre picos de 6x nas 3 horas de campanha, com throttle no pico. O time não quer derrubar a aplicação nem perder o desconto do horário estável. Qual arranjo mantém o desempenho nos dois momentos?

A) On-demand desde o primeiro dia, pagando por cada leitura e escrita consumida
B) Provisioned em 6.000 RCU fixas, cobrindo a campanha todos os dias do mês
C) Provisioned no patamar atual, com retry exponencial no SDK e sem mexer no auto scaling
D) Provisioned com auto scaling e scheduled scaling, subindo no início da campanha

**Resposta: D**
**Explicação:** (D) acerta: scheduled scaling antecipa a capacidade da campanha, que tem horário marcado, e o auto scaling reage ao resto, então o pico de 6x é coberto sem throttling e sem pagar 6.000 RCU o dia inteiro. (A) on-demand cobra por request e joga fora o desconto do horário estável. (B) 6.000 RCU todos os dias custa quase 6 vezes mais pelo que só acontece em 3 horas. (C) retry mantém o throttle, porque o gargalo é a capacidade.

---

### Questão 62
O catálogo de uma loja gera 120 milhões de leituras por mês de itens de 4 KB, e 98% delas vão para a busca, que tolera 5 minutos de atraso; o checkout exige leitura consistente. Qual combinação entrega o menor custo mantendo a exigência do checkout?

A) Leitura eventualmente consistente na busca e consistência forte apenas no checkout
B) Um segundo índice global por filtro de busca, reduzindo a consistência necessária
C) Leitura transacional em todas as consultas, garantindo a mesma visão do carrinho
D) Tabela em on-demand, que cobra menos por leitura do que o modo provisionado

**Resposta: A**
**Explicação:** (A) acerta: a leitura eventualmente consistente custa metade da unidade de leitura da consistente, e o índice da busca só aceita esse tipo, então 98% do volume cai pela metade sem tocar no checkout, que permanece forte. (B) cada índice global duplica a escrita e consome capacidade de escrita. (C) leitura transacional custa o dobro e não é necessária na busca. (D) on-demand muda a cobrança da capacidade, não o preço da leitura.

---

### Questão 63
Um aplicativo móvel já publicado em loja chama uma REST API do API Gateway 1,2 bilhão de vezes por mês, e o time não pode publicar versão nova do cliente por 6 meses. A fatura de chamadas chegou a USD 1.500 e 4 das 5 rotas devolvem o mesmo JSON do dia. Qual ação mantém o cliente antigo e derruba a chamada?

A) Habilitar cache de resposta no stage, com TTL de 300 segundos nas cinco rotas
B) Consolidar as 4 rotas de catálogo em uma única, com filtro por query string
C) Colocar WAF na frente da API, filtrando as requisições repetidas por IP de origem
D) Migrar a REST API para HTTP API, que tem tarifa menor por chamada

**Resposta: D**
**Explicação:** (D) acerta: o aplicativo continua chamando a mesma URL e pode ser apontado para a nova API, e a HTTP API cobra menos por chamada que a REST, o que derruba a despesa em 1,2 bilhão de requisições. (A) cache de stage não vale para resposta que varia por usuário autenticado. (B) consolidar rotas exige mudança no cliente, proibida pelo enunciado por 6 meses. (C) WAF bloqueia tráfego, não elimina chamada de API.

---

### Questão 64
Sessenta microservices em subnets privadas falam com S3, DynamoDB, Bedrock, SageMaker e Secrets Manager, e a equipe criou um endpoint de interface para cada um dos 12 serviços em 3 AZs, gastando USD 260 só de horas de endpoint. Qual arranjo entrega a mesma rota privada pelo menor custo?

A) Manter os 12 endpoints de interface e apontar as 3 AZs para um endpoint só
B) Trocar todos por NAT Gateway nas 3 AZs, pagando por hora e por GB processado
C) Usar endpoint de gateway para S3 e DynamoDB e interface só nos serviços sem rota
D) Mover as 60 microservices para subnets públicas e remover todos os endpoints

**Resposta: C**
**Explicação:** (C) acerta: o endpoint do tipo gateway, usado por S3 e DynamoDB, não cobra por hora, e os serviços que não tem rota de gateway ficam com endpoint de interface nos 2 casos restantes, derrubando as 36 horas de endpoint do mês. (A) Um endpoint por serviço continua custando hora em cada AZ. (B) NAT Gateway cobra por hora e por GB e reintroduz a saída para internet. (D) subnets públicas tiram o controle de saída e não reduzem tarifa de endpoint.

---

### Questão 65
Um bucket com versionamento guarda 3 TB, e o cliente mandou apagar 900 GB de objetos antigos que não serão mais usados. A jurídica também exigiu uma cópia idêntica de 200 GB na conta de um parceiro. Qual leitura do preço do S3 está correta?

A) O S3 cobra por DELETE e por COPY, e as versões antigas deixam de contar no armazenamento
B) DELETE não é cobrado, mas todo COPY conta como transferência e o versioning segura o espaço
C) DELETE e COPY são gratuitos, e a única tarifa da conta e a saída para a internet
D) COPY entre contas não gera tarifa, e a cobrança aparece apenas em outra região

**Resposta: B**
**Explicação:** (B) acerta: o S3 não cobra por apagar versão nem por remover delete marker, então o DELETE do cliente sai de graça; já o COPY de 200 GB para a conta do parceiro é cobrado como transferência de dados, e o versioning só libera o espaço quando as versões expiram. (A) inverte as duas cobranças. (C) ignora a transferência gerada pelo COPY. (D) não existe isenção por conta: o que define a tarifa e a região de origem e o destino dos dados.

---

**Pontuação para aprovação: 720/1000 (pontuação escalada) - aproximadamente 72% de acertos**
