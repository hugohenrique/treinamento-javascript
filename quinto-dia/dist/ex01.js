"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Categoria_1 = require("./Categoria");
const produto1 = {
    nome: "Notebook Dell",
    preco: 4500.00,
    categoria: Categoria_1.Categoria.Eletronico
};
const produto2 = {
    nome: "Camisa Polo",
    preco: 120.00,
    categoria: Categoria_1.Categoria.Roupa
};
console.table([produto1, produto2]);
