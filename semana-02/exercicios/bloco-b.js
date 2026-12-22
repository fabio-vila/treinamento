// Semana 2, bloco B: trabalhando com dados em formato de tabela.
//
// Sistemas de empresa (APIs, relatórios, planilhas exportadas) costumam entregar dados como uma
// tabela: uma lista de colunas e uma lista de linhas. Neste treino o formato é este
// (veja ../dados/solicitacoes.json):
//
//   {
//     columns: ["solicitacao", "solicitante", "setor", "status", "valor", "dataAbertura"],
//     values: [
//       { solicitacao: "1001", solicitante: "Bruna Lima", setor: "TI", status: "Aprovada",
//         valor: "2.450,00", dataAbertura: "03/11/2026" },
//       ...
//     ]
//   }
//
// Atenção: TODOS os valores são texto, inclusive números e datas (é comum quando o dado vem de
// uma exportação). Por isso o primeiro exercício converte o valor.
//
// Use os métodos de array: map, filter, reduce, find, some, sort, e o spread [...lista].
// Nenhuma função pode alterar a tabela recebida.
// Pode usar as funções do bloco A: require("./bloco-a.js").

// B1. Converta um valor da tabela ("1.234,56") em número (1234.56). Texto vazio vira 0.
function paraNumero(valor) {}

// B2. Retorne as linhas (values) com o status informado, sem diferenciar maiúsculas.
// filtrarPorStatus(ds, "aberta") → [ {...1010}, {...1002}, ... ]
function filtrarPorStatus(ds, status) {}

// B3. Some o valor por setor, arredondando para 2 casas.
// totalPorSetor(ds) → { Comercial: 16650, TI: 3815.05, ... }
function totalPorSetor(ds) {}

// B4. Retorne a linha com o maior valor.
function maiorSolicitacao(ds) {}

// B5. Retorne uma NOVA lista de linhas ordenada pela dataAbertura (mais antiga primeiro).
// Datas iguais: ordene pelo número da solicitação.
function ordenarPorData(ds) {}

// B6. Monte um resumo:
// { quantidade, abertas, aprovadas, reprovadas, valorAprovado }
// valorAprovado = soma dos valores das aprovadas, com 2 casas.
function resumo(ds) {}

// B7. Filtre a tabela por uma lista de filtros e retorne uma NOVA tabela { columns, values }.
// Cada filtro é { campo, valor, tipo }, e o tipo pode ser:
//   "obrigatorio" → a linha precisa ter campo === valor
//   "excluir"     → a linha não pode ter campo === valor
//   "opcional"    → se existir algum filtro opcional, a linha precisa bater com pelo menos um deles
// Lista de filtros vazia devolve todas as linhas.
function aplicarFiltros(ds, filtros) {}

// B8. Retorne uma NOVA tabela só com as colunas pedidas.
// selecionarColunas(ds, ["solicitacao", "status"])
//   → { columns: ["solicitacao", "status"], values: [{ solicitacao: "1006", status: "Aprovada" }, ...] }
function selecionarColunas(ds, colunas) {}

if (typeof module !== "undefined") {
  module.exports = {
    paraNumero,
    filtrarPorStatus,
    totalPorSetor,
    maiorSolicitacao,
    ordenarPorData,
    resumo,
    aplicarFiltros,
    selecionarColunas,
  };
}
