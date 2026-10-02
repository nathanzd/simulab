# Plano de Estudo - SAA-C03 (baseado no Simulado 01)

## Resultado parcial: 27/37 acertos (~73%)
- Dominio 1 (Security): 7 erros -> foco principal
- Dominio 2 (Resilience): 2 erros
- Dominio 3 (Performance): 1 erro

---

## Dia 1 - Seguranca: Controle de Acesso S3
- [ ] S3 cross-account: bucket policy (conta dona) + IAM policy (conta destino)
- [ ] Diferenca: bucket policy vs IAM policy vs ACL
- [ ] Pratica: refazer Questao 01 e 19

## Dia 2 - Seguranca: Servicos de protecao
- [ ] WAF (camada 7, SQLi/XSS) vs Shield (DDoS) vs Network Firewall
- [ ] GuardDuty (ameacas) vs Macie (dados sensiveis) vs Detective (investigacao)
- [ ] Pratica: refazer Questao 03, 09 e 10

## Dia 3 - Seguranca: Criptografia e identidade
- [ ] Secrets Manager (rotacao) vs KMS (chaves) vs Parameter Store vs CloudHSM (HSM dedicado)
- [ ] KMS vs CloudHSM: quem controla as chaves
- [ ] Pratica: refazer Questao 04, 05 e 14

## Dia 4 - Seguranca: Rede
- [ ] Security Group (stateful, instancia) vs NACL (stateless, sub-rede)
- [ ] VPC Endpoint (gateway vs interface) - acesso privado sem internet
- [ ] Pratica: refazer Questao 06, 07 e 17

## Dia 5 - Resiliencia
- [ ] Estrategias de DR: Backup/Restore -> Pilot Light -> Warm Standby -> Multi-site
- [ ] Elastic Beanstalk: All at once, Rolling, Rolling with additional batch, Immutable
- [ ] Pratica: refazer Questao 27 e 36

## Dia 6 - Performance
- [ ] Familias EC2: R (memoria), C (CPU), M (geral), I (storage/instance store), G (GPU), T (burst)
- [ ] Pratica: refazer Questao 37 e 50

## Dia 7 - Validacao
- [ ] Refazer as 10 questoes erradas sem olhar o gabarito
- [ ] Fazer o Simulado 02 completo (65 questoes, 130 min)

---

## Revisao rapida (macetes)

| Servico | Funcao |
|---------|--------|
| WAF | Firewall de aplicacao web (L7) |
| Shield Advanced | Protecao DDoS |
| Macie | Descobre dados sensiveis no S3 |
| GuardDuty | Detecta ameacas na conta (ML) |
| Secrets Manager | Segredos com rotacao automatica |
| KMS | Gerenciamento de chaves |
| CloudHSM | HSM dedicado, cliente controla chaves |
| Security Group | Stateful, nivel de instancia |
| NACL | Stateless, nivel de sub-rede |
| VPC Endpoint | Acesso privado a servicos AWS |
| Pilot Light | DR com componentes minimos prontos |
| Immutable deploy | Novas instancias + troca de trafego sem downtime |
| R5 | Otimizada para memoria |
