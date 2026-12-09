// Menu do celular: abre e fecha
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", aberto);
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  });
});

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Perguntas frequentes: ao abrir uma, fecha as outras
const perguntas = document.querySelectorAll(".faq details");
perguntas.forEach((pergunta) => {
  pergunta.addEventListener("toggle", () => {
    if (pergunta.open) {
      perguntas.forEach((outra) => {
        if (outra !== pergunta) outra.open = false;
      });
    }
  });
});
