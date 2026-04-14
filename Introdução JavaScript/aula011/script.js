let botaoMudaTexto = document.querySelector("#btnMudaTexto")
let titulo = document.querySelector("#titulo") 

function mudaTexto() {
    titulo.innerHTML = "Alice"
}

 botaoMudaTexto.addEventListener("click", mudaTexto)

