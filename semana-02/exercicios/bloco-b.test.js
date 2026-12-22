const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const b = require("./bloco-b.js");

// Lê a tabela de novo a cada teste, para um teste não atrapalhar o outro.
function tabela() {
  const arquivo = path.join(__dirname, "..", "dados", "solicitacoes.json");
  return JSON.parse(fs.readFileSync(arquivo, "utf8"));
}

const ids = (linhas) => linhas.map((l) => l.solicitacao);

test("B1 paraNumero", () => {
  assert.equal(b.paraNumero("1.234,56"), 1234.56);
  assert.equal(b.paraNumero("12.000,00"), 12000);
  assert.equal(b.paraNumero("75,25"), 75.25);
  assert.equal(b.paraNumero(""), 0);
});

test("B2 filtrarPorStatus", () => {
  assert.deepEqual(ids(b.filtrarPorStatus(tabela(), "aberta")), ["1010", "1002", "1004", "1011"]);
  assert.deepEqual(ids(b.filtrarPorStatus(tabela(), "REPROVADA")), ["1003", "1012", "1007"]);
  assert.deepEqual(b.filtrarPorStatus(tabela(), "cancelada"), []);
});

test("B3 totalPorSetor", () => {
  assert.deepEqual(b.totalPorSetor(tabela()), {
    Comercial: 16650,
    TI: 3815.05,
    RH: 11940,
    Financeiro: 3300.9,
  });
});

test("B4 maiorSolicitacao", () => {
  assert.equal(b.maiorSolicitacao(tabela()).solicitacao, "1006");
});

test("B5 ordenarPorData", () => {
  const ds = tabela();
  const antes = ids(ds.values);
  assert.deepEqual(ids(b.ordenarPorData(ds)), [
    "1001", "1002", "1003", "1004", "1005", "1006",
    "1007", "1008", "1009", "1010", "1011", "1012",
  ]);
  assert.deepEqual(ids(ds.values), antes, "a tabela original não pode mudar de ordem");
});

test("B6 resumo", () => {
  assert.deepEqual(b.resumo(tabela()), {
    quantidade: 12,
    abertas: 4,
    aprovadas: 5,
    reprovadas: 3,
    valorAprovado: 18560.4,
  });
});

test("B7 aplicarFiltros", () => {
  const ds = tabela();

  const ti = b.aplicarFiltros(ds, [
    { campo: "setor", valor: "TI", tipo: "obrigatorio" },
    { campo: "status", valor: "Reprovada", tipo: "excluir" },
  ]);
  assert.deepEqual(ti.columns, ds.columns);
  assert.deepEqual(ids(ti.values), ["1001", "1010", "1004"]);

  const rh = b.aplicarFiltros(ds, [
    { campo: "status", valor: "Aberta", tipo: "opcional" },
    { campo: "status", valor: "Reprovada", tipo: "opcional" },
    { campo: "setor", valor: "RH", tipo: "obrigatorio" },
  ]);
  assert.deepEqual(ids(rh.values), ["1003", "1011"]);

  assert.equal(b.aplicarFiltros(ds, []).values.length, 12);
  assert.equal(ds.values.length, 12, "a tabela original não pode mudar");
});

test("B8 selecionarColunas", () => {
  const ds = tabela();
  const resultado = b.selecionarColunas(ds, ["solicitacao", "status"]);
  assert.deepEqual(resultado.columns, ["solicitacao", "status"]);
  assert.deepEqual(resultado.values[0], { solicitacao: "1006", status: "Aprovada" });
  assert.equal(resultado.values.length, 12);
  assert.equal(Object.keys(ds.values[0]).length, 6, "a tabela original não pode mudar");
});
