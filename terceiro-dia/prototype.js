function Pessoa(nome) {
    this.nome = nome;
}

Pessoa.prototype.falar = function () {
    console.log('Olá, eu sou ' + this.nome);
};

const p = new Pessoa('Rafael');
p.falar();