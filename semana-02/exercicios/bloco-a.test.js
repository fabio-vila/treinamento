const { test } = require("node:test");
const assert = require("node:assert/strict");
const a = require("./bloco-a.js");

test("A1 formatarMoeda", () => {
  assert.equal(a.formatarMoeda(1234.5), "R$ 1.234,50");
  assert.equal(a.formatarMoeda(0), "R$ 0,00");
  assert.equal(a.formatarMoeda(75.25), "R$ 75,25");
  assert.equal(a.formatarMoeda(999), "R$ 999,00");
  assert.equal(a.formatarMoeda(1000000), "R$ 1.000.000,00");
  assert.equal(a.formatarMoeda(9.999), "R$ 10,00");
});

test("A2 somenteDigitos", () => {
  assert.equal(a.somenteDigitos("529.982.247-25"), "52998224725");
  assert.equal(a.somenteDigitos("(84) 9 9999-0000"), "84999990000");
  assert.equal(a.somenteDigitos("abc"), "");
});

test("A3 formatarCPF", () => {
  assert.equal(a.formatarCPF("52998224725"), "529.982.247-25");
  assert.equal(a.formatarCPF("529.982.247-25"), "529.982.247-25");
  assert.equal(a.formatarCPF("5299822472"), null);
  assert.equal(a.formatarCPF(""), null);
});

test("A4 validarCPF", () => {
  assert.equal(a.validarCPF("529.982.247-25"), true);
  assert.equal(a.validarCPF("12345678909"), true);
  assert.equal(a.validarCPF("529.982.247-24"), false);
  assert.equal(a.validarCPF("111.111.111-11"), false);
  assert.equal(a.validarCPF("123"), false);
});

test("A5 dataBRparaISO", () => {
  assert.equal(a.dataBRparaISO("25/12/2026"), "2026-12-25");
  assert.equal(a.dataBRparaISO("29/02/2028"), "2028-02-29");
  assert.equal(a.dataBRparaISO("29/02/2026"), null);
  assert.equal(a.dataBRparaISO("31/04/2026"), null);
  assert.equal(a.dataBRparaISO("1/2/2026"), null);
  assert.equal(a.dataBRparaISO("abc"), null);
});

test("A6 diasEntre", () => {
  assert.equal(a.diasEntre("2026-12-21", "2027-01-15"), 25);
  assert.equal(a.diasEntre("2028-02-28", "2028-03-01"), 2);
  assert.equal(a.diasEntre("2026-01-10", "2026-01-01"), -9);
  assert.equal(a.diasEntre("2026-05-05", "2026-05-05"), 0);
});

test("A7 contarPalavras", () => {
  assert.deepEqual(a.contarPalavras("O rato roeu a roupa. O REI!"), {
    o: 2, rato: 1, roeu: 1, a: 1, roupa: 1, rei: 1,
  });
  assert.deepEqual(a.contarPalavras("Ação, ação; reação?"), { ação: 2, reação: 1 });
  assert.deepEqual(a.contarPalavras(""), {});
});

test("A8 nomeProprio", () => {
  assert.equal(a.nomeProprio("  maria DA silva e souza "), "Maria da Silva e Souza");
  assert.equal(a.nomeProprio("JOÃO   PEDRO dos santos"), "João Pedro dos Santos");
  assert.equal(a.nomeProprio("da silva"), "Da Silva");
});
