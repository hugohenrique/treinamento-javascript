const frutas = ['maça', 'banana', 'uva'];
frutas.push('morango');
console.log(frutas);

// console.log(frutas.pop());
// frutas.shift();
frutas.unshift('laranja');

console.log('lista de frutas (atualmente): ');
console.log(frutas);

/*
// Tradicional
frutas.forEach(function (fruta) {
    console.log(fruta);
});
*/

/*
// Arrow function
frutas.forEach(fruta => {
    console.log(fruta);
});
*/

/*
// Iteração com for
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
*/