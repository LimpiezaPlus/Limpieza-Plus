const numeroWhatsApp = "5493412828076";

const formulario = document.getElementById("formulario-presupuesto");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const tipo = document.getElementById("tipo").value;
    const frecuencia = document.getElementById("frecuencia").value;
    const direccion = document.getElementById("direccion").value.trim();
    const pisos = document.getElementById("pisos").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !telefono || !direccion) { alert("Completá nombre, teléfono y dirección o barrio."); return; }
    const lineas = [
        "Hola, quiero solicitar un presupuesto de Limpieza+.",
        "",
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Tipo de lugar: ${tipo}`,
        `Frecuencia: ${frecuencia}`,
        `Dirección o barrio: ${direccion}`
    ];

    if (pisos) {
        lineas.push(`Pisos o unidades: ${pisos}`);
    }

    if (mensaje) {
        lineas.push(`Detalles: ${mensaje}`);
    }

    const urlWhatsApp =
        `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(lineas.join("\n"))}`;

    if (typeof window.lpTrack === "function") window.lpTrack("quote_request");
    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");

});

const botonMenu = document.getElementById("menu-boton");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", function () {

    menu.classList.toggle("menu-abierto");

    if (menu.classList.contains("menu-abierto")) {
        botonMenu.textContent = "✕";
    } else {
        botonMenu.textContent = "☰";
    }

});

function cerrarMenu() {
    menu.classList.remove("menu-abierto");
    botonMenu.textContent = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
}
botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.contains("menu-abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});
menu.querySelectorAll("a").forEach(enlace => enlace.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("menu-abierto")) {
        cerrarMenu();
        botonMenu.focus();
    }
});
