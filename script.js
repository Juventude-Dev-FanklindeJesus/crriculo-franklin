// MENU RESPONSIVO PARA CELULARES
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const menuAberto = navLinks.classList.contains("open");
    menuToggle.textContent = menuAberto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(menuAberto));
    menuToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

// FECHAR O MENU DEPOIS DE CLICAR EM UM LINK
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});

// ATUALIZAR AUTOMATICAMENTE O ANO DO RODAPÉ
const elementoAno = document.getElementById("ano");
elementoAno.textContent = new Date().getFullYear();

// =====================================
// RODÍZIO DA GALERIA DE FOTOS
// =====================================

const slides = Array.from(document.querySelectorAll(".gallery-slide"));
const dots = Array.from(document.querySelectorAll(".gallery-dot"));
const botaoAnterior = document.getElementById("gallery-prev");
const botaoProximo = document.getElementById("gallery-next");
const galeria = document.getElementById("gallery-viewport");

let fotoAtual = 0;
let temporizadorGaleria = null;
const intervaloGaleria = 5000;

function mostrarFoto(indice) {
    if (slides.length === 0) return;

    fotoAtual = (indice + slides.length) % slides.length;

    slides.forEach(function (slide, index) {
        const ativa = index === fotoAtual;
        slide.classList.toggle("active", ativa);
        slide.setAttribute("aria-hidden", String(!ativa));
    });

    dots.forEach(function (dot, index) {
        const ativo = index === fotoAtual;
        dot.classList.toggle("active", ativo);
        dot.setAttribute("aria-current", String(ativo));
    });
}

function proximaFoto() {
    mostrarFoto(fotoAtual + 1);
}

function fotoAnterior() {
    mostrarFoto(fotoAtual - 1);
}

function iniciarRodizio() {
    pararRodizio();
    temporizadorGaleria = window.setInterval(proximaFoto, intervaloGaleria);
}

function pararRodizio() {
    if (temporizadorGaleria !== null) {
        window.clearInterval(temporizadorGaleria);
        temporizadorGaleria = null;
    }
}

if (slides.length > 0 && botaoAnterior && botaoProximo) {
    botaoAnterior.addEventListener("click", function () {
        fotoAnterior();
        iniciarRodizio();
    });

    botaoProximo.addEventListener("click", function () {
        proximaFoto();
        iniciarRodizio();
    });

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            mostrarFoto(index);
            iniciarRodizio();
        });
    });

    // Pausar o rodízio enquanto a pessoa observa ou usa a galeria.
    if (galeria) {
        galeria.addEventListener("mouseenter", pararRodizio);
        galeria.addEventListener("mouseleave", iniciarRodizio);
        galeria.addEventListener("focusin", pararRodizio);
        galeria.addEventListener("focusout", iniciarRodizio);
    }

    mostrarFoto(0);
    iniciarRodizio();
}

console.log("Portfólio de Franklin carregado com sucesso!");
