# Semana 2: JavaScript (28 a 31/12)

**Entrega:**

1. os 16 exercícios dos blocos A e B passando nos testes;
2. o formulário de solicitação da semana 1 funcionando com JavaScript (validação, tabela pai-filho, etapas);
3. uma lista de tarefas, enviada no seu **primeiro pull request** e revisada pelo mentor.

É uma semana puxada de propósito. Se travar, aplique a regra dos 20 minutos e pergunte.

## Segunda, 28/12: fundamentos

Conceitos: `node arquivo.js`, `console.log`, `let` e `const`, tipos (número, texto, booleano,
`null`, `undefined`), operadores (`===`, `!==`, `&&`, `||`, `%`), `if/else`, laços `for` e `for...of`,
funções, texto (`slice`, `padStart`, `split`, `join`, `replace`, `toLowerCase`), template string.

**Bloco A, exercícios A1 a A5** em [`exercicios/bloco-a.js`](exercicios/bloco-a.js).

```bash
cd semana-02/exercicios
node --test                                 # roda tudo
node --test --test-name-pattern="A3"        # roda só o A3
```

A saída do teste mostra o que era esperado (`expected`) e o que sua função devolveu (`actual`).
Ler isso com calma resolve metade dos problemas.

Leitura: [javascript.info em português](https://pt.javascript.info/), parte 1, capítulos 2.1 a 2.17.

## Terça, 29/12: arrays, objetos e dados em tabela

Conceitos: objetos, arrays de objetos, `map`, `filter`, `reduce`, `find`, `some`, `every`, `sort`,
spread (`[...lista]`, `{...objeto}`), desestruturação, `Object.keys` e `Object.entries`, `JSON.parse`.
Por que **não alterar** o dado recebido (imutabilidade).

**Termine o bloco A (A6 a A8) e faça o bloco B** em [`exercicios/bloco-b.js`](exercicios/bloco-b.js).
O bloco B usa o [`solicitacoes.json`](dados/solicitacoes.json): uma tabela com colunas e linhas, tudo como
texto, do jeito que dados costumam chegar de APIs e exportações. O B7 e o B8 são versões simples do que
um banco de dados faz com filtros (`WHERE`) e escolha de colunas (`SELECT`), que você vai ver na semana 3.

## Quarta, 30/12: DOM e o formulário de verdade

Conceitos: `document.querySelector`, `addEventListener` (`click`, `input`, `change`, `blur`, `submit`),
`event.preventDefault()`, `createElement`, `append`, `remove`, `classList`, `dataset`, `URLSearchParams`.

**Exercício 2.1 (sem IA)**: no `minha-pagina`, crie o `solicitacao.js` e ligue no `solicitacao.html`.
Para usar as suas funções do bloco A, copie o `bloco-a.js` para o `minha-pagina` e inclua com `<script>`
antes do `solicitacao.js`.

1. **Tabela pai-filho:** botão "Adicionar item" cria uma linha nova; cada linha tem um botão "Remover".
   A tabela nunca fica com menos de 1 linha.
2. **Totais:** o total de cada linha (quantidade × valor unitário) e o total geral atualizam enquanto você
   digita, formatados com o seu `formatarMoeda`.
3. **CPF:** ao sair do campo (`blur`), formata com `formatarCPF` e marca o campo em vermelho se o
   `validarCPF` disser que é inválido.
4. **Data:** a data da solicitação já vem preenchida com a data de hoje e não pode ser alterada.
5. **Validação ao enviar:** ao clicar em "Enviar", não envia se houver erro. Mostra **todos** os erros de
   uma vez numa lista no topo ("Informe o nome", "Adicione ao menos um item com valor"...).
6. **Etapas do processo:** leia a etapa da URL (`solicitacao.html?etapa=inicio` ou `?etapa=aprovacao`).
   - `inicio`: dados do solicitante e itens editáveis; aprovação bloqueada e escondida.
   - `aprovacao`: dados do solicitante e itens bloqueados; aprovação visível e obrigatória.

   Em sistemas de aprovação, o mesmo formulário passa por várias pessoas, e cada etapa mostra ou
   bloqueia campos diferentes. É isso que você está imitando.

Publique e teste as duas etapas pelo link do GitHub Pages.

## Quinta, 31/12: lista de tarefas e o primeiro PR

**Exercício 2.2 (sem IA)**: crie a lista em [`lista-de-tarefas/`](lista-de-tarefas/) (`index.html`,
`estilo.css`, `app.js`), do zero.

1. Campo e botão "Adicionar" (o `Enter` também adiciona). Não aceita texto vazio nem só com espaços.
2. Marcar e desmarcar como feita (fica riscada). Remover tarefa.
3. Contador de pendentes.
4. Filtro: todas, pendentes ou feitas.
5. Organização: as tarefas ficam num **array de objetos** (`{ id, titulo, feita }`) e uma função
   `desenhar()` monta a tela a partir do array. Nenhuma função mexe na tela sem passar por `desenhar()`.

Esta lista vai ser reescrita em Vue na semana 3. A organização do item 5 é o que vai facilitar essa mudança.

Abra o PR:

```bash
git switch -c semana-02
git add semana-02/
git commit -m "faz exercícios da semana 2 e lista de tarefas"
git push -u origin semana-02
gh pr create
```

Para cada comentário do mentor: corrija, faça commit, `git push` e responda o comentário dizendo o que fez.

13h: acompanhamento semanal.

## Entrega pronta quando

- [ ] `node --test` em `exercicios/` mostra 16 testes passando.
- [ ] O formulário faz os 6 itens do exercício 2.1, publicado no GitHub Pages.
- [ ] A lista faz os 5 itens do exercício 2.2.
- [ ] PR aberto, comentários respondidos e aprovado.
- [ ] Você explica qualquer linha se o mentor apontar para ela.
