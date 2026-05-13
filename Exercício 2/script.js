// instancia o objeto botao
const btnTrocarCor = document.getElementById("trocaCor");
let caixaTexto = document.getElementById("caixa");

// evento de clique
btnTrocarCor.addEventListener("click", () => {
    // captura o nome do conteudo
    let caixaTexto = document.getElementById("caixa");

    // valida o nome da cor
    if (caixaTexto.className === "verde"){
        caixaTexto.classList.add("amarelo");
        caixaTexto.classList.remove("verde");
    }
    else {
        caixaTexto.classList.add("verde");
        caixaTexto.classList.remove("amarelo");
    }

    //exibe no console
    console.log(caixaTexto.className);
});
// troca texto
const btnTrocaTexto = document.getElementById("trocaTexto");
btnTrocaTexto.addEventListener("click", () => {
    if( caixaTexto.innerText === "Banana"){
        document.getElementById("caixa").innerHTML = "Limão";
    }
    else{
        document.getElementById("caixa").innerHTML = "Banana";
    }
});