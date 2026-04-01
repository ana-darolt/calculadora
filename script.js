function pegarNumeros() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if(n1 === "" || n2 === "") {
        mostrar("Preencha os dois campos");
        return null;
    }

    n1 = parseFloat(n1);
    n2 = parseFloat(n2);

    if(isNaN(n1) || isNaN(n2)) {
        mostrar("Digite apenas números");
        return null;
    }

    return { n1, n2 };
}

function calcular(tipo) {
    const valores = pegarNumeros();
    if(!valores) return;

    let res;

    if(tipo === "add") {
        res = valores.n1 + valores.n2;
    } else if(tipo === "sub") {
        res = valores.n1 - valores.n2;
    } else if(tipo === "mult") {
        res = valores.n1 * valores.n2;
    } else if(tipo === "div") {
        if(valores.n2 === 0) {
            mostrar("Não pode dividir por zero");
            return;
        }
        res = valores.n1 / valores.n2;
    } else {
        mostrar("Erro no cálculo");
        return;
    }

    mostrar("Resultado: " + res);
}

function mostrar(texto) {
    document.getElementById("saida").innerText = texto;
}
