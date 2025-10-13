import Conta from './Conta.js';

export default class ContaCorrente extends Conta {
    constructor(titular, saldo, limiteCredito) {
        super(titular, saldo);
        this.limiteCredito = limiteCredito;
    }
    sacar(valor) {
        if (valor > (this.saldo + this.limiteCredito)) {
            throw new Error('Limite de crédito excedido');
        }

        this.saldo -= valor;
    }
    verLimite() {
        return this.limiteCredito;
    }
}