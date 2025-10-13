"use strict";
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    apresentar() {
        return `Olá, eu sou ${this.nome} e tenho ${this.idade} anos.`;
    }
}
class Aluno extends Pessoa {
    constructor(nome, idade, matricula) {
        super(nome, idade);
        this.matricula = matricula;
    }
    // Polimorfismo
    apresentar() {
        return `${super.apresentar()} Minha matrícula é ${this.matricula}`;
    }
}
// const p = new Pessoa('Rafael', 30);
// console.log(p.apresentar());
const a = new Aluno('Rafael', 30, 'A123');
console.log(a.apresentar());
function pegarUltimo(lista) {
    return lista.length ? lista[lista.length - 1] : undefined;
}
console.log(pegarUltimo([10, 20, 30]), pegarUltimo(['a', 'b', 'c']), pegarUltimo([]));
const ultimo = pegarUltimo([1, 2, 3]);
if (ultimo !== undefined) {
    console.log(ultimo.toFixed(2));
}
