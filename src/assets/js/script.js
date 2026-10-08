document.addEventListener("DOMContentLoaded", () => {
    const hambButton = document.getElementById("hide_button");
    const navMenu = document.getElementById("menu");
    const header = document.querySelector("header");

    // 1. Toggle del menú hamburguesa
    if (hambButton && navMenu) {
        hambButton.addEventListener("click", () => {
            navMenu.classList.toggle("menu-active");
        });
    }

    // 2. Función dinámica para scroll exacto
    function scrollToSection(sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (!targetSection) return;

        const isMobile = window.innerWidth <= 728;

        // 1. Si estamos en móvil, cerramos el menú
        if (navMenu && navMenu.classList.contains("menu-active")) {
            navMenu.classList.remove("menu-active");
        }

        // 2. Definimos la altura del header RETRAÍDO
        // En móvil forzamos 70px (la altura de tu barra colapsada), en PC usamos offsetHeight real
        const collapsedHeaderHeight = isMobile ? 70 : (header ? header.offsetHeight : 80);

        // 3. Calculamos la posición exacta
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - collapsedHeaderHeight;

        // 4. Ejecutamos el scroll de inmediato
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }

    // 3. Asignación de eventos limpia y segura
    const eventMap = [
        { id: "ref_1", target: "about" },
        { id: "ref_2", target: "projects" },
        { id: "ref_3", target: "contact" },
        { id: "hero_1", target: "projects" },
        { id: "hero_2", target: "contact" }
    ];

    eventMap.forEach(({ id, target }) => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener("click", (e) => {
                e.preventDefault();
                scrollToSection(target);
            });
        }
    });
});
