const somar = (x, y) => {
    return x + y;
}

const executar = (fn, x, y) => {
    console.log('O resultado é = ', fn(x, y));
}

executar(somar, 15, 5);