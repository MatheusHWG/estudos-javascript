const numeros = [10, 15, 20, 25, 30, 35, 40];

const numerosMaiores = (lista) => {
    let soma = 0;

    for (let numero of lista) {
        if (numero > 20) {
            soma += numero * 2;
        }
    }
    return soma; 
};

console.log(numerosMaiores(numeros));
