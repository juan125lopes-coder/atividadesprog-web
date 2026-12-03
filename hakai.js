/* hakai.js
   Ao clicar no X de uma palavra-chave: o GIF do Bills aparece soltando o poder,
   a palavra é atingida, se desfaz em pó e some.
   Salve o GIF em: imagens/bills.gif  (ou troque o nome logo abaixo). */
(function () {
  /* ===== AJUSTES (mexa aqui se precisar) ===== */
  var GIF = "imagens/bills.gif"; // caminho do seu GIF
  var ESPELHAR = false; // o Bills do seu GIF aponta para a direita, então ele fica à esquerda da palavra; true inverte (fica à direita)
  var ALTURA = "min(50vh, 360px)"; // tamanho do GIF
  var DELAY_IMPACTO = 1200; // ms do início do GIF até o poder acertar a palavra
  var DURACAO_TOTAL = 2600; // ms que o GIF fica na tela (use a duração dele)
  /* ========================================== */

  var animando = false;
  var reduzir =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = document.createElement("style");
  css.textContent =
    ".hakai-gif{position:fixed;top:0;z-index:10000;pointer-events:none;height:" + ALTURA + ";aspect-ratio:630/617;}" +
    ".hakai-gif img{height:100%;width:100%;object-fit:contain;display:block;}" +
    ".hakai-gif .hakai-emoji{font-size:min(20vh,7rem);line-height:1;display:block;}" +
    ".hakai-po{position:fixed;z-index:10001;width:8px;height:8px;pointer-events:none;" +
    "background:#b388ff;box-shadow:0 0 8px #d1a8ff;}";
  document.head.appendChild(css);

  // carrega o GIF antes para aparecer rápido
  var pre = new Image();
  pre.src = GIF;

  function esperar(ms) {
    return new Promise(function (ok) { setTimeout(ok, ms); });
  }
  function anim(el, frames, opcoes) {
    return el.animate(frames, opcoes).finished.catch(function () {});
  }
  function aleatorio(min, max) {
    return min + Math.random() * (max - min);
  }

  async function hakai(btn, li) {
    animando = true;
    var caixa = null;
    var inicio = performance.now();

    function liberarClique() {
      btn.dataset.hakaiOk = "1";
      btn.click();
      // se a remoção normal não tirar o item, ele volta ao normal
      setTimeout(function () {
        if (li.isConnected) li.getAnimations().forEach(function (a) { a.cancel(); });
      }, 900);
    }

    try {
      li.scrollIntoView({ block: "nearest", behavior: "instant" });
      var r = li.getBoundingClientRect();
      var alvoX = r.left + r.width / 2;
      var alvoY = r.top + r.height / 2;

      // GIF do Bills (o ?v= faz o GIF começar sempre do primeiro quadro)
      caixa = document.createElement("div");
      caixa.className = "hakai-gif";
      var img = new Image();
      img.alt = "";
      // tenta o caminho certo e, se falhar, algumas variações comuns do nome
      var caminhos = [
        GIF + "?v=" + Date.now(),
        GIF,
        "imagens/Bills.gif",
        "imagens/bills.png",
        "imagens/Bills.png",
        "bills.gif"
      ];
      var tentativa = 0;
      img.src = caminhos[0];
      img.onerror = function () {
        tentativa++;
        if (tentativa < caminhos.length) {
          img.src = caminhos[tentativa];
          return;
        }
        console.warn("hakai.js: não achei o GIF. Tentei: " + caminhos.slice(1).join(" | "));
        var e = document.createElement("div");
        e.className = "hakai-emoji";
        var carinha = document.createElement("span");
        carinha.className = "hakai-emoji";
        carinha.textContent = "😼";
        var aviso = document.createElement("span");
        aviso.style.cssText =
          "display:block;font-size:.8rem;background:rgba(0,0,0,.75);color:#fff;" +
          "padding:2px 8px;border-radius:6px;";
        aviso.textContent = "GIF não encontrado: " + GIF;
        e.appendChild(carinha);
        e.appendChild(aviso);
        if (img.parentNode) img.replaceWith(e);
      };
      if (ESPELHAR) img.style.transform = "scaleX(-1)";
      caixa.appendChild(img);

      document.body.appendChild(caixa);

      // a bola de energia fica a ~90% da largura e ~27% da altura do GIF:
      // posiciona o GIF para a bola cair em cima da palavra
      // em telas estreitas o GIF diminui para o Bills caber ao lado da palavra
      var folga = ESPELHAR ? window.innerWidth - alvoX : alvoX;
      var hMax = Math.max(150, folga * 1.09);
      if (caixa.offsetHeight > hMax) caixa.style.height = hMax + "px";

      var w = caixa.offsetWidth;
      var h = caixa.offsetHeight;
      var esq = ESPELHAR ? alvoX - w * 0.1 : alvoX - w * 0.9;
      // sem "prender" na tela: assim a bola cai exatamente no centro da palavra
      caixa.style.left = esq + "px";
      caixa.style.top = alvoY - h * 0.27 + "px";

      anim(caixa, [{ opacity: 0 }, { opacity: 1 }], { duration: 150, fill: "forwards" });

      // espera o poder chegar na palavra
      await esperar(DELAY_IMPACTO);

      // impacto: a palavra treme e brilha
      await anim(
        li,
        [
          { transform: "translateX(0)", filter: "none" },
          { transform: "translateX(-5px)", filter: "brightness(2) hue-rotate(260deg)" },
          { transform: "translateX(5px)", filter: "brightness(2.4) hue-rotate(260deg)" },
          { transform: "translateX(-4px)", filter: "brightness(2) hue-rotate(260deg)" },
          { transform: "translateX(0)", filter: "brightness(2) hue-rotate(260deg)" }
        ],
        { duration: 300 }
      );

      // a palavra se desfaz em pó
      var k;
      for (k = 0; k < 24; k++) {
        (function () {
          var po = document.createElement("div");
          po.className = "hakai-po";
          po.style.left = r.left + Math.random() * r.width + "px";
          po.style.top = r.top + Math.random() * r.height + "px";
          document.body.appendChild(po);
          anim(
            po,
            [
              { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
              {
                transform:
                  "translate(" + aleatorio(-70, 70) + "px," + aleatorio(-90, -10) +
                  "px) rotate(" + aleatorio(-180, 180) + "deg)",
                opacity: 0
              }
            ],
            { duration: aleatorio(500, 850), easing: "ease-out" }
          ).then(function () { po.remove(); });
        })();
      }

      await anim(
        li,
        [
          { opacity: 1, transform: "scale(1)", filter: "brightness(2) hue-rotate(260deg)" },
          { opacity: 0, transform: "scale(0.7)", filter: "grayscale(1) blur(6px)" }
        ],
        { duration: 550, easing: "ease-in", fill: "forwards" }
      );

      // remove de verdade (o atividade5.js faz o resto)
      liberarClique();

      // deixa o GIF terminar e some
      var falta = DURACAO_TOTAL - (performance.now() - inicio);
      if (falta > 0) await esperar(falta);
      await anim(caixa, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
      caixa.remove();
      caixa = null;
    } catch (erro) {
      if (caixa) caixa.remove();
      liberarClique();
    }
    animando = false;
  }

  // intercepta o clique no X
  document.addEventListener(
    "click",
    function (e) {
      var btn = e.target.closest('button, [role="button"], .remover, .excluir');
      if (!btn) return;
      var lista = document.getElementById("listaPalavras");
      if (!lista || !lista.contains(btn)) return;

      if (btn.dataset.hakaiOk) { // clique "liberado" pela animação
        delete btn.dataset.hakaiOk;
        return;
      }
      var li = btn.closest("li");
      if (!li) return;

      e.stopPropagation();
      e.preventDefault();
      if (animando) return;

      if (reduzir) {
        btn.dataset.hakaiOk = "1";
        btn.click();
        return;
      }
      hakai(btn, li);
    },
    true
  );
})();
