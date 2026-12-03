
    // PREENCHA SOMENTE ESTES TRÊS VALORES com os dados do painel EmailJS.
    // Use a Public Key (chave pública). Nunca coloque senha ou Private Key aqui.
    const configuracaoEmail = {
      serviceId: "service_35ece3b",
      templateId: "template_936qjdw",
      publicKey: "mDxXJeEPMqCfnv6Ip"
    };

    // No modelo do EmailJS:
    // To Email: {{Email}}
    // Nome da pessoa no conteúdo: {{nomePessoa}}
    // Esta integração envia uma confirmação; não salva a proposta em um banco.
    const formulario = document.getElementById("form-contato");
    const botao = formulario.querySelector(".btn-enviar");
    const statusEnvio = document.getElementById("status-envio");
    let enviando = false;
    botao.disabled = false;

    formulario.addEventListener("submit", async function (evento) {
      evento.preventDefault();
      if (enviando) return;

      const nome = document.getElementById("nomePessoa");
      const email = document.getElementById("Email");
      nome.value = nome.value.trim();
      email.value = email.value.trim();
      if (!formulario.reportValidity()) return;

      const faltaConfiguracao = Object.values(configuracaoEmail).some(
        (valor) => !valor.trim() || /^(SEU_|SUA_)/.test(valor)
      );
      if (faltaConfiguracao) {
        statusEnvio.textContent = "O envio de e-mail ainda não foi configurado. Tente novamente mais tarde.";
        return;
      }
      if (!window.emailjs) {
        statusEnvio.textContent = "Não foi possível carregar o serviço de e-mail. Atualize a página e tente novamente.";
        return;
      }

      enviando = true;
      botao.disabled = true;
      botao.textContent = "Enviando...";
      formulario.setAttribute("aria-busy", "true");
      statusEnvio.textContent = "Enviando sua confirmação por e-mail...";

      try {
        await emailjs.sendForm(
          configuracaoEmail.serviceId,
          configuracaoEmail.templateId,
          formulario,
          { publicKey: configuracaoEmail.publicKey }
        );
        statusEnvio.textContent = "Confirmação enviada! Confira a caixa de entrada e a pasta de spam do e-mail informado.";
        formulario.reset();
      } catch (erro) {
        statusEnvio.textContent = "Não foi possível confirmar o envio. Confira seu e-mail antes de tentar novamente. Seus dados foram mantidos no formulário.";
      } finally {
        enviando = false;
        botao.disabled = false;
        botao.textContent = "Enviar Proposta";
        formulario.removeAttribute("aria-busy");
      }
    });