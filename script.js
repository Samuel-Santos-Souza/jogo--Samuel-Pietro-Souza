let numerosecreto = Math.floor(Math.random() * 10) +1;

function verificar()  {

let palpite = document.getElementById("inputNumero").value;
let mensagem = document.getElementById("mensagem");


if (palpite == numerosecreto) {
    mensagem.innerText = "🎉 você fez o oposto de errar!";
}   else if (palpite < numerosecreto) {
    mensagem.innerText = "tente um número maior!";
} else {

    mensagem.innerText = "tente um número menor!";
}
}