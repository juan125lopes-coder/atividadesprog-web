
/* musica.js
   Música de fundo do projeto Dragon Ball.
   Inicia no clique do botão Entrar e continua nas outras páginas.
*/

(function () {

    const ARQUIVO = "batalha-final.mp3";
    const VOLUME = 0.5;

    const K_INICIADA = "musicaIniciada";
    const K_QUER = "musicaQuer";
    const K_TEMPO = "musicaTempo";

    // Cria o áudio
    const audio = new Audio(ARQUIVO);

    audio.loop = true;
    audio.volume = VOLUME;
    audio.preload = "auto";

    // Disponibiliza o áudio para o arquivo de login
    window.audioFundo = audio;

    // Funções para salvar informações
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

    // Restaura o ponto anterior da música
    audio.addEventListener("loadedmetadata", function () {

        const tempo = parseFloat(ler(K_TEMPO)) || 0;

        if (tempo > 0 && tempo < audio.duration) {
            audio.currentTime = tempo;
        }

    });

    // Função principal para iniciar a música
    window.iniciarMusica = function () {

        gravar(K_INICIADA, "1");
        gravar(K_QUER, "1");

        const promessa = audio.play();

        if (promessa !== undefined) {

            promessa.then(function () {
                console.log("Música iniciada com sucesso!");

            }).catch(function (erro) {
                console.error("Não foi possível tocar a música:", erro);
            });

        }

    };

    // Salva o tempo atual
    function salvarTempo() {

        if (!audio.paused && !isNaN(audio.currentTime)) {
            gravar(K_TEMPO, String(audio.currentTime));
        }

    }

    setInterval(salvarTempo, 1000);

    window.addEventListener("pagehide", salvarTempo);
    window.addEventListener("beforeunload", salvarTempo);

    // Continua a música nas outras páginas
    function continuarMusica() {

        if (
            ler(K_INICIADA) === "1" &&
            ler(K_QUER) === "1"
        ) {

            const promessa = audio.play();

            if (promessa !== undefined) {
                promessa.catch(function (erro) {
                    console.log("Reprodução aguardando permissão:", erro);
                });
            }

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            continuarMusica
        );

    } else {

        continuarMusica();

    }

})();
