// =========================================================
// VALIDAÇÃO DO FORMULÁRIO
// =========================================================
const form = document.getElementById("form");
const nome = document.getElementById("nome");
const telefone = document.getElementById("telefone");
const tratamento = document.getElementById("tratamento");
const sucesso = document.getElementById("sucesso");

// Mostra ou limpa a mensagem de erro embaixo de um campo
function mostrarErro(campo, mensagem) {
  const erro = campo.parentElement.querySelector(".error");
  erro.textContent = mensagem;
  campo.classList.toggle("invalid", mensagem !== "");
}

// Máscara do telefone: vai formatando enquanto a pessoa digita
// Ex: 51999998888 -> (51) 99999-8888
telefone.addEventListener("input", () => {
  let numeros = telefone.value.replace(/\D/g, "").slice(0, 11); // só dígitos, no máximo 11

  if (numeros.length > 6) {
    numeros = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
  } else if (numeros.length > 2) {
    numeros = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  } else if (numeros.length > 0) {
    numeros = `(${numeros}`;
  }

  telefone.value = numeros;
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar
  let valido = true;

  // Nome: pelo menos 3 letras
  if (nome.value.trim().length < 3) {
    mostrarErro(nome, "Digite seu nome completo.");
    valido = false;
  } else {
    mostrarErro(nome, "");
  }

  // Telefone: 10 ou 11 dígitos
  const digitos = telefone.value.replace(/\D/g, "");
  if (digitos.length < 10) {
    mostrarErro(telefone, "Digite um telefone válido com DDD.");
    valido = false;
  } else {
    mostrarErro(telefone, "");
  }

  // Tratamento: precisa escolher uma opção
  if (tratamento.value === "") {
    mostrarErro(tratamento, "Escolha um tratamento.");
    valido = false;
  } else {
    mostrarErro(tratamento, "");
  }

  if (valido) {
    // Em um site real, aqui os dados seriam enviados (por e-mail, WhatsApp ou servidor).
    sucesso.hidden = false;
    form.reset();
  } else {
    sucesso.hidden = true;
  }
});
