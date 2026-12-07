// Portfólio Erick Wilker — interações simples, sem frameworks

// Menu mobile: abre/fecha a navegação em telas pequenas
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("aberto");
});

// Fecha o menu ao clicar em um link (útil no mobile)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("aberto"));
});

// Ano atual automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
