// tarjetas.js · crea las tarjetas de producto y el cuadro de detalle (se usa en inicio y tienda)

// Devuelve el HTML de una tarjeta usando destructuring y template strings
function crearTarjeta({ id, nombre, categoria, precio, descripcion, imagen, etiqueta }) {
  const claseEtiqueta = etiqueta === "Oferta" ? "etiqueta--oferta" : etiqueta === "Nuevo" ? "etiqueta--nuevo" : "";
  const mensaje = `Hola NandoTech, quiero información de: ${nombre}`;

  return `
    <article class="tarjeta-producto">
      <div class="tarjeta-producto__imagen">
        <img src="images/${imagen}" alt="${nombre}" width="900" height="675" loading="lazy" />
        <span class="etiqueta ${claseEtiqueta}">${etiqueta}</span>
      </div>
      <div class="tarjeta-producto__cuerpo">
        <p class="tarjeta-producto__categoria">${NOMBRES_CATEGORIA[categoria]}</p>
        <h3>${nombre}</h3>
        <p class="tarjeta-producto__descripcion">${descripcion}</p>
        <p class="precio"><small>Desde </small>${formatearPrecio(precio)}</p>
        <div class="acciones">
          <button class="boton boton--secundario boton--chico" type="button" data-detalle="${id}">Ver detalle</button>
          <a class="boton boton--chico" href="${enlaceWhatsApp(mensaje)}" target="_blank" rel="noopener">Consultar</a>
        </div>
      </div>
    </article>`;
}

// Pinta una lista de productos dentro de un contenedor
function mostrarProductos(contenedor, lista) {
  contenedor.innerHTML = lista.map(crearTarjeta).join("");
}

// ---------- Cuadro de detalle (elemento <dialog>) ----------
const dialogo = document.querySelector("#detalle");

if (dialogo) {
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-detalle]");
    if (!boton) return;

    const producto = PRODUCTOS.find((p) => p.id === Number(boton.dataset.detalle));
    const { nombre, categoria, precio, descripcion, detalles, imagen } = producto;

    dialogo.querySelector("img").src = `images/${imagen}`;
    dialogo.querySelector("img").alt = nombre;
    dialogo.querySelector("[data-d-categoria]").textContent = NOMBRES_CATEGORIA[categoria];
    dialogo.querySelector("[data-d-nombre]").textContent = nombre;
    dialogo.querySelector("[data-d-descripcion]").textContent = descripcion;
    dialogo.querySelector("[data-d-precio]").textContent = formatearPrecio(precio);
    dialogo.querySelector("[data-d-lista]").innerHTML = detalles.map((d) => `<li>${d}</li>`).join("");
    dialogo.querySelector("[data-d-whatsapp]").href = enlaceWhatsApp(`Hola NandoTech, quiero comprar: ${nombre}`);
    dialogo.showModal();
  });

  dialogo.querySelector("[data-d-cerrar]").addEventListener("click", () => dialogo.close());
  // clic fuera del cuadro (sobre el fondo oscuro) también lo cierra
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });
}

// ---------- Productos destacados de la página de inicio ----------
const destacados = document.querySelector("#destacados");
if (destacados) {
  mostrarProductos(
    destacados,
    PRODUCTOS.filter((p) => p.destacado)
  );
}
