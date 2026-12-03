function lerNumero(msg) {
  const texto = prompt(msg);
  if (texto === null) return null;
  return parseFloat(texto.replace(",", "."));
}

// anima o número de 0 até o valor final
function animarContagem(elemento, valorFinal, duracao) {
  duracao = duracao || 2000; // tempo total em milissegundos
  const inicio = performance.now();

  // cancela uma animação anterior do mesmo elemento
  if (elemento._anim) cancelAnimationFrame(elemento._anim);

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    // easing: começa rápido e desacelera no final
    const suave = 1 - Math.pow(1 - progresso, 3);
    const atual = valorFinal * suave;

    elemento.textContent = Number.isInteger(valorFinal)
      ? Math.round(atual).toLocaleString("pt-BR")
      : atual.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

    if (progresso < 1) {
      elemento._anim = requestAnimationFrame(passo);
    }
  }

  elemento.textContent = "0";
  elemento._anim = requestAnimationFrame(passo);
}

// FUSÃO DE DUPLA
document.getElementById("btnDupla").addEventListener("click", function () {
  const a = lerNumero("Poder do 1º guerreiro:");
  if (a === null) return;
  const b = lerNumero("Poder do 2º guerreiro:");
  if (b === null) return;

  if (isNaN(a) || isNaN(b)) {
    alert("Digite apenas números válidos!");
    return;
  }

  const total = a + b;
  document.getElementById("listaDupla").textContent = a + " + " + b + " = " + total;
  animarContagem(document.getElementById("resultadoDupla"), total);
});

// GENKI DAMA DE PODERES
document.getElementById("btnGenki").addEventListener("click", function () {
  let total = 0;
  const valores = [];

  while (true) {
    const texto = prompt("Poder do guerreiro " + (valores.length + 1) + " (ou 's' para parar):");
    if (texto === null || texto.trim().toLowerCase() === "s") break;

    const n = parseFloat(texto.replace(",", "."));
    if (isNaN(n)) {
      alert("Valor inválido, tente de novo.");
      continue;
    }
    valores.push(n);
    total += n;
  }

  if (valores.length === 0) {
    document.getElementById("listaGenki").textContent = "Nenhum valor informado.";
    return;
  }

  document.getElementById("listaGenki").textContent = valores.join(" + ") + " = " + total;
  animarContagem(document.getElementById("resultadoGenki"), total, 3000);
});