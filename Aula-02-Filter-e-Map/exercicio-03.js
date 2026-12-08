const precos = [19.90, 35.50, 12.00, 80.00, 150.00];

const aplicarDesconto = (precos) => {
    const precosSelecionados = precos.filter((preco) => {
        return preco > 30;
    });

    return (precosSelecionados.map((desconto) => {
        return Number((desconto * 0.90).toFixed(2));
    }));
};

console.log(aplicarDesconto(precos));