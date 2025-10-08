const numeros = [2, 3, 7, 8, 10, 15];

const dobrar = (num) => {
    return num * 2;
};

/*
numeros.forEach(function (numero, i) {
    numeros[i] = dobrar(numero);
});
*/

const numerosDobrados = numeros.map(dobrar);

console.log(numeros);
console.log(numerosDobrados);