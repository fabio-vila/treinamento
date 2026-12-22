# Semana 3: depuração, Vue, Docker e SQL (04 a 08/01)

**Entrega:**

1. os 4 bugs de [`depuracao/resumo.js`](depuracao/resumo.js) explicados no diário;
2. a lista de tarefas **reescrita em Vue 3 + Vite**, um dos frameworks mais usados para telas web,
   salvando os dados;
3. um banco MySQL em Docker, com 3 tabelas criadas por você e 10 consultas.

Tudo num PR.

## Segunda, 04/01: depuração

Conceitos: ler a mensagem de erro inteira (tipo, mensagem, arquivo e linha), *stack trace*,
`console.log` x **breakpoint**, step over / step into, olhar o valor das variáveis.

No VS Code: clique à esquerda do número da linha (aparece uma bolinha vermelha), `Ctrl+Shift+P` →
"Debug: JavaScript Debug Terminal" e rode `node --test` dentro dele. A execução para na bolinha.

**Exercício 3.1 (sem IA):** `depuracao/resumo.js` tem **4 bugs colocados de propósito**.

```bash
cd semana-03/depuracao
node --test
```

Para cada bug, anote no diário o teste que falhou, onde você pôs o breakpoint e o que viu,
a causa (em uma frase) e a correção. Só vale se você **achou com o depurador**.

**Exercício 3.2 (sem IA):** no navegador (`F12`: abas Console, Sources e Application), faça a lista
da semana 2 salvar no `localStorage`:

- toda mudança salva e, ao abrir a página, carrega o que estava salvo;
- se o dado salvo estiver estragado (coloque `abc` à mão no Local Storage), a página não quebra:
  começa vazia e mostra um aviso.

Use um breakpoint no navegador pelo menos uma vez e mostre ao mentor na revisão.

## Terça, 05/01: Vue sem build

Por que um framework: na lista em JS puro, você mudava o array **e** redesenhava a tela na mão.
No Vue você só muda os dados, e ele atualiza a tela sozinho (reatividade).

Conceitos: `createApp`, `ref`, `computed`, interpolação `{{ }}`, `v-model`, `v-for` com `:key`,
`v-if` / `v-show`, `@click` e `@keyup.enter`, `:class`, `watch`.

**Exercício 3.3 (sem IA):** em `semana-03/lista-vue-cdn/index.html`, reescreva a lista da semana 2
usando o Vue carregado direto no HTML:

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
```

Os mesmos 5 requisitos da semana 2, mais o `localStorage` (use `watch` com `{ deep: true }`).
Compare o tamanho do código com a versão em JS puro e anote no diário o que sumiu.

Leitura: [guia oficial do Vue](https://vuejs.org/guide/introduction.html) (em inglês; tem versão em
português no seletor de idioma), seções "Essentials" de *Creating an Application* até *Watchers*.
Use o estilo **Composition API** (botão no topo do guia), o mais usado em projetos novos.

## Quarta, 06/01: Vue com Vite, componentes e dados

Conceitos: Vite, `npm` e `package.json`, componente `.vue` (`<script setup>`, `<template>`, `<style scoped>`),
`props` e `emit`, `onMounted`, `fetch` com `async/await`, estados de carregando e de erro.

```bash
cd semana-03
npm create vue@latest lista-vue     # não marque nenhum recurso extra (sem TypeScript, router, Pinia ou testes)
cd lista-vue
npm install
npm run dev
```

No fim, o instalador sugere `git init`: **não rode**. A pasta já está dentro deste repositório.

**Exercício 3.4 (sem IA no começo):** transforme a lista em componentes:

- `App.vue`: guarda o array de tarefas, salva no `localStorage` e mostra o filtro e o contador;
- `NovaTarefa.vue`: campo e botão, avisa o pai com `emit('adicionar', titulo)`;
- `TarefaItem.vue`: recebe a tarefa por `props`, avisa o pai com `emit('alternar')` e `emit('remover')`.

**Carga inicial vinda de um "servidor":** se o `localStorage` estiver vazio, busque as tarefas iniciais com
`fetch('tarefas-iniciais.json')`. Copie o arquivo de [`dados/tarefas-iniciais.json`](dados/tarefas-iniciais.json)
para `lista-vue/public/`. Ele imita a resposta de uma API: as tarefas vêm dentro de `dados`
e tudo como texto. Repare que `feita` vem como `"true"` (texto) e precisa virar booleano.
Mostre "Carregando..." enquanto busca e uma mensagem amigável se der erro (teste renomeando o arquivo).

No fim, rode `npm run build` e veja a pasta `dist/` que ele gera. Na semana 4 você vai publicar essa
versão no GitHub Pages.

Depois de pronto, **com IA como professor:** peça ao Claude para explicar a diferença entre `ref` e
`reactive` e quando usar `computed` x `watch`, usando o *seu* código como exemplo.

## Quinta, 07/01: Docker e MySQL

Conceitos: o que é um container (um programa rodando isolado, com tudo o que precisa dentro),
imagem x container, porta, volume (onde os dados ficam guardados), `docker compose`.

Por que isso importa: quase todo sistema guarda dados num banco, e o Docker é o jeito mais comum de
subir um banco (e outros serviços) no seu notebook sem instalar nada direto no sistema.

**Exercício 3.5: subir o banco.**

1. Teste o Docker: `docker run hello-world`. Leia a mensagem: ela explica o que acabou de acontecer.
2. Leia o [`sql/docker-compose.yml`](sql/docker-compose.yml) linha por linha e explique ao mentor o que cada uma faz.
3. Crie o `.env` com a sua senha. **Ele nunca vai para o git**: confira com `git status` depois de criar.

   ```bash
   cd semana-03/sql
   cp .env.exemplo .env
   code .env            # troque a senha
   docker compose up -d
   docker compose ps    # deve mostrar treino-mysql rodando
   docker compose logs mysql | tail   # espere aparecer "ready for connections"
   ```

4. Entre no MySQL pelo terminal e explore: `docker compose exec mysql mysql -uroot -p loja`
   (digite a senha do `.env`). Teste `SHOW TABLES;` e saia com `exit`.

**Exercício 3.6 (sem IA): criar as tabelas.** Escreva `sql/tabelas.sql` com 3 tabelas:

| Tabela | Colunas |
| --- | --- |
| `clientes` | `id` (inteiro, chave primária, automático), `nome` (texto até 100, obrigatório), `cidade` (texto até 60, obrigatório), `email` (texto até 100, opcional) |
| `produtos` | `id` (inteiro, chave primária, automático), `nome` (texto até 100, obrigatório), `categoria` (texto até 50, obrigatório), `preco` (decimal com 2 casas, obrigatório) |
| `pedidos` | `id` (inteiro, chave primária, automático), `cliente_id` e `produto_id` (inteiros, obrigatórios, **chaves estrangeiras** para `clientes` e `produtos`), `quantidade` (inteiro, obrigatório), `data_pedido` (data, obrigatória), `status` (texto até 20, obrigatório) |

```bash
./rodar.sh tabelas.sql      # cria as tabelas
./rodar.sh dados.sql        # carrega os dados de treino
```

Se o `dados.sql` der erro, a sua tabela não está como foi pedido: leia a mensagem e ajuste o `CREATE TABLE`.
Para recomeçar do zero: `docker compose down -v`, `docker compose up -d` e rode os dois de novo.

Conceitos: `CREATE TABLE`, tipos (`INT`, `VARCHAR`, `DECIMAL`, `DATE`), `PRIMARY KEY`, `AUTO_INCREMENT`,
`NOT NULL`, `FOREIGN KEY`. Tente inserir um pedido com `cliente_id = 99` e leia o erro: é a chave
estrangeira protegendo o banco.

## Sexta, 08/01: consultas e o PR

Conceitos: `SELECT`, `WHERE`, `ORDER BY`, `LIKE`, `COUNT`, `SUM`, `GROUP BY`, `JOIN`, `INSERT`,
`UPDATE` e `DELETE` (e por que `UPDATE` e `DELETE` **sem `WHERE`** alteram a tabela inteira).

Leitura: [SQLBolt](https://sqlbolt.com/), lições 1 a 6 e 13 a 15.

## As 10 consultas

Um arquivo por consulta em `sql/consultas/` (`01.sql` a `10.sql`), com o enunciado num comentário no topo.
Rode com `./rodar.sh consultas/01.sql`.

1. Todos os clientes.
2. Nome e preço dos produtos, do mais caro para o mais barato.
3. Clientes de Natal.
4. Produtos que custam até R$ 100.
5. Clientes cujo nome começa com "M".
6. Quantos pedidos já foram entregues.
7. Quantos pedidos existem em cada status.
8. Todos os pedidos com o **nome** do cliente e o **nome** do produto, do mais antigo para o mais novo.
9. O pedido 5 foi entregue: atualize o status dele (só dele) e mostre o resultado.
10. Cadastre um cliente de teste, confira que ele aparece, apague **só ele** e confira que sumiu.

Bônus: quanto cada cliente já gastou (preço × quantidade), sem contar pedidos cancelados.

**Depois de fazer sozinho:** peça ao Claude para revisar o seu `tabelas.sql` e explicar o que mudaria
num banco de verdade (índices, tamanhos dos campos). Anote no diário o que aprendeu.

Ao terminar o dia: `docker compose down` (para o container, mas os dados ficam no volume).

## Entrega pronta quando

- [ ] `node --test` em `depuracao/` passa os 5 testes, e o diário explica os 4 bugs.
- [ ] `lista-vue` roda com `npm run dev`, tem os 3 componentes, salva no `localStorage` e faz a carga inicial do arquivo de tarefas.
- [ ] `npm run build` funciona sem erro.
- [ ] `tabelas.sql` cria as 3 tabelas e o `dados.sql` carrega sem erro.
- [ ] As 10 consultas rodam e respondem ao enunciado.
- [ ] O `.env` não está no git (`git status` limpo).
- [ ] PR aberto e aprovado pelo mentor.
