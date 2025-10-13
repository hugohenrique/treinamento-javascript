enum Role {
    Admin,
    User
};

interface Usuario {
    id: number;
    nome: string;
    email: string;
    role: Role;
}

class SistemaUsuarios {
    private usuarios: Usuario[] = [];

    adicionar(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    listar(): void {
        console.table(this.usuarios);
    }
}

const sistema = new SistemaUsuarios();

sistema.adicionar({ id: 1, nome: 'Hugo', email: 'hugo.silva@netra.global', role: Role.Admin });
sistema.adicionar({ id: 2, nome: 'Maria', email: 'maria@exemplo.com', role: Role.User });

sistema.listar();