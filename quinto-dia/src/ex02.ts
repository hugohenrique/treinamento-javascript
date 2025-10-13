class Pessoa {
    constructor(
        public nome: string,
        public idade: number
    ) {
    }

    apresentar(): string {
        return `Olá, eu sou ${this.nome} e tenho ${this.idade} anos.`;
    }
}

class Aluno extends Pessoa {
    constructor(
        nome: string,
        idade: number,
        public matricula: string
    ) {
        super(nome, idade);
    }

    // Polimorfismo
    apresentar(): string {
        return `${super.apresentar()} Minha matrícula é ${this.matricula}`;
    }
}

// const p = new Pessoa('Rafael', 30);
// console.log(p.apresentar());

const a = new Aluno('Rafael', 30, 'A123');
console.log(a.apresentar());

function pegarUltimo<T>(lista: T[]): T | undefined {
    return lista.length ? lista[lista.length - 1] : undefined;
}

console.log(
    pegarUltimo<number>([10, 20, 30]),
    pegarUltimo(['a', 'b', 'c']),
    pegarUltimo<boolean>([])
);

const ultimo = pegarUltimo([1, 2, 3]);
if (ultimo !== undefined) {
    console.log(ultimo.toFixed(2));
}