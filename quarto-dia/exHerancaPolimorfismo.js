class Produto {
    constructor(nome, preco) {
        if (preco < 0) {
            throw new Error('Preço não pode ser negativo.');
        }
        this.nome = nome;
        this.preco = preco;
    }
    // aplica desconto percentual (ex: 10 >= 10%)
    desconto(percentual) {
        if (percentual < 0 || percentual > 100) {
            throw new Error('Percentual inválido (0-100)');
        }
        const fator = 1 - percentual / 100;
        this.preco = (this.preco * fator).toFixed(2);
    }
}

class Livro extends Produto {
    constructor(nome, preco, autor) {
        super(nome, preco);
        this.autor = autor;
    }
}

class Cliente {
    constructor(nome) {
        this.nome = nome;
        this.carrinho = [];
    }

    comprar(produto, quantidade = 1) {
        if (!produto instanceof Produto) {
            throw new Error('Apenas instâncias de Produto pode ser compradas.');
        }

        if (quantidade <= 0) {
            throw new Error('Quantidade deve ser positiva');
        }

        this.carrinho.push({ produto, quantidade });

        return this;
    }

    carrinhoTotal() {
        const total = this.carrinho.reduce(
            (acc, { produto, quantidade }) => acc + produto.preco * quantidade,
            0
        );

        return total.toFixed(2);
    }

    resumoCompra() {
        if (this.carrinho.length === 0) {
            return 'Carrinho vazio';
        }

        const linhas = this.carrinho.map(({ produto, quantidade }, idx) => {
            const subtotal = (produto.preco * quantidade).toFixed(2);
            const rotulo = produto instanceof Livro
                ? `${produto.nome} (Livro, ${produto.autor})`
                : produto.nome;
            return `${idx + 1}. ${rotulo} – x${quantidade} – R$ ${subtotal}`;
        });

        const total = this.carrinhoTotal();

        return [
            `Cliente: ${this.nome}`,
            'Itens: ',
            ...linhas,
            `Total: R$ ${total}`
        ].join("\n");
    }
}

const produto1 = new Livro("Informática Básica", 150.90, "Fulano de Tal");
const produto2 = new Produto("Monitor", 900);
const produto3 = new Produto("Mouse", 100);

produto1.desconto(15);

const cliente = new Cliente('Sivoney');

cliente.comprar(produto1)
    .comprar(produto2, 2)
    .comprar(produto3, 2);

console.log(
    cliente.resumoCompra()
);