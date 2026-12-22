# Semana 1: terminal, git e GitHub, HTML e CSS (21 a 24/12)

**Entrega:** um site no GitHub Pages, num repositório seu chamado `minha-pagina`, com duas páginas:

1. `index.html`: uma página sobre você;
2. `solicitacao.html`: um **formulário de solicitação de compra**, o tipo de tela mais comum em sistemas
   de empresa (pedidos, aprovações, cadastros).

## Segunda, 21/12: setup, terminal e git local

Manhã: [setup do primeiro dia](../setup/) com o mentor.

Terminal, o básico:

| Comando | Para quê |
| --- | --- |
| `pwd`, `ls -la`, `cd` | onde estou, o que tem aqui, mudar de pasta (`cd ..`, `cd ~`, `cd -`) |
| `mkdir -p`, `touch`, `cp -r`, `mv` | criar pasta, criar arquivo, copiar, mover ou renomear |
| `rm`, `rm -r` | apagar **sem lixeira**. Confira duas vezes antes |
| `cat`, `less`, `head`, `tail` | ver arquivo inteiro, paginado, o começo, o fim |
| `find`, `grep -rn` | achar arquivo pelo nome, achar texto dentro dos arquivos |
| `wc -l`, `\|`, `>`, `>>` | contar linhas, ligar um comando no outro (pipe), gravar em arquivo |
| `history`, `man`, `--help` | ver comandos anteriores, ler o manual de um comando |

Atalhos: `Tab` completa nomes, ↑ repete comandos, `Ctrl+C` interrompe, `Ctrl+R` busca no histórico.

**Exercício 1.1 (sem IA): caça ao tesouro.** Copie a pasta para fora do repositório e siga o `LEIA-ME.txt`:

```bash
cp -r semana-01/cacada ~/cacada
cd ~/cacada
cat LEIA-ME.txt
```

**Exercício 1.2 (sem IA): git local.** Em `~/projetos/minha-pagina`:

1. `git init`, crie um `README.md` e faça o primeiro commit.
2. Altere o README, veja com `git diff`, faça o segundo commit.
3. Estrague o arquivo de propósito e desfaça com `git restore`.
4. Veja o histórico com `git log --oneline` e abra o primeiro commit com `git show <hash>`.

Leitura: [Pro Git em português](https://git-scm.com/book/pt-br/v2), capítulos 1 e 2.

## Terça, 22/12: GitHub, branches e conflito

Conceitos: remoto, `push`, `pull`, `clone`, branch, merge, conflito, `.gitignore`.

**Exercício 1.3 (sem IA):**

1. Envie o `minha-pagina` para o GitHub: `gh repo create minha-pagina --public --source=. --push`.
2. Crie a branch `sobre`, mude a primeira linha do README e faça commit.
3. Volte para a `main`, mude **a mesma linha** de outro jeito e faça commit.
4. Faça `git merge sobre`. Vai dar conflito: resolva no VS Code, faça commit e envie.
5. Crie um `.gitignore` que ignore arquivos `.env`. Crie um `.env` de teste e confirme com `git status`
   que o git não enxerga o arquivo.

À tarde, comece o HTML (próximo dia).

## Quarta, 23/12: HTML e formulários

Conceitos: estrutura do documento, tags semânticas, títulos, listas, links, imagens, tabela,
formulário (`form`, `label` + `for`, `input` de vários tipos, `select`, `textarea`, `fieldset`,
`legend`, `required`, `placeholder`, `readonly`).

**Exercício 1.4 (sem IA): `index.html`**, a página sobre você, com "Sobre mim", "O que quero aprender",
uma imagem com `alt` e links (um para o seu GitHub e outro para `solicitacao.html`).

**Exercício 1.5 (sem IA): `solicitacao.html`**, formulário de solicitação de compra:

- **Dados do solicitante** (`fieldset`): nome, CPF, e-mail, setor (`select` com 4 setores), data da solicitação.
- **Itens** (tabela): colunas Item, Quantidade, Valor unitário e Total. Por enquanto, 3 linhas fixas.
  Na semana 2 ela vai ganhar botões para adicionar e remover linhas (isso se chama **tabela pai-filho**: um pedido "pai" com vários itens "filhos").
- **Justificativa** (`textarea`) e **urgência** (`radio`: normal ou urgente).
- **Aprovação** (`fieldset`): parecer do gestor e decisão (aprovar ou reprovar). Esses campos são preenchidos
  em outra etapa do processo. Deixe-os `readonly` por enquanto.
- Todo campo precisa de `label` ligado pelo `for`. Teste clicando no texto do label.

Commit a cada bloco pronto.

Leitura: [MDN: formulários web](https://developer.mozilla.org/pt-BR/docs/Learn/Forms).

## Quinta, 24/12: CSS e publicação

Conceitos: como ligar o CSS ao HTML, seletores (tag, classe, id, `:hover`, `:focus`), cascata,
box model, `display: flex`, `display: grid`, unidades (`px`, `rem`, `%`), `@media` (responsivo)
e variáveis CSS (`--cor-primaria`).

**Exercício 1.6 (sem IA):** um `estilo.css` para as duas páginas:

- cores e fonte definidas em variáveis CSS no `:root`;
- formulário em **grid de 2 colunas** no computador e **1 coluna** no celular (`@media`);
- campo com foco destacado, e campo obrigatório com um `*` no label (feito com CSS, não digitado no HTML);
- tabela de itens legível no celular (rolagem horizontal se não couber).

**Com IA como professor:** peça ao Claude 3 melhorias de acessibilidade e organização do CSS,
*sem reescrever*. Aplique as que você entender e explique no diário por quê.

**Publicar:** no GitHub, `Settings` → `Pages` → Branch `main` → `Save`.
O site fica em `https://<seu-usuario>.github.io/minha-pagina/`.

13h: acompanhamento semanal.

## Entrega pronta quando

- [ ] Caça ao tesouro resolvida e o `history` mostrado ao mentor.
- [ ] Conflito de merge resolvido e visível no histórico do GitHub.
- [ ] As duas páginas abrem no GitHub Pages e funcionam no celular.
- [ ] Todos os campos do formulário têm `label`, e os obrigatórios estão marcados.
- [ ] Commits pequenos, com mensagens claras.
- [ ] Você explica qualquer tag ou regra de CSS que o mentor apontar.
