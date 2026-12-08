const idades = [12, 17, 18, 21, 25, 15, 30];

const filtrarMaiores = (idades) => {
    const resultado = idades.filter((adulto) => {
        return adulto >= 18;
    });
    return resultado;
};

const adulto = filtrarMaiores(idades);

console.log(adulto);