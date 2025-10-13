export default class Conta {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
    depositar(valor) {
        if (valor <= 0) {
            throw new Error('O valor do depósito deve ser positivo');
        }
        this.saldo += valor;
    }
    sacar(valor) {
        if (valor > this.saldo) {
            throw new Error('Saldo insuficiente');
        }
        this.saldo -= valor;
    }
    verSaldo() {
        return this.saldo;
    }
}
