# Combinados

## 1. Segredo nunca sai do lugar dele

Senha, token, chave de API ou dado de cliente **nunca** vão:

- para o git (nem em commit "temporário", nem em branch de teste);
- para chat de IA (Claude, ChatGPT ou qualquer outro);
- para print enviado no WhatsApp ou em qualquer outro chat.

Se você precisar de um exemplo, invente o dado (`cliente@exemplo.com`, `CPF 000.000.000-00`).
Se acontecer por engano, avise o mentor **na hora**. Não tente apagar sozinho: um commit apagado
ainda fica no histórico, e o segredo precisa ser trocado. Avisar rápido nunca é problema. Esconder é.

O arquivo [`.gitignore`](.gitignore) já impede que arquivos `.env` entrem no git, mas a
responsabilidade continua sendo sua.

## 2. Nada de cliente no seu notebook

Seu notebook e suas contas são pessoais. Neles não entra repositório, dado ou sistema de cliente
de nenhuma empresa, nem "só para dar uma olhada". Tudo o que você precisa para treinar está aqui,
com dados inventados.

## 3. Cada exercício começa sem IA

A IA vai estar com você em todas as semanas, mas sempre nesta ordem:

1. **Sem IA:** você tenta sozinho, com a documentação e as anotações. Pode errar.
2. **IA como professor:** depois de tentar, pergunte ao Claude para *entender* (por que deu erro,
   o que significa tal palavra, que outro jeito existe). Peça explicação, não a resposta pronta.
3. **IA como agente (semana 4):** o agente escreve código, e você lê, entende e defende cada linha
   antes de mandar para revisão.

Regra prática: se você não consegue explicar uma linha do seu código ao mentor, ela ainda não
está pronta. Isso vale tanto para linha escrita por você quanto para linha escrita pela IA.

Exemplos de boas perguntas para o Claude como professor:

- "Eu escrevi este código e ele dá este erro: ... Não me dê a correção. Me explique o que o erro quer dizer."
- "Qual a diferença entre `let` e `const`? Me dê um exemplo pequeno e depois me faça uma pergunta para ver se entendi."
- "Revise minha solução e aponte o que pode melhorar, sem reescrever o código."

## 4. Travou? Regra dos 20 minutos

Tente sozinho por uns 20 minutos (ler o erro, pesquisar, testar). Se não andou, pergunte.
Na pergunta, diga: o que você queria fazer, o que fez, o que apareceu (o erro inteiro) e o que já tentou.

## 5. Commit pequeno e frequente

Um commit por passo que funciona, com mensagem que diz o que mudou:
`adiciona lista de links na página`, e não `ajustes` ou `aaa`.

## 6. Diário todo dia

Antes de ir embora, preencha o diário do dia ([modelo](diario/MODELO.md)). Ele é a base do
alinhamento das 9h do dia seguinte.
