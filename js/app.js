function scrollToSection() {
    document.getElementById("info").scrollIntoView({
        behavior: "smooth"
    });
}

/* EJEMPLO DINÁMICO */
let textos = [
    "Amistad Fuertes",
    "Un Lugar para Crecer",
    "Bienvenido a Casa"
];

let i = 0;

setInterval(() => {
    document.getElementById("titulo").innerText = textos[i];
    i = (i + 1) % textos.length;
}, 4000);
