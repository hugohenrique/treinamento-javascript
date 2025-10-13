import ContaCorrente from './ContaCorrente.js';

const ccMaria = new ContaCorrente('Maria', 500, 1000);
ccMaria.depositar(100);

console.table([
    'Saldo de Maria ',
    ccMaria.verSaldo(),
    'Limite de credito – Maria',
    ccMaria.verLimite()
]);