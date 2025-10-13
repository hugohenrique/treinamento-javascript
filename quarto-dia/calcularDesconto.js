const calcularDesconto = (preco, percentual) => {
    console.log('dentro do escopo da funcao calcularDesconto');
    console.log(preco);
    return preco - (preco * percentual / 100);
};

console.log(calcularDesconto(100, 15));