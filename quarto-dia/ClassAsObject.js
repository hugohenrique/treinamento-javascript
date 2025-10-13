const Usuario = {
    _name: null,
    id: 0,
    constructor: function () {
        console.log(this);
    },
    createNewId: function () {
        this.id = Date.now();
    }
};

// Usuario.constructor();
// Usuario.createNewId();

function Animal(raca) {
    this.raca = raca;
}

Animal.prototype.raca = function () {
    return this.raca;
};

function Cachorro(raca) {
    Animal.call(raca);
}

Cachorro.prototype = Object.create(Animal.prototype);

Cachorro.prototype.latir = function () {
    console.log('Meu cachorro latiu');
};

console.dir(new Cachorro('cachorro'));
