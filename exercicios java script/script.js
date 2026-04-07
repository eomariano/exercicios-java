// EX 1 - alerta ao clicar
document.getElementById("btn").addEventListener("click", () => {
  alert("Botão foi pressionado!");
});

// EX 2 - mudar texto
document.getElementById("btn").addEventListener("click", () => {
  document.getElementById("texto").innerText = "Texto alterado!";
});

// EX 3 - pegar nome
document.getElementById("mostrarNome").addEventListener("click", () => {
  let nome = document.getElementById("nomeInput").value;
  alert(nome);
});

// EX 4 - adicionar item
let contadorLista = 1;

document.getElementById("addItem").addEventListener("click", () => {
  let li = document.createElement("li");
  li.innerText = "Item " + contadorLista++;
  document.getElementById("lista").appendChild(li);
});

// EX 5 e 6 - mudar cor e toggle
let cor = false;

document.getElementById("mudarCor").addEventListener("click", () => {
  let box = document.getElementById("box");

  if (cor) {
    box.style.background = "red";
  } else {
    box.style.background = "blue";
  }

  cor = !cor;
});

// EX 7 - contador de clique
let contador = 0;

document.getElementById("btn").addEventListener("click", () => {
  contador++;
  console.log("Cliques:", contador);
});

// EX 8 - remover item com duplo clique
document.getElementById("addItem").addEventListener("dblclick", () => {
  let lista = document.getElementById("lista");
  lista.removeChild(lista.lastChild);
});

// EX 9 - teclado
document.getElementById("nomeInput").addEventListener("keydown", (e) => {
  console.log("Tecla:", e.key);
});

// EX 10 - mouse
let box = document.getElementById("box");

box.addEventListener("mouseenter", () => {
  console.log("Mouse entrou");
});

box.addEventListener("mouseleave", () => {
  console.log("Mouse saiu");
});