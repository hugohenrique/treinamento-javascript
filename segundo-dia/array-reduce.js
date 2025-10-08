const numeros = [100, 2000, 30, 40000, 50];

const soma = numeros.reduce((numAnterior, numAtual) => numAnterior + numAtual, 0);

console.log(soma);