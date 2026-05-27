
let botao = document.getElementById("botao-adicionar");
let lista = document.getElementById("lista");

botao.addEventListener("click", function () {

    let tarefa = prompt("Digite uma tarefa:");

    if (tarefa === "" || tarefa === null) {
        alert("Digite uma tarefa válida!");
        return;
    }

    let item = document.createElement("li");

    item.innerText = tarefa;

    lista.appendChild(item);

    item.addEventListener("click", function () {
        item.remove();
    });

});