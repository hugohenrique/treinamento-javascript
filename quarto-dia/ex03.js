function gerarId() {
    let contador = 0;

    return function () {
        ++contador;
        return contador;
    };
}

const novoId = gerarId();

console.log(novoId());
console.log(novoId());
console.log(novoId());
console.log(novoId());