const avo = { atributoAvo: 'avo1' };
const pai = {
    __proto__: avo,
    atributoPai: 'pai1'
};
const filho = {
    __proto__: pai,
    atributoFilho: 'filho1'
};

console.log(filho.atributoPai);
console.log(filho.atributoAvo);