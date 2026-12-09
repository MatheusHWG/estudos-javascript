const produtos = [
    { nome: "Mouse", preco: 50, estoque: 10 },
    { nome: "Teclado", preco: 120, estoque: 5 },
    { nome: "Monitor", preco: 900, estoque: 3 },
    { nome: "Headset", preco: 150, estoque: 0 },
    { nome: "Mousepad", preco: 30, estoque: 20 }
];

const calcularValorEstoque = (produtos) => {
    const quantidadeEstoque = produtos.filter((produto) => produto.estoque > 0);
    const valorEstoque = quantidadeEstoque.map((produto) => produto.preco * produto.estoque);

    const totalEstoque = valorEstoque.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    return totalEstoque; 
};


console.log(calcularValorEstoque(produtos));