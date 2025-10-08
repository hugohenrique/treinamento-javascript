function ehPalindromo(texto) {
    const textoLimpo = texto.replace(/\s/g, '').toLowerCase();
    const textoInvertido = textoLimpo.split('').reverse().join('');
    return textoLimpo === textoInvertido;
}

console.log(`arara é um palindromo? ${ehPalindromo('arara')}`);
console.log(`ovo é um palindromo? ${ehPalindromo('ovo')}`);
console.log(`radar é um palindromo? ${ehPalindromo('radar')}`);
console.log(`Sivoney é um palindromo? ${ehPalindromo('Sivoney')}`);