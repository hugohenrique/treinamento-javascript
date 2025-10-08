let texto = 'JAVASCRIPT é linguagem poderosa';

// Quantidade de caracteres
console.log(texto.length);
// Para minisculo
console.log(texto.toLowerCase());
// Para maiusculos
console.log(texto.toUpperCase());
// Verificar se tem um porção de texto em uma frase
console.log(texto.includes('script'));

let frase1 = 'Eu disse  \'Olá\'';
let frase2 = "Eu disse \"Olá\"";
let frase3 = 'Eu disse "Olá"';

// String template
let textoBoasVindas = 'Olá';
let textoIdade = 18;
let frase4 = `Eu disse '${textoBoasVindas}' com idade de ${textoIdade}`;