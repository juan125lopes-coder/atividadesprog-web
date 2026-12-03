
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

function marcarErro(campo) {
  campo.input.classList.add("invalido");
  campo.erro.textContent =
    "O campo " + campo.nome + " deve ser preenchido.";
}

function limparErro(campo) {
  campo.input.classList.remove("invalido");
  campo.erro.textContent = "";
}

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

  if (valido) {

    sucesso.textContent =
      "Login realizado com sucesso! Redirecionando...";

    // Inicia a música após o clique do usuário
    if (typeof window.iniciarMusica === "function") {
      window.iniciarMusica();
    } else {
      console.error("A função iniciarMusica não foi encontrada!");
    }

    // Aguarda antes de mudar de página
    setTimeout(function () {
      window.location.href = "att1cc.html";
    }, 1500);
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
