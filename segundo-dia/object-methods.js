const pessoa = {
    nome: 'João',
    idade: 21
};

const endereco = {
    cidade: 'Salvador',
    estado: 'Bahia'
};

const usuario = {
    ...pessoa,
    ...endereco,
    status: true
};

// console.log(Object.keys(usuario));
// console.log(Object.values(usuario));
console.log(Object.entries(usuario)[0][1]);