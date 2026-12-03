
const form = document.getElementById("formLogin");
const sucesso = document.getElementById("sucesso");

const campos = [
  {
    input: document.getElementById("email"),
    erro: document.getElementById("erroEmail"),
    nome: "E-mail"
  },
  {
    input: document.getElementById("senha"),
    erro: document.getElementById("erroSenha"),
    nome: "Senha"
  }
];

// Marca os campos com erro
function marcarErro(campo) {
  campo.input.classList.add("invalido");

  campo.erro.textContent =
    "O campo " + campo.nome + " deve ser preenchido.";
}

// Remove os erros
function limparErro(campo) {
  campo.input.classList.remove("invalido");
  campo.erro.textContent = "";
}

// Validação do formulário
form.addEventListener("submit", function (e) {

  e.preventDefault();

  sucesso.textContent = "";

  let valido = true;

  campos.forEach(function (campo) {

    if (campo.input.value.trim() === "") {

      marcarErro(campo);
      valido = false;

    } else {

      limparErro(campo);

    }

  });

  // Se os campos estiverem preenchidos
  if (valido) {

    sucesso.textContent =
      "Login realizado com sucesso! Redirecionando...";

    // Inicia a música diretamente no envio do formulário
    if (window.audioFundo) {

      window.iniciarMusica();

    } else {

      console.error("O arquivo musica.js não foi carregado!");

    }

    // Aguarda antes de mudar de página
    setTimeout(function () {

      window.location.href = "att1cc.html";

    }, 2000);

  }

});

// Remove os erros enquanto o usuário digita
campos.forEach(function (campo) {

  campo.input.addEventListener("input", function () {

    if (campo.input.value.trim() !== "") {

      limparErro(campo);

    }

  });

});
