"use strict";
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
})(Role || (Role = {}));
;
class SistemaUsuarios {
    constructor() {
        this.usuarios = [];
    }
    adicionar(usuario) {
        this.usuarios.push(usuario);
    }
    listar() {
        console.table(this.usuarios);
    }
}
const sistema = new SistemaUsuarios();
sistema.adicionar({ id: 1, nome: 'Hugo', email: 'hugo.silva@netra.global', role: Role.Admin });
sistema.adicionar({ id: 2, nome: 'Maria', email: 'maria@exemplo.com', role: Role.User });
sistema.listar();
