function calculadora(num1, num2, operacao) {
    switch (operacao) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                return 'Erro: Divisão por zero não é permitida';
            }
            return num1 / num2;
        case '%':
            if (num2 === 0) {
                return 'Erro: Divisão por zero não é permitida';
            }
            return num1 % num2;
        default:
            return 'Erro: Operação inválida. Use +, -, *, /, %';
    }
}

console.log('--------------- EXEMPLO DE USO DA CALCULADORA ---------------');

// adicao
console.log(`10 + 5 = ${calculadora(10, 5, '+')}`);
// subtracao
console.log(`10 - 5 = ${calculadora(10, 5, '-')}`);
// multiplicacao
console.log(`10 * 5 = ${calculadora(10, 5, '*')}`);
// divisao
console.log(`10 / 5 = ${calculadora(10, 5, '/')}`);
// Módulo (resto da divisao)
console.log(`10 % 3 = ${calculadora(10, 3, '%')}`);

console.log('--------------- CENARIO OPERACAO INVALIDA ---------------');

console.log(`10 ^ 5 = ${calculadora(10, 5, '^')}`);

console.log('--------------- CENARIO DIVISAO POR ZERO ---------------');

console.log(`10 / 0 = ${calculadora(10, 0, '/')}`);
console.log(`10 % 0 = ${calculadora(10, 0, '%')}`);