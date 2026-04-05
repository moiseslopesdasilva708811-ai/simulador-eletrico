function calcularOhm() {
    let V = parseFloat(document.getElementById("tensao").value);
    let I = parseFloat(document.getElementById("corrente").value);
    let R = parseFloat(document.getElementById("resistencia").value);

    let resultado = "";

    if (!V && I && R) {
        V = R * I;
        resultado = `Tensão: ${V.toFixed(2)} V`;
    } 
    else if (V && !I && R) {
        I = V / R;
        resultado = `Corrente: ${I.toFixed(2)} A`;
    } 
    else if (V && I && !R) {
        R = V / I;
        resultado = `Resistência: ${R.toFixed(2)} Ω`;
    } 
    else {
        resultado = "Preencha apenas dois valores!";
    }

    document.getElementById("resultadoOhm").innerText = resultado;
}

function calcularPotencia() {
    let V = parseFloat(document.getElementById("potTensao").value);
    let I = parseFloat(document.getElementById("potCorrente").value);

    if (V && I) {
        let P = V * I;
        document.getElementById("resultadoPotencia").innerText = `Potência: ${P.toFixed(2)} W`;
    } else {
        document.getElementById("resultadoPotencia").innerText = "Preencha os dois valores!";
    }
}