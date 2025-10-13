const pipe = (...funcoes) => {
    return (valorInicial) => {
        return funcoes.reduce(
            (resultado, funcaoAtual) => {
                console.log(funcaoAtual, resultado);
                return funcaoAtual(resultado);
            },
            valorInicial
        );
    }
};

const soma4 = (x) => x + 4;
const multiplicao2 = (x) => x * 2;
const quadrado = x => x * x;

const processo = pipe(
    soma4,
    multiplicao2,
    quadrado
);

console.log(processo(5));