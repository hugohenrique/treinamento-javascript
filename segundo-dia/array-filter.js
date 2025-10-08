const numeros = [1, 2, 3, 4, 5];

const paresFiltro = function (numero) {
    return numero % 2 === 0;
};

const numerosPares = numeros.filter(paresFiltro);

console.log('Numeros: ', numeros);
console.log('Pares: ', numerosPares);