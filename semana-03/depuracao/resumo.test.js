const { test } = require("node:test");
const assert = require("node:assert/strict");
const r = require("./resumo.js");

function exemplo() {
  return [
    { titulo: "Revisar PR", feita: true, horas: "1.5" },
    { titulo: "Estudar SQL", feita: false, horas: "3" },
    { titulo: "Configurar VS Code", feita: true, horas: "0.5" },
    { titulo: "Ler documentação", feita: false, horas: "2" },
  ];
}

test("contarFeitas", () => {
  assert.equal(r.contarFeitas(exemplo()), 2);
  assert.equal(r.contarFeitas([]), 0);
});

test("percentualConcluido", () => {
  assert.equal(r.percentualConcluido(exemplo()), 50);
  assert.equal(r.percentualConcluido([]), 0);
});

test("percentualConcluido não apaga a lista", () => {
  const tarefas = exemplo();
  r.percentualConcluido(tarefas);
  assert.equal(tarefas.length, 4);
});

test("totalDeHoras", () => {
  assert.equal(r.totalDeHoras(exemplo()), 7);
});

test("ordenarPorTitulo", () => {
  const tarefas = exemplo();
  const ordenadas = r.ordenarPorTitulo(tarefas);
  assert.deepEqual(
    ordenadas.map((t) => t.titulo),
    ["Configurar VS Code", "Estudar SQL", "Ler documentação", "Revisar PR"],
  );
  assert.equal(tarefas[0].titulo, "Revisar PR", "a lista original não pode mudar de ordem");
});
