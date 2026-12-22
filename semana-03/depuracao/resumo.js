// Funções que calculam um resumo da lista de tarefas.
//
// ATENÇÃO: este arquivo tem 4 bugs colocados de propósito.
// Sua missão é encontrar cada um usando o depurador (breakpoints), e não só lendo o código.
// Rode os testes para ver o que está falhando:
//   cd semana-03/depuracao
//   node --test

// Conta quantas tarefas estão feitas.
function contarFeitas(tarefas) {
  let total = 0;
  for (let i = 0; i <= tarefas.length; i++) {
    if (tarefas[i].feita) total++;
  }
  return total;
}

// Retorna o percentual de tarefas feitas (número inteiro, arredondado).
// Lista vazia retorna 0.
function percentualConcluido(tarefas) {
  if ((tarefas.length = 0)) return 0;
  return Math.round((contarFeitas(tarefas) / tarefas.length) * 100);
}

// Soma as horas estimadas das tarefas.
// As horas chegam do formulário da tela como texto: "2", "1.5".
function totalDeHoras(tarefas) {
  let total = 0;
  for (const tarefa of tarefas) {
    total = total + tarefa.horas;
  }
  return total;
}

// Retorna as tarefas em ordem alfabética de título, SEM alterar a lista original.
function ordenarPorTitulo(tarefas) {
  return tarefas.sort((a, b) => a.titulo.localeCompare(b.titulo));
}

module.exports = { contarFeitas, percentualConcluido, totalDeHoras, ordenarPorTitulo };
