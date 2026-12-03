/* musica.js
   Música de fundo que começa no clique do "Entrar" e continua nas outras páginas.
   O arquivo da música fica na mesma pasta dos arquivos .html (sem subpasta). */
(function () {
  var ARQUIVO = encodeURIComponent(
    "Dragon Ball Super OST - Batalha Final (Instrumental) [Original] [t1dNyyKeOUw].mp3"
  );
  var VOLUME = 0.5;

  var K_INICIADA = "musicaIniciada"; // a música já foi iniciada alguma vez?
  var K_QUER = "musicaQuer"; // o usuário quer ela tocando?
  var K_TEMPO = "musicaTempo"; // ponto onde parou (segundos)

  function ler(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function gravar(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  var audio = new Audio(ARQUIVO);
  audio.loop = true;
  audio.volume = VOLUME;
  audio.preload = "auto";

  var quer = ler(K_QUER) === "1";
  var botao = null;

  var pronto = false; // só salva o tempo depois de restaurar o ponto anterior

  function salvarTempo() {
    if (!pronto) return; // evita gravar 0 antes da música carregar
    var atual = audio.currentTime || 0;
    var antigo = parseFloat(ler(K_TEMPO)) || 0;
    if (atual < 0.5 && antigo > 5) return; // nunca troca um bom ponto salvo por ~0
    gravar(K_TEMPO, String(atual));
  }

  function aplicarTempo() {
    if (pronto) return;
    pronto = true;
    var t = parseFloat(ler(K_TEMPO));
    if (t > 0 && t < audio.duration) audio.currentTime = t;
  }

  function tocar() {
    var p = audio.play();
    if (p && p.catch) {
      p.catch(function () {
        // O navegador bloqueou o som sem clique: tenta de novo no primeiro gesto
        function retomar() {
          if (quer) audio.play().catch(function () {});
          ["click", "keydown", "touchstart"].forEach(function (ev) {
            document.removeEventListener(ev, retomar);
          });
        }
        ["click", "keydown", "touchstart"].forEach(function (ev) {
          document.addEventListener(ev, retomar);
        });
      });
    }
  }

  function atualizarBotao() {
    if (!botao) return;
    botao.textContent = quer ? "🔊" : "🔇";
    botao.title = quer ? "Pausar música" : "Tocar música";
    botao.setAttribute("aria-label", botao.title);
  }

  function criarBotao() {
    if (botao || !document.body) return;
    botao = document.createElement("button");
    botao.type = "button";
    botao.style.cssText =
      "position:fixed;right:16px;bottom:16px;z-index:9998;width:46px;height:46px;" +
      "border:0;border-radius:50%;background:#ff7a00;color:#fff;font-size:1.3rem;" +
      "cursor:pointer;box-shadow:0 0 14px rgba(255,170,0,.7);";
    botao.addEventListener("click", function () {
      quer = !quer;
      gravar(K_QUER, quer ? "1" : "0");
      if (quer) tocar(); else audio.pause();
      atualizarBotao();
    });
    document.body.appendChild(botao);
    atualizarBotao();
  }

  // Chamada quando o login é válido
  function iniciar() {
    // Se a música já está tocando, não faz nada (não recomeça)
    if (quer && !audio.paused) return;
    quer = true;
    gravar(K_INICIADA, "1");
    gravar(K_QUER, "1");
    tocar();
    criarBotao();
    atualizarBotao();
  }
  window.iniciarMusica = iniciar;

  // Retoma do ponto onde parou na página anterior
  audio.addEventListener("loadedmetadata", aplicarTempo);
  if (audio.readyState >= 1) aplicarTempo();

  // Garantia: se ao começar a tocar ela estiver no início, volta para o ponto salvo
  audio.addEventListener(
    "playing",
    function () {
      var t = parseFloat(ler(K_TEMPO));
      if (t > 5 && audio.currentTime < 1 && t < audio.duration) {
        audio.currentTime = t;
      }
    },
    { once: true }
  );

  setInterval(salvarTempo, 1000);
  window.addEventListener("pagehide", salvarTempo);
  window.addEventListener("beforeunload", salvarTempo);

  function ligar() {
    if (ler(K_INICIADA) === "1") {
      criarBotao();
      if (quer) tocar();
    }

    // Na página de login: começa a música junto com o clique em "Entrar"
    var btnEntrar = document.getElementById("btnEntrar");
    if (btnEntrar) {
      btnEntrar.addEventListener("click", function () {
        var email = document.getElementById("email");
        var senha = document.getElementById("senha");
        var emailOk = email && email.value.indexOf("@") > 0;
        var senhaOk = senha && senha.value.length > 0;
        if (emailOk && senhaOk) iniciar();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ligar);
  } else {
    ligar();
  }
})();
