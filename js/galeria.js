// galeria.js · slideshow accesible (botones, puntos, teclado y avance automático)

const galeria = document.querySelector("#galeria");

if (galeria) {
  const pista = galeria.querySelector(".galeria__pista");
  const diapositivas = galeria.querySelectorAll(".galeria__diapositiva");
  const contenedorPuntos = galeria.querySelector(".galeria__puntos");
  const total = diapositivas.length;
  let actual = 0;
  let temporizador = null;

  // Crea un punto por diapositiva
  diapositivas.forEach((_, indice) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "galeria__punto";
    punto.setAttribute("aria-label", `Ir a la imagen ${indice + 1} de ${total}`);
    punto.addEventListener("click", () => {
      irA(indice);
      reiniciarAutomatico();
    });
    contenedorPuntos.appendChild(punto);
  });
  const puntos = contenedorPuntos.querySelectorAll(".galeria__punto");

  function irA(indice) {
    actual = (indice + total) % total; // da la vuelta al llegar al final
    pista.style.transform = `translateX(-${actual * 100}%)`;
    diapositivas.forEach((d, i) => d.setAttribute("aria-hidden", String(i !== actual)));
    puntos.forEach((p, i) => p.setAttribute("aria-current", String(i === actual)));
  }

  galeria.querySelector("[data-anterior]").addEventListener("click", () => {
    irA(actual - 1);
    reiniciarAutomatico();
  });
  galeria.querySelector("[data-siguiente]").addEventListener("click", () => {
    irA(actual + 1);
    reiniciarAutomatico();
  });

  // Flechas del teclado cuando la galería tiene el foco
  galeria.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") irA(actual - 1);
    if (evento.key === "ArrowRight") irA(actual + 1);
  });

  // Avance automático (se desactiva si el visitante prefiere menos movimiento)
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function iniciarAutomatico() {
    if (reducirMovimiento) return;
    temporizador = setInterval(() => irA(actual + 1), 5000);
  }
  function detenerAutomatico() {
    clearInterval(temporizador);
  }
  function reiniciarAutomatico() {
    detenerAutomatico();
    iniciarAutomatico();
  }

  galeria.addEventListener("mouseenter", detenerAutomatico);
  galeria.addEventListener("mouseleave", iniciarAutomatico);
  galeria.addEventListener("focusin", detenerAutomatico);
  galeria.addEventListener("focusout", iniciarAutomatico);

  irA(0);
  iniciarAutomatico();
}
