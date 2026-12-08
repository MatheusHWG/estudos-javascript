const precos = [10, 20, 30, 40, 50];

const aumentarPrecos = (precos) => {
    const precoAtualizado = precos.map((preco) => {
        return Number((preco * 1.10).toFixed(2));
    });
    return precoAtualizado;
};

console.log(aumentarPrecos(precos));

