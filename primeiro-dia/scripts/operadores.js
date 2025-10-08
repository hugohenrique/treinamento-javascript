let x = 10; // int
let y = 10.00; // float

let z = 20;
let o = 20.00;

if (x == y) {
    console.log('As variaveis tem o mesmo valor');
}

if (x === y) {
    console.log('As variaveis nao sao identicas');
}

if (z != o) {
    console.log('Os valores nao sao iguais');
}

if (z !== o) {
    console.log('Os valores nao sao identicos');
}

let a = 100;
let b = 10;
let c = true;
let d = 2;

if ((a > b) && c == true) {
    console.log('Você passou na validação 1');
}

if ((a > b) || d < 5) {
    console.log('Você passou na validação 2');
}

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);


// Incremento e decremento
x = 5;
x++;
console.log(x);
console.log(++x);
x--;
console.log(x);
console.log(--x);

// Atribuição
y = 10;
y += 5; // y = y + 5;
console.log(y);
y -= 5;
console.log(y);
y *= 5; // y = y * 5;
y /= 5;
y %= 4;
y **= 3;

// Short-circuit
let resultado = null || 'padrao';
let resultado2 = 'valor' || 'padrao';
let resultado3 = true || "executado";
let resultado4 = true && "executado";

// Operador ternário
let idade = 22;
let homemMaiorIdade = idade >= 18;
let mulherMaiorIdade = idade >= 21;

let usuario = 'M';
let status = usuario == 'M' && mulherMaiorIdade ? 'maior idade' : 'menor idade';

// Nullish Coalescing
let valor1 = null ?? 'padrao'; // padrao
let valor2 = 0 ?? 'padrao'; // 0
let valor3 = '' ?? 'padrao'; // ''
