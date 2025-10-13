class Animal {
    constructor(nome) {
        this.nome = nome;
    }
    latir() {
        console.log('Som genérico do animal');
    }
    raca() {
        return null;
    }
    especie() {
        return 'animal';
    }
}

class Cachorro extends Animal {
    latir() {
        console.log(`${this.nome} está latindo`);
    }
    raca() {
        return 'Pastor Alemão';
    }
}

const rex = new Cachorro('Rex');
rex.latir();
rex.raca();
console.log(rex.especie());