/*
const pessoa = {
    nome: 'Maria',
    idade: 36,
    ativo: true,
    falar() {
        console.log(`Olá, eu sou ${this.nome}`);
    }
};
*/
// pessoa.endereco = 'Rua Xyz, 172 - Salvador';
// pessoa['endereco'] = 'Rua Xyz, 172 - Salvador';
// delete pessoa.idade;
// const { nome, endereco } = pessoa;

/*
pessoa.endereco = {
    cep: '48120-090',
    rua: 'Rua Xyz',
    cidade: 'Salvadô'
};
*/

const pessoa = {
    nome: 'João',
    idade: null
};

const endereco = {
    cidade: 'Salvador',
    estado: 'Bahia'
};

pessoa.idade = 21;

const usuario = {
    ...pessoa,
    ...endereco,
    status: true
};

console.log(
    { nome: 'João', idade: 21, cidade: 'Salvador', estado: 'Bahia' }
);

console.log(usuario);