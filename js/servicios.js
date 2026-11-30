// servicios.js · cotizador interactivo y preguntas frecuentes (acordeón)

// ---------- Cotizador ----------
const selDispositivo = document.querySelector("#cot-dispositivo");
const selServicio = document.querySelector("#cot-servicio");
const resultado = document.querySelector("#cot-resultado");

if (selDispositivo) {
  // Llena la lista de servicios según el dispositivo elegido
  function cargarServicios() {
    const { fallas } = SERVICIOS[selDispositivo.value];
    selServicio.innerHTML = fallas.map(({ id, nombre }) => `<option value="${id}">${nombre}</option>`).join("");
    mostrarCotizacion();
  }

  function mostrarCotizacion() {
    const dispositivo = SERVICIOS[selDispositivo.value];
    const servicio = dispositivo.fallas.find((f) => f.id === selServicio.value);
    const { nombre, desde, hasta, tiempo } = servicio;

    resultado.querySelector("[data-cot-rango]").textContent = `${formatearPrecio(desde)} – ${formatearPrecio(hasta)}`;
    resultado.querySelector("[data-cot-tiempo]").textContent = tiempo;
    resultado.querySelector("[data-cot-whatsapp]").href = enlaceWhatsApp(
      `Hola NandoTech, necesito una cotización: ${nombre} (${dispositivo.nombre}).`
    );
  }

  selDispositivo.addEventListener("change", cargarServicios);
  selServicio.addEventListener("change", mostrarCotizacion);
  cargarServicios();
}

// ---------- Acordeón de preguntas frecuentes ----------
document.querySelectorAll(".acordeon__boton").forEach((boton) => {
  boton.addEventListener("click", () => {
    const panel = document.getElementById(boton.getAttribute("aria-controls"));
    const abrir = boton.getAttribute("aria-expanded") !== "true";

    // Solo una respuesta abierta a la vez
    document.querySelectorAll(".acordeon__boton").forEach((otro) => {
      otro.setAttribute("aria-expanded", "false");
      document.getElementById(otro.getAttribute("aria-controls")).classList.remove("abierto");
    });

    boton.setAttribute("aria-expanded", String(abrir));
    panel.classList.toggle("abierto", abrir);
  });
});
