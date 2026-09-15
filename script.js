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