// Semana 2, bloco A: funções do dia a dia de formulário.
// Tudo aqui aparece de verdade em formulários de sistemas: dinheiro, CPF, datas, nomes.
//
// Rode os testes:   cd semana-02/exercicios && node --test
// Rode só um teste: node --test --test-name-pattern="A4"
//
// Regras:
// - Primeiro sem IA. Use console.log() e leia a saída dos testes (expected x actual).
// - Proibido toLocaleString e Intl no A1: a ideia é você montar o texto na mão.
// - Proibido biblioteca pronta (nada de npm install aqui).

// A1. Formate um número como moeda brasileira, sempre com 2 casas decimais.
// formatarMoeda(1234.5)  → "R$ 1.234,50"
// formatarMoeda(1000000) → "R$ 1.000.000,00"
// formatarMoeda(9.999)   → "R$ 10,00"
function formatarMoeda(valor) {
  let valorString = (Math.round(valor * 100) / 100).toFixed(2).replace('.', ',');

  for (let i = 0, n = valorString.indexOf(',') - 3; i < n; n = n - 3) {
    valorString = valorString.substring(0, n) + '.' + valorString.substring(n);
  }

  return ("R$ " + valorString);
}

// A2. Retorne só os dígitos de um texto.
// somenteDigitos("529.982.247-25") → "52998224725"
function somenteDigitos(texto) {
  return texto.replace(/\D/g, '');
}

// A3. Formate um CPF (com ou sem máscara) como 000.000.000-00.
// Se não tiver exatamente 11 dígitos, retorne null.
// formatarCPF("52998224725") → "529.982.247-25"
function formatarCPF(cpf) {
  if (cpf.length === 14 && (cpf[3] === '.' && cpf[7] === '.' && cpf[11] === '-')) return cpf;
  if (cpf.length !== 11) return null;

  return (cpf.substring(0, 3) + '.' + cpf.substring(3, 6) + '.' + cpf.substring(6, 9) + '-' + cpf.substring(9));
}

// A4. Diga se o CPF é válido, calculando os 2 dígitos verificadores.
// CPF com todos os dígitos iguais (111.111.111-11) é inválido.
// Pesquise "como calcular dígito verificador do CPF" e implemente o algoritmo.
// validarCPF("529.982.247-25") → true
function validarCPF(cpf) {
  cpf = somenteDigitos(cpf);

  for (let i = 1; i < 10; i++) {
    if (cpf[i] == cpf[i-1] && I   ) {
      if (i === 9) {
        return false;
      }
    }
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf[i]) * (10 - i);
  }

  if (soma % 11 < 2) {
    if (parseInt(cpf[9]) !== 0) {
      return false;
    }
  } else {
    if (parseInt(cpf[9]) !== 11 - (soma % 11)) {
      return false;
    }
  }

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf[i]) * (11 - i);
  }

  if (soma % 11 < 2) {
    if (parseInt(cpf[10]) !== 0) {
      return false;
    }
  } else {
    if (parseInt(cpf[10]) !== 11 - (soma % 11)) {
      return false;
    }
  }

  return true;
}

// A5. Converta uma data "dd/mm/aaaa" para "aaaa-mm-dd".
// Retorne null se o formato estiver errado ou se a data não existir (31/02, 29/02 de ano não bissexto).
// dataBRparaISO("25/12/2026") → "2026-12-25"
// dataBRparaISO("1/2/2026")   → null (precisa ter 2 dígitos no dia e no mês)
function dataBRparaISO(data) {
  if (data.length !== 10 || data[2] !== '/' || data[5] !== '/') return null;
  let dia = parseInt(data.substring(0, 2));
  let mes = parseInt(data.substring(3, 5));
  let ano = parseInt(data.substring(6, 10));

  if (dia < 1 || dia > 31) return null;
  if (mes < 1 || mes > 12) return null;

  if (mes === 2 && (dia < 1 || dia > 29)) return null;
  if (mes === 2 && dia === 29 && (ano % 4 !== 0 || (ano % 100 === 0 && ano % 400 !== 0))) return null;
  if ((mes === 4 || mes === 6 || mes === 9 || mes === 11) && dia > 30) return null;

  if (mes < 10) mes = '0' + mes;
  if (dia < 10) dia = '0' + dia;
  
  return (ano + '-' + mes + '-' + dia);
}

// A6. Quantos dias existem entre duas datas "aaaa-mm-dd"? (fim - inicio; pode dar negativo)
// diasEntre("2026-12-21", "2027-01-15") → 25
function diasEntre(inicio, fim) {}

// A7. Conte as palavras de um texto. Ignore maiúsculas e a pontuação . , ! ? ; :
// contarPalavras("O rato roeu a roupa. O REI!") → { o: 2, rato: 1, roeu: 1, a: 1, roupa: 1, rei: 1 }
function contarPalavras(texto) {}

// A8. Arrume um nome próprio: cada palavra com a primeira letra maiúscula,
// exceto "da", "de", "do", "das", "dos" e "e", que ficam minúsculas (menos se forem a primeira palavra).
// Espaços sobrando somem.
// nomeProprio("  maria DA silva e souza ") → "Maria da Silva e Souza"
function nomeProprio(nome) {}

// Esta parte deixa as funções disponíveis para os testes (Node) e para o navegador (semana 2, quarta).
if (typeof module !== "undefined") {
  module.exports = {
    formatarMoeda,
    somenteDigitos,
    formatarCPF,
    validarCPF,
    dataBRparaISO,
    diasEntre,
    contarPalavras,
    nomeProprio,
  };
}
