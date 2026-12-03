
/* musica.js
   Música iniciada exclusivamente pelo botão Entrar.
*/

(function () {
  var ARQUIVO = "batalha-final.mp3";
  var VOLUME = 0.5;

  var audio = new Audio(ARQUIVO);
  audio.loop = true;
  audio.volume = VOLUME;
  audio.preload = "auto";

  var K_QUER = "musicaQuer";
  var K_TEMPO = "musicaTempo";

  function ler(chave) {
    try {
      return localStorage.getItem(chave);
    } catch (e) {
      return null;
    }
  }

  function gravar(chave, valor) {
    try {
      localStorage.setItem(chave, valor);
    } catch (e) {}
  }

  var quer = ler(K_QUER) === "1";
  var pronto = false;

  function restaurarTempo() {
    if (pronto) return;

    pronto = true;

    var tempo = parseFloat(ler(K_TEMPO)) || 0;

    if (tempo > 0 && tempo < audio.duration) {
      audio.currentTime = tempo;
    }
  }

  audio.addEventListener("loadedmetadata", restaurarTempo);

  function iniciar() {
    quer = true;
    gravar(K_QUER, "1");

    var promessa = audio.play();

    if (promessa && promessa.catch) {
      promessa.catch(function (erro) {
        console.log("Não foi possível iniciar a música:", erro);
      });
    }
  }

  window.iniciarMusica = iniciar;

  function salvarTempo() {
    if (!audio.paused && !isNaN(audio.currentTime)) {
      gravar(K_TEMPO, String(audio.currentTime));
    }
  }

  window.addEventListener("pagehide", salvarTempo);
  window.addEventListener("beforeunload", salvarTempo);

  setInterval(salvarTempo, 1000);

  function ligar() {
    if (quer) {
      if (audio.readyState >= 1) restaurarTempo();

      // Tenta continuar nas outras páginas.
      audio.play().catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ligar);
  } else {
    ligar();
  }
})();
