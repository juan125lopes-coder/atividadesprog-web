const titulo = document.getElementById("meuTitulo");
const inputTitulo = document.getElementById("inputTitulo");
const inputCor = document.getElementById("inputCor");
const btnTitulo = document.getElementById("btnTitulo");
const btnFundo = document.getElementById("btnFundo");
const btnReset = document.getElementById("btnReset");
const mensagem = document.getElementById("mensagem");

// guarda o título original para o reset
const tituloOriginal = titulo.textContent;

// cores em português (sem acento, minúsculas)
const coresPT = {
  vermelho: "red",
  azul: "blue",
  verde: "green",
  amarelo: "yellow",
  laranja: "orange",
  roxo: "purple",
  rosa: "pink",
  preto: "black",
  branco: "white",
  cinza: "gray",
  marrom: "brown",
  ciano: "cyan",
  magenta: "magenta",
  dourado: "gold",
  prata: "silver",
  bege: "beige",
  turquesa: "turquoise",
  violeta: "violet",
  lilas: "#c8a2c8",
  vinho: "#722f37",
  salmao: "salmon",
  coral: "coral",
  indigo: "indigo",
  lavanda: "lavender",
  creme: "#fffdd0",
  carmim: "crimson",
  bordo: "#800020",
  grena: "#800000",
  "azul marinho": "navy",
  "azul claro": "lightblue",
  "azul escuro": "darkblue",
  "azul royal": "royalblue",
  "azul celeste": "skyblue",
  "verde claro": "lightgreen",
  "verde escuro": "darkgreen",
  "verde limao": "limegreen",
  "verde oliva": "olive",
  "verde musgo": "#8a9a5b",
  "rosa claro": "lightpink",
  "rosa escuro": "deeppink",
  "rosa choque": "deeppink",
  "cinza claro": "lightgray",
  "cinza escuro": "darkgray",
  "vermelho escuro": "darkred",
  "vermelho claro": "#ff6666",
  "amarelo claro": "lightyellow",
  "laranja escuro": "darkorange",
  "roxo escuro": "indigo",
  "roxo claro": "mediumpurple"
};

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function mostrar(texto) {
  mensagem.textContent = texto;
}

function alterarTitulo() {
  const novo = inputTitulo.value.trim();
  if (novo === "") {
    mostrar("Digite um título primeiro!");
    return;
  }
  titulo.textContent = novo;
  inputTitulo.value = "";
  mostrar("");
}

function alterarFundo() {
  const digitado = inputCor.value.trim();
  if (digitado === "") {
    mostrar("Digite uma cor primeiro!");
    return;
  }

  const chave = normalizar(digitado);
  // 1) tenta em português; 2) aceita também inglês, #hex e rgb()
  const cor = coresPT[chave] || digitado;

  if (!CSS.supports("color", cor)) {
    mostrar('Não conheço a cor "' + digitado + '". Tente: vermelho, azul marinho, verde limão...');
    return;
  }

  document.body.style.background = cor;
  inputCor.value = "";
  mostrar("");
}

function resetar() {
  titulo.textContent = tituloOriginal;
  document.body.style.background = ""; // volta ao fundo do CSS
  inputTitulo.value = "";
  inputCor.value = "";
  mostrar("");
}

btnTitulo.addEventListener("click", alterarTitulo);
btnFundo.addEventListener("click", alterarFundo);
btnReset.addEventListener("click", resetar);

// Enter dentro da caixinha também aplica
inputTitulo.addEventListener("keydown", function (e) {
  if (e.key === "Enter") alterarTitulo();
});
inputCor.addEventListener("keydown", function (e) {
  if (e.key === "Enter") alterarFundo();
});
