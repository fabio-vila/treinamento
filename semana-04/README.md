# Semana 4: projeto real e agente de código (11 a 15/01)

**Entrega:**

1. a lista em Vue publicada no GitHub Pages;
2. uma tela de cadastro com busca de CEP, feita com o agente de código e revisada;
3. a explicação de um projeto open source e 3 tarefas pequenas propostas para ele.

A ideia da semana: você vai passar a maior parte do tempo **lendo** código que outras pessoas escreveram
e trabalhando junto com um agente de código, que é como o dia a dia de desenvolvimento funciona hoje.

## Segunda, 11/01: publicar e ler código

**Exercício 4.1 (sem IA): publicar a lista em Vue.** No `vite.config.js` da `lista-vue`, configure:

- `base: '/treinamento/'` (o endereço onde o GitHub Pages vai servir o seu repositório);
- `build.outDir: '../../docs'` e `build.emptyOutDir: true` (o GitHub Pages lê da pasta `docs/`).

Rode `npm run build`, faça commit da pasta `docs/` e, no GitHub, ative **Settings** → **Pages** →
Branch `main`, pasta `/docs`. A lista fica em `https://<seu-usuario>.github.io/treinamento/`.
Explique ao mentor por que, sem o `base`, a página abre em branco.

**Exercício 4.2 (sem IA): ler código.** Como se nunca tivesse visto, explique ao mentor, linha por linha,
o [`rodar.sh`](../semana-03/sql/rodar.sh) e o [`verificar-setup.js`](../setup/verificar-setup.js).
Ordem que funciona para ler qualquer código:

1. o que entra e o que sai (argumentos, arquivos, resultado na tela);
2. o caminho feliz, do começo ao fim;
3. os desvios: cada `if` que encerra cedo ou mostra um erro, e por quê.

## Terça, 12/01: agente de código

Conceitos: diferença entre perguntar (Claude como professor) e pedir para o agente mexer nos arquivos;
pedidos pequenos e claros; revisar o *diff* antes de aceitar; testar o que o agente fez.

Regras do agente (valem para sempre):

- **Nunca** deixe o agente ler senha, token ou `.env`. Se ele pedir, a resposta é não.
- Uma coisa pequena por vez. Leia cada mudança antes de aceitar.
- Se você não consegue explicar o que o agente escreveu, isso não vai para o PR.
- Commit e PR feitos com o agente são seus: você responde por eles na revisão.

**Exercício 4.3 (com agente): cadastro com busca de CEP.** Na `lista-vue`, um componente
`CadastroCliente.vue` com nome, CPF, CEP e endereço:

- CPF formatado e validado com as suas funções do bloco A (semana 2);
- ao terminar de digitar o CEP, busca o endereço na API pública do ViaCEP
  (`https://viacep.com.br/ws/<cep>/json/`) e preenche rua, bairro, cidade e UF;
- mostra "Buscando..." enquanto espera e trata os dois erros: CEP com formato inválido (a API responde
  com status 400) e CEP que não existe (a API responde `{ "erro": "true" }`); o campo cidade, na API,
  se chama `localidade`;
- não deixa salvar com campo obrigatório vazio ou CPF inválido, e lista os erros como no formulário da semana 2.

Antes de pedir ao agente, escreva no diário como você faria (componentes, dados, funções).
Depois compare com o que ele fez, peça para ele explicar o que você não entendeu, teste os casos de erro
e abra o PR.

## Quarta, 13/01: ler um projeto de verdade

Com o mentor, escolha um projeto **open source** pequeno em Vue ou JavaScript (uma boa opção é a versão em
Vue do TodoMVC, que é uma lista de tarefas como a sua). Clone, rode e leia.

Use o agente como **guia de leitura**, não como autor: "onde fica a parte que faz X?", "o que esta função
recebe e devolve?". Confirme no código tudo o que ele disser.

Ordem de leitura: README → estrutura de pastas → ponto de entrada → **um** caminho do começo ao fim
(ex.: o usuário marca uma tarefa como feita; o que acontece até a tela mudar?) → `git log` e PRs antigos.

## Quinta, 14/01: escrever a explicação e as propostas

Preencha [`leitura-do-projeto.md`](leitura-do-projeto.md) e [`propostas.md`](propostas.md).
Compare o projeto com a sua `lista-vue`: o que ele faz melhor, e o que você faria diferente?

## Sexta, 15/01: apresentação

15 minutos: o que o projeto faz, como está organizado, um caminho que você seguiu no código e as
3 tarefas propostas. Depois, uma conversa sobre como foram as 4 semanas e o que vem a seguir.

## Entrega pronta quando

- [ ] A lista abre no GitHub Pages.
- [ ] O PR do exercício 4.3 foi revisado, os casos de erro foram testados e você explicou o código gerado pelo agente.
- [ ] `leitura-do-projeto.md` e `propostas.md` preenchidos e enviados por PR.
- [ ] Nenhuma senha, token ou `.env` nos arquivos ou nas conversas com IA.
- [ ] Apresentação feita.
