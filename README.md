# Simulab

Aplicativo estático de simulados AWS para CLF-C02 e SAA-C03. O catálogo, o cronômetro, a correção e a revisão funcionam no dispositivo. O fluxo atual dispensa login, servidor de aplicação, banco de dados e variáveis de ambiente.

## Desenvolvimento

Na raiz do repositório, com Node.js e npm instalados, execute

```sh
npm --prefix apps/app ci
npm start
```

Abra [localhost:8082](http://localhost:8082). Para validar os tipos, execute `npm --prefix apps/app run typecheck`.

## Publicação

O [Simulab no GitHub Pages](https://nathanzd.github.io/simulab/) é atualizado pelo workflow **Publicar Simulab** a cada envio para `main`. O workflow testa o conteúdo e a importação, verifica os tipos e publica apenas o diretório estático. O caminho do site vem da configuração do Pages.

Para reproduzir a exportação do GitHub Pages em PowerShell, execute `$env:SIMULAB_BASE_URL='/simulab'` antes de `npm run build`. Depois, use `Remove-Item Env:SIMULAB_BASE_URL` para voltar ao caminho padrão de desenvolvimento.

Execute `npm run build` na raiz. Publique somente `apps/app/dist/` em uma hospedagem estática com URLs sem extensão, que sirva `/simulados.html` ao acessar `/simulados` e faça o mesmo para as rotas de prática. Os arquivos do backend anterior em `apps/api` não fazem parte da publicação.

## Conteúdo e avaliação

Edite as fontes Markdown em `Simulados_AWS_CCP` e `Simulados_AWS_SAA` e execute `npm run convert` para atualizar os JSON. A conversão reorganiza as alternativas e ajusta as letras citadas entre parênteses nas justificativas. Os comandos de desenvolvimento e exportação executam `scripts/catalogo.mjs` para validar e reunir os arquivos. Reinicie o servidor após alterar as questões.

Cada acerto vale um ponto. O percentual considera todas as questões, inclusive as que ficaram em branco. A revisão mostra a resposta correta e a explicação do arquivo local. Esse percentual não corresponde à nota oficial da AWS. Os gabaritos são públicos no bundle do navegador.

O progresso em andamento fica no armazenamento local do navegador ou aplicativo. O cronômetro continua enquanto a página está fechada. Ao finalizar, o progresso é removido e o resultado fica disponível na tela de revisão até sair ou refazer o simulado.

## Simulados pessoais

Abra **Simulados → Importar simulado JSON**. Escolha um arquivo ou cole o JSON e selecione **Validar JSON**. Confira a prévia e use **Salvar e abrir simulado**. Para criar um arquivo, copie as [instruções para IA](docs/prompt-simulab.txt) ou use o [modelo JSON](apps/app/src/lib/modelo.json). Revise a exatidão das respostas geradas antes de estudar.

Cada arquivo representa uma prova com 1 a 200 questões de escolha única, 2 a 6 alternativas por questão, tempo sugerido de 1 a 600 minutos e tamanho máximo de 1 MiB. Os simulados aparecem em **Meus simulados**. Reimportar o mesmo conteúdo abre a prova existente. Alterar o conteúdo cria uma nova cópia, preservando a anterior. Não há sincronização entre dispositivos. Excluir uma prova também remove o seu progresso. Guarde o JSON original para recuperar a prova caso os dados locais sejam apagados.

Para validar o importador, use Node.js 22.14 ou posterior e execute `node --experimental-strip-types --test apps/app/importacao.test.mjs`. Os testes de conversão são executados com `npm test`.
