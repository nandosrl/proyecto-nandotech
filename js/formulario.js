// formulario.js · validación del formulario de contacto en el cliente + envío a Netlify Forms

const formulario = document.querySelector("#formulario-contacto");

if (formulario) {
  const estado = document.querySelector("#estado-formulario");
  const botonEnviar = formulario.querySelector("[type=submit]");
  const mensaje = formulario.querySelector("#mensaje");
  const contador = document.querySelector("#contador");

  // Reglas de validación: cada campo devuelve un texto de error o "" si está bien
  const reglas = {
    nombre: (valor) => {
      if (!valor) return "Escribe tu nombre.";
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{3,60}$/.test(valor)) return "Usa solo letras (entre 3 y 60 caracteres).";
      return "";
    },
    correo: (valor) => {
      if (!valor) return "Escribe tu correo.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return "El correo no es válido. Ejemplo: nombre@correo.com";
      return "";
    },
    whatsapp: (valor) => {
      const limpio = valor.replace(/[\s-]/g, "");
      if (!limpio) return "Escribe tu número de WhatsApp.";
      if (!/^(09\d{8}|\+?5939\d{8})$/.test(limpio)) return "Número ecuatoriano inválido. Ejemplo: 0991234567";
      return "";
    },
    tipo: (valor) => (valor ? "" : "Elige el motivo de tu consulta."),
    mensaje: (valor) => {
      if (valor.length < 10) return "Cuéntanos un poco más (mínimo 10 caracteres).";
      if (valor.length > 500) return "El mensaje es muy largo (máximo 500 caracteres).";
      return "";
    },
    aceptar: () => (formulario.aceptar.checked ? "" : "Debes aceptar para poder responderte."),
  };

  // Valida un campo y muestra u oculta su error
  function validarCampo(nombre) {
    const campo = formulario.elements[nombre];
    const contenedor = campo.closest(".campo");
    const error = contenedor.querySelector(".campo__error");
    const texto = reglas[nombre](campo.type === "checkbox" ? "" : campo.value.trim());

    error.textContent = texto;
    contenedor.dataset.estado = texto ? "error" : "ok";
    campo.setAttribute("aria-invalid", String(Boolean(texto)));
    return texto === "";
  }

  // Valida al salir del campo y vuelve a validar mientras escribe
  Object.keys(reglas).forEach((nombre) => {
    const campo = formulario.elements[nombre];
    campo.addEventListener("blur", () => validarCampo(nombre));
    campo.addEventListener("input", () => {
      if (campo.closest(".campo").dataset.estado) validarCampo(nombre);
    });
    campo.addEventListener("change", () => validarCampo(nombre));
  });

  // Contador de caracteres del mensaje
  mensaje.addEventListener("input", () => {
    contador.textContent = `${mensaje.value.length}/500`;
  });

  function mostrarEstado(tipo, html) {
    estado.className = `formulario__estado formulario__estado--${tipo}`;
    estado.innerHTML = html;
    estado.hidden = false;
  }

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    // Valida todo y enfoca el primer campo con error
    const resultados = Object.keys(reglas).map((nombre) => ({ nombre, valido: validarCampo(nombre) }));
    const primerError = resultados.find((r) => !r.valido);
    if (primerError) {
      formulario.elements[primerError.nombre].focus();
      mostrarEstado("error", "Revisa los campos marcados en rojo antes de enviar.");
      return;
    }

    const nombre = formulario.nombre.value.trim();
    const textoWhatsApp = `Hola NandoTech, soy ${nombre}. ${formulario.mensaje.value.trim()}`;
    botonEnviar.disabled = true;
    botonEnviar.textContent = "Enviando...";

    try {
      // En Netlify el formulario se guarda con Netlify Forms (data-netlify="true").
      const esLocal = ["", "localhost", "127.0.0.1"].includes(location.hostname);
      if (!esLocal) {
        const datos = new URLSearchParams(new FormData(formulario)).toString();
        const respuesta = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: datos,
        });
        if (!respuesta.ok) throw new Error("No se pudo enviar");
      }

      mostrarEstado(
        "ok",
        `¡Gracias, ${nombre}! Recibimos tu mensaje y te responderemos pronto. ` +
          `Si es urgente, <a href="${enlaceWhatsApp(textoWhatsApp)}" target="_blank" rel="noopener">escríbenos por WhatsApp</a>.`
      );
      formulario.reset();
      contador.textContent = "0/500";
      formulario.querySelectorAll(".campo").forEach((c) => {
        delete c.dataset.estado;
        c.querySelector(".campo__error").textContent = "";
      });
    } catch (error) {
      mostrarEstado(
        "error",
        `No pudimos enviar el formulario. Puedes <a href="${enlaceWhatsApp(textoWhatsApp)}" target="_blank" rel="noopener">escribirnos por WhatsApp</a> y te atendemos igual.`
      );
    } finally {
      botonEnviar.disabled = false;
      botonEnviar.textContent = "Enviar mensaje";
    }
  });
}
