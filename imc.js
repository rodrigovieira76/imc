function calcularImc() {

    //Entrada de dados
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    //Prcessamento
    let valorImc = peso / (altura * altura);
    let valorFinal = valorImc;

    //Saída
    document.getElementById("resultado").textContent = "Valor Final: " + valorFinal;
}

//classificação??

function clacificacaoImc() {
    let sobrePeso = 0;
    if(valorFinal < 25){
        console.log ("Peso normal");
    }
    else {
        console.log("Acima do peso")
    }

    document.getElementById("classificacao").textContent = sobrePeso;

}