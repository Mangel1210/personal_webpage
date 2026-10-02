const button = document.getElementById("hide_button");
const nav = document.getElementById("menu");
const header = document.querySelector("header");
const a1 = document.getElementById("ref_1");
const a2 = document.getElementById("ref_2");
const a3 = document.getElementById("ref_3");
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

a1.addEventListener("click", (e) => {
    e.preventDefault();
    
    if(ancho <= 728){
        window.scrollTo({ top:altura1 - 170, behavior: 'smooth' });
        
    } else {
        window.scrollTo({ top:altura1, behavior:'smooth' });
        
    }
    
});

a2.addEventListener("click", (e) => {
    e.preventDefault();
    if(ancho <= 728){
        window.scrollTo({ top: altura1+altura2 - 170, behavior:'smooth' });
    } else {
        window.scrollTo({ top:altura1+altura2, behavior:'smooth' });
    }
});

a3.addEventListener("click", (e) => {
    e.preventDefault();
    if(ancho <= 728){
        window.scrollTo({ top: altura1+altura2+altura3-200, behavior:"smooth" });
    } else {
        window.scrollTo({ top:altura1+altura2+altura3, behavior:"smooth" });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const aboutSection = document.getElementById("about");

    if (header && aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Si la sección "about" entra o está sobre la vista, oculta la barra
                if (entry.isIntersecting) {
                    header.classList.add("header-hidden");
                } else {
                    // Si se hace scroll hacia arriba (antes de #about), vuelve a mostrarla
                    if (window.scrollY < aboutSection.offsetTop) {
                        header.classList.remove("header-hidden");
                    }
                }
            });
        }, {
            // Se activa justo en cuanto el borde superior de #about toca el viewport
            rootMargin: "0px 0px -100% 0px",
            threshold: 0
        });

        observer.observe(aboutSection);
    }
});
