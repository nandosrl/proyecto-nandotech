// tienda.js · búsqueda, filtro por categoría y orden del catálogo

const lista = document.querySelector("#lista-productos");
const buscador = document.querySelector("#buscador");
const ordenSelect = document.querySelector("#orden");
const chips = document.querySelectorAll("[data-categoria]");
const conteo = document.querySelector("#conteo");
const vacio = document.querySelector("#vacio");
const limpiar = document.querySelector("#limpiar");

// Estado actual de los filtros
const filtros = { categoria: "todos", busqueda: "", orden: "relevancia" };

// Quita mayúsculas y tildes para que "Teléfono" y "telefono" coincidan
const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function aplicarFiltros() {
  const termino = normalizar(filtros.busqueda.trim());

  let resultado = PRODUCTOS.filter((producto) => {
    const coincideCategoria = filtros.categoria === "todos" || producto.categoria === filtros.categoria;
    const coincideTexto = normalizar(`${producto.nombre} ${producto.descripcion}`).includes(termino);
    return coincideCategoria && coincideTexto;
  });

  if (filtros.orden === "menor") resultado = [...resultado].sort((a, b) => a.precio - b.precio);
  if (filtros.orden === "mayor") resultado = [...resultado].sort((a, b) => b.precio - a.precio);

  mostrarProductos(lista, resultado);
  vacio.hidden = resultado.length > 0;
  conteo.textContent =
    resultado.length === 1 ? "Mostrando 1 producto" : `Mostrando ${resultado.length} productos`;
}

function marcarChip(categoria) {
  chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.categoria === categoria)));
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filtros.categoria = chip.dataset.categoria;
    marcarChip(filtros.categoria);
    aplicarFiltros();
  });
});

buscador.addEventListener("input", () => {
  filtros.busqueda = buscador.value;
  aplicarFiltros();
});

ordenSelect.addEventListener("change", () => {
  filtros.orden = ordenSelect.value;
  aplicarFiltros();
});

limpiar.addEventListener("click", () => {
  filtros.categoria = "todos";
  filtros.busqueda = "";
  filtros.orden = "relevancia";
  buscador.value = "";
  ordenSelect.value = "relevancia";
  marcarChip("todos");
  aplicarFiltros();
});

// Permite abrir la tienda ya filtrada: tienda.html?categoria=celulares
const categoriaUrl = new URLSearchParams(location.search).get("categoria");
if (categoriaUrl && NOMBRES_CATEGORIA[categoriaUrl]) {
  filtros.categoria = categoriaUrl;
  marcarChip(categoriaUrl);
}

aplicarFiltros();
