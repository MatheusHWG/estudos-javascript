const produtos = [
    { nome: "Mouse", preco: 50, estoque: 10 },
    { nome: "Teclado", preco: 120, estoque: 5 },
    { nome: "Monitor", preco: 900, estoque: 3 },
    { nome: "Headset", preco: 150, estoque: 0 },
    { nome: "Mousepad", preco: 30, estoque: 20 }
];

const filtrarProdutos = (produtos) => {
    const filtroAplicado = produtos.filter((produto) => {
        return produto.preco > 100 && produto.estoque > 0;
    });

    return filtroAplicado;
};

const produtosSelecionados = filtrarProdutos(produtos);

const nomesProdutosCaros = (produtosSelecionados) => {
    const filtrarNomes = produtosSelecionados.map((produto) => {
        return produto.nome;
    });

    return filtrarNomes;
};


const nomesFiltrados = nomesProdutosCaros(produtosSelecionados);

console.log(nomesFiltrados);