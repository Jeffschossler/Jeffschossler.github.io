// =========================================================
// 1. MENU DO CELULAR: abre e fecha ao clicar no botão
// =========================================================
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", aberto);
});

// Fecha o menu quando o usuário clica em um link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  });
});

// =========================================================
// 2. ANO AUTOMÁTICO NO RODAPÉ
// =========================================================
document.getElementById("ano").textContent = new Date().getFullYear();

// =========================================================
// 3. ANIMAÇÃO AO ROLAR A PÁGINA
// O IntersectionObserver avisa quando um elemento aparece na tela.
// Quando aparece, adicionamos a classe "visible" (definida no CSS).
// =========================================================
const observer = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target); // anima só uma vez
      }
    });
  },
  { threshold: 0.15 } // dispara quando 15% do elemento está visível
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
