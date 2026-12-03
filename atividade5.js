const input = document.getElementById("inputPalavra");
const btnAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaPalavras");
const mensagem = document.getElementById("mensagem");

function mostrar(texto) {
  mensagem.textContent = texto;
}

function adicionarPalavra() {
  const palavra = input.value.trim();

  if (palavra === "") {
    mostrar("Digite uma palavra-chave primeiro!");
    return;
  }

  // evita palavras repetidas (ignora maiúsculas/minúsculas)
  const jaExiste = Array.from(lista.querySelectorAll(".texto")).some(function (el) {
    return el.textContent.toLowerCase() === palavra.toLowerCase();
  });
  if (jaExiste) {
    mostrar('"' + palavra + '" já está na lista.');
    return;
  }

  const item = document.createElement("li");

  const texto = document.createElement("span");
  texto.className = "texto";
  texto.textContent = palavra;

  const btnRemover = document.createElement("button");
  btnRemover.className = "remover";
  btnRemover.type = "button";
  btnRemover.textContent = "X";
  btnRemover.setAttribute("aria-label", "Remover " + palavra);
  btnRemover.addEventListener("click", function () {
    item.remove();
  });

  item.appendChild(texto);
  item.appendChild(btnRemover);
  lista.appendChild(item);

  input.value = "";
  input.focus();
  mostrar("");
}

btnAdicionar.addEventListener("click", adicionarPalavra);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") adicionarPalavra();
});
