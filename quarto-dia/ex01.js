function Usuario(nome) {
    this.nome = nome;

    // outro maneira de criar uma função
    // this.login = function () {};
}

Usuario.prototype.login = function () {
    console.log(this.nome + ' faz login com sucesso');
};

const usuario1 = new Usuario('Silvoney');
usuario1.login();
