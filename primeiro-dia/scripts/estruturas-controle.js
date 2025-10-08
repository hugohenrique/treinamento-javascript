let idade = 18;
let temDocumento = true;
let estaAcompanhado = true;

if (idade >= 18) {
    console.log('maior idade');
} else if (estaAcompanhado) {
    console.log('menor idade, mas esta acompanhado');
} else {
    console.log('menor idade, nao permitido');
}

// ma pratica de escrita
if (idade >= 18) console.log('maior idade');

let diaSemana = 3;

switch (diaSemana) {
    case 1:
        console.log('segunda');
        break;
    case 2:
        console.log('terca');
        break;
    case 3:
        console.log('quarta');
        break;
    default:
        console.log('dia inválido');
}

for (let i = 0; i < 5; i++) {
    console.log('Iteracao' + i);
}

for (let i = 0; i < 5; i += 2) {
    console.log('Loop de 2 em 2' + i);
}

for (let i = 10; i < 5; i--) {
    console.log('Loop decrescente' + i);
}

let contador = 0;
while (contador < 5) {
    console.log('contador ', contador);
    contador++;
}