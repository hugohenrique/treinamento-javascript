const idades = [18, 20, 17, 30, 25, 12];
const maiores18 = idades.filter(idade => idade >= 18);

console.log(maiores18);
console.log(idades);

const numeros = [1, 10, 22, 31];
const dobrados = numeros.map(numero => numero * 2);

console.log(dobrados);
console.log(numeros);

const valores = [10, 30, 41, 59];
const soma = valores.reduce((acumulador, atual) => acumulador + atual, 0);

console.log(soma);