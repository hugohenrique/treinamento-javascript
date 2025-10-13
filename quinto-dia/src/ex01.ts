import { Categoria } from "./Categoria";

interface Produto {
    nome: string;
    preco: number;
    categoria: Categoria;
}

const produto1: Produto = {
    nome: "Notebook Dell",
    preco: 4500.00,
    categoria: Categoria.Eletronico
};

const produto2: Produto = {
    nome: "Camisa Polo",
    preco: 120.00,
    categoria: Categoria.Roupa
};

console.table([produto1, produto2]);