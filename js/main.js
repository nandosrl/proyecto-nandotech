// main.js · comportamiento común a todas las páginas
// (menú móvil, tema claro/oscuro, enlace activo, estado del negocio, animación al desplazar)

const raiz = document.documentElement;

// ---------- 1. Menú desplegable en móvil ----------
const menuBoton = document.querySelector("#menu-boton");
const menu = document.querySelector("#menu-principal");

function cerrarMenu() {
  menu.classList.remove("abierto");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

menuBoton.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuBoton.setAttribute("aria-expanded", String(abierto));
  menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) cerrarMenu();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarMenu();
});

// ---------- 2. Cambio de tema (claro / oscuro) ----------
const temaBoton = document.querySelector("#tema-boton");

function actualizarBotonTema() {
  const oscuro = raiz.dataset.tema === "oscuro";
  temaBoton.setAttribute("aria-pressed", String(oscuro));
  temaBoton.setAttribute("aria-label", oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
  temaBoton.querySelector("span").textContent = oscuro ? "Tema claro" : "Tema oscuro";
}

temaBoton.addEventListener("click", () => {
  const nuevo = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
  raiz.dataset.tema = nuevo;
  try {
    localStorage.setItem("nandotech-tema", nuevo); // recuerda la elección del visitante
  } catch (error) {
    // si el navegador bloquea el almacenamiento, el tema simplemente no se recuerda
  }
  actualizarBotonTema();
});
actualizarBotonTema();

// ---------- 3. Marca el enlace de la página actual ----------
const paginaActual = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navegacion__lista a").forEach((enlace) => {
  if (enlace.getAttribute("href") === paginaActual) {
    enlace.setAttribute("aria-current", "page");
  }
});

// ---------- 4. Año del pie de página ----------
document.querySelectorAll("[data-anio]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ---------- 5. Estado "Abierto ahora / Cerrado" ----------
document.querySelectorAll("[data-estado-negocio]").forEach((el) => {
  const abierto = estaAbierto();
  el.dataset.abierto = String(abierto);
  el.textContent = abierto ? "Abierto ahora" : "Cerrado ahora";
});

// ---------- 6. Aparición de bloques al desplazar ----------
const bloques = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  bloques.forEach((bloque) => observador.observe(bloque));
} else {
  bloques.forEach((bloque) => bloque.classList.add("visible"));
}
