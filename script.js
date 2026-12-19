const numeroWhatsApp = "5493412828076";
const formulario = document.getElementById("formulario-presupuesto");
const selectorServicio = document.getElementById("tipo");
const serviciosCotizados = {
    consorcio: "Limpieza integral de consorcio",
    obra: "Limpieza de final de obra",
    mudanza: "Limpieza para mudanza"
};
function mostrarCamposDelServicio() {
    const grupo = selectorServicio.value === "consorcio" ? "building" : "once";
    formulario.querySelectorAll("[data-case]").forEach(campo => {
        campo.hidden = campo.dataset.case !== grupo;
    });
}
selectorServicio.addEventListener("change", mostrarCamposDelServicio);
document.querySelectorAll("a[data-servicio]").forEach(enlace => {
    enlace.addEventListener("click", () => {
        selectorServicio.value = enlace.dataset.servicio;
        mostrarCamposDelServicio();
    });
});
window.addEventListener("pageshow", mostrarCamposDelServicio);
mostrarCamposDelServicio();

formulario.addEventListener("submit", event => {
    event.preventDefault();
    const valor = id => document.getElementById(id).value.trim();
    const nombre = valor("nombre"), telefono = valor("telefono"), direccion = valor("direccion");
    const servicio = selectorServicio.value;
    if (!nombre || !telefono || !direccion || !Object.hasOwn(serviciosCotizados, servicio)) {
        alert("Completá nombre, teléfono, dirección o barrio, y elegí un servicio.");
        return;
    }
    const lineas = [
        "Hola, quisiera pedir un presupuesto.",
        "",
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Servicio: ${serviciosCotizados[servicio]}`,
        `Dirección o barrio: ${direccion}`
    ];
    if (servicio === "consorcio") {
        lineas.push(`Frecuencia: ${valor("frecuencia")}`);
        if (valor("pisos")) lineas.push(`Pisos o unidades: ${valor("pisos")}`);
    } else {
        if (valor("superficie")) lineas.push(`Superficie aproximada: ${valor("superficie")}`);
        if (valor("fecha")) {
            const [anio, mes, dia] = valor("fecha").split("-");
            lineas.push(`Fecha estimada: ${dia}/${mes}/${anio}`);
        }
    }
    if (valor("mensaje")) lineas.push(`Detalles: ${valor("mensaje")}`);
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(lineas.join("\n"))}`;
    if (typeof window.lpTrack === "function") window.lpTrack("quote_request");
    window.open(url, "_blank", "noopener,noreferrer");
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

