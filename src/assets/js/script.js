const button = document.getElementById("hide_button");
const nav = document.getElementById("menu");
const header = document.querySelector("header");
const a1 = document.getElementById("ref_1");
const a2 = document.getElementById("ref_2");
const a3 = document.getElementById("ref_3");

const hero1 = document.getElementById("hero_1");
const hero2 = document.getElementById("hero_2");

const welContainer = document.getElementById("hola");
const about_container = document.getElementById("about");
const projContainer = document.getElementById("projects");
const aNav = [...document.querySelectorAll("nav a")];
const altura0 = header.offsetHeight; 
const altura1 = welContainer.offsetHeight;
const altura2 = about_container.offsetHeight;
const altura3 = projContainer.offsetHeight;
const ancho = window.innerWidth;
let menu_state = true;

document.addEventListener("DOMContentLoaded", () => {
    const hambButton = document.getElementById("hide_button");
    const navMenu = document.getElementById("menu");
    const navLinks = document.querySelectorAll("#menu a");

    // Alternar apertura y cierre del menú
    if (hambButton && navMenu) {
        hambButton.addEventListener("click", () => {
            navMenu.classList.toggle("menu-active");
        });
    }

    // Cerrar el menú automáticamente al hacer clic en cualquier enlace
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("menu-active")) {
                navMenu.classList.remove("menu-active");
            }
        });
    });
});

button.addEventListener("click", () => {
    if(nav.classList.contains("menu-hidde")){
        nav.classList.remove("menu-hidde")
        header.classList.remove("ch-height");
    } else {
        nav.classList.add("menu-hidde");
        header.classList.add("ch-height");
    }
});

// Función para hacer scroll exacto descontando la altura del header
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    const header = document.querySelector("header");

    if (!targetSection) return;

    // Altura del header si existe, o 0 si está oculto/ausente
    const headerOffset = header ? header.offsetHeight : 0;

    // Posición absoluta de la sección respecto a todo el documento
    const elementPosition = targetSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
    });
}

// Navegación del Header
a1.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("about"); // O tu ID correspondiente a inicio
});

a2.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("projects");
});

a3.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("contact");
});

// Botones Hero
hero1.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("projects"); // Llega exactamente al inicio de #projects sin cortes
});

hero2.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("contact"); // O tu sección final
});
