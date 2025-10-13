function Usuario(nome) {
    this.nome = nome;
}

Usuario.prototype.login = function () {
    console.log(this.nome + ' faz login com sucesso');
};

Usuario.prototype.logout = function () {
    console.log(this.nome + ' fez logout com sucesso');
};

const usuario1 = new Usuario('Silvoney');
usuario1.logout();