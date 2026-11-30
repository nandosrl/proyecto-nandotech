// datos.js · datos del negocio, catálogo y servicios (objetos y arreglos de objetos)
// Se carga ANTES que los demás scripts porque ellos usan estas constantes.

const NEGOCIO = {
  nombre: "NandoTech",
  ciudad: "Guayaquil, Ecuador",
  correo: "lsuarez.desarrrollo@gmail.com",
  whatsappVisible: "099 674 0999",
  whatsappInternacional: "593996740999", // formato wa.me: código de país + número sin 0
  // Horario por día (hora de inicio y de cierre, formato 24 h). null = cerrado.
  horario: {
    Mon: [9, 18],
    Tue: [9, 18],
    Wed: [9, 18],
    Thu: [9, 18],
    Fri: [9, 18],
    Sat: [9, 14],
    Sun: null,
  },
};

const NOMBRES_CATEGORIA = {
  computo: "PC y laptops",
  celulares: "Celulares",
  accesorios: "Accesorios",
};

// Catálogo: arreglo de objetos).
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Laptop Asus VivoBook Go E1504VA-WS51 15.6\"",
    categoria: "computo",
    precio: 676.19,
    descripcion: "Ligera, silenciosa y con batería para todo el día.",
    detalles: ["Procesador AMD Ryzen 5 7520U – 4 núcleos y 8 hilos hasta 4.3GHz", "Memoria Ram 8GB LPDDR5", "Almacenamiento SSD 512GB", "Pantalla Full HD de 15.6 pulgadas", "Windows 11 Home instalado"],
    imagen: "prod-laptop.jpg",
    etiqueta: "Garantía 6 meses",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Computador AIO Xtratech x-One AMD Ryzen 7-7730U",
    categoria: "computo",
    precio: 489,
    descripcion: "Equipo todo en uno, lista para conectar y trabajar.",
    detalles: ["Procesador AMD Ryzen™ 7 7730U, 8 núcleos / 16 hilos, hasta 4.5GHz, TDP 15W", "RAM 8GB DDR4 3200 MT/s SO-DIMM", "SSD 256GB M.2 2280 PCIe Gen3 x4", "Pantalla 23.8\" IPS Full HD", "Incluye teclado y mouse"],
    imagen: "prod-pc.jpg",
    etiqueta: "Armado a medida",
    destacado: false,
  },
  {
    id: 3,
    nombre: "Monitor Indurama 22\" Vortix Core VA FHD 1080p 100Hz",
    categoria: "computo",
    precio: 119,
    descripcion: "Panel IPS con bordes delgados y colores fieles.",
    detalles: ["Brillo 250 nits", "Resolución Full HD 1920x1080P", "Medidas 35.7x11.4x55.55", "Puertos 1xVGA/2xHDMI"],
    imagen: "prod-monitor.jpg",
    etiqueta: "Oferta",
    destacado: false,
  },
  {
    id: 4,
    nombre: "Celular Xiaomi Redmi 15C 4GB+128GB Negro ",
    categoria: "celulares",
    precio: 229,
    descripcion: "Equilibrio entre rendimiento, cámara y precio.",
    detalles: ["Pantalla 6.9\" LCD IIPS, 120 Hz, HD (720x1600)", "Procesador Mediatek Helio G81 Ultra (12nm), octa-core", "Sistema Android 15 con HyperOs 2", "Memoria 4GB 128GB", "Cámara principal 50 MP + QVGA", "Cámara frontal 8 MP", "Batería 6000 mAh, carga rápida 33W"],
    imagen: "prod-celular-1.jpg",
    etiqueta: "Nuevo",
    destacado: true,
  },
  {
    id: 5,
    nombre: "Apple Iphone 17 Pro Max 512GB Anaranjado",
    categoria: "celulares",
    precio: 1549.00,
    descripcion: "Pantalla fluida, cámara potente y carga rápida.",
    detalles: ["Pantalla Super Retina XDR OLED, 120 Hz", "Resolución 1320 x 2868 píxeles", "Sistema operativo iOS 26", "Conjuto de chips Apple A19 Pro UPC Hexa-core", "Memoria 512gb", "Cámara principal 48MP Flash de doble LED y doble tono, HDR", "Batería 5088 mAh"],
    imagen: "prod-celular-2.jpg",
    etiqueta: "Nuevo",
    destacado: true,
  },
  {
    id: 6,
    nombre: "Audífonos Gaming Logitech G325 LIGHTSPEED",
    categoria: "accesorios",
    precio: 119.59,
    descripcion: "Inalámbrico y Bluetooth | 32 mm | 24 h | Negro",
    detalles: ["Bluetooth 5.2", "Hasta 24 horas de bateria", "Compatible con PS5, PC y Nintendo Switch", "Alcance inalámbrico de hasta 30 metros."],
    imagen: "prod-audifonos.jpg",
    etiqueta: "Oferta",
    destacado: true,
  },
  {
    id: 7,
    nombre: "Cargador rápido 25 W + cable USB-C",
    categoria: "accesorios",
    precio: 14.9,
    descripcion: "Carga segura y veloz para celular y tablet.",
    detalles: ["Potencia de 25 W", "Cable USB-C de 1 metro", "Protección contra sobrecalentamiento"],
    imagen: "prod-cargador.jpg",
    etiqueta: "Más vendido",
    destacado: false,
  },
  {
    id: 8,
    nombre: "Smartwatch - Reloj Inteligente Cubitt Viva Lite Cafe",
    categoria: "accesorios",
    precio: 19.9,
    descripcion: "Elegante y resistente al agua.",
    detalles: ["Resistencia al agua 3 ATM", "Pantalla 1.85\” AMOLED", "Tiempo de trabajo 7 días", "Bluetooth V 5.3"],
    imagen: "prod-reloj.jpg",
    etiqueta: "Más vendido",
    destacado: false,
  },
];

// Servicios del cotizador. Rangos de mano de obra en dólares (referenciales).
const SERVICIOS = {
  pc: {
    nombre: "PC o laptop",
    fallas: [
      { id: "formateo", nombre: "Formateo e instalación de Windows", desde: 15, hasta: 30, tiempo: "El mismo día" },
      { id: "limpieza", nombre: "Mantenimiento y limpieza interna", desde: 20, hasta: 35, tiempo: "1 día" },
      { id: "virus", nombre: "Eliminación de virus y optimización", desde: 15, hasta: 25, tiempo: "El mismo día" },
      { id: "ssd", nombre: "Cambio a SSD y clonación de datos", desde: 25, hasta: 45, tiempo: "1 día" },
      { id: "pantalla", nombre: "Cambio de pantalla de laptop", desde: 30, hasta: 60, tiempo: "2 a 4 días" },
      { id: "datos", nombre: "Recuperación de información", desde: 30, hasta: 80, tiempo: "2 a 5 días" },
    ],
  },
  celular: {
    nombre: "Celular",
    fallas: [
      { id: "pantalla", nombre: "Cambio de pantalla", desde: 30, hasta: 70, tiempo: "1 a 2 días" },
      { id: "bateria", nombre: "Cambio de batería", desde: 15, hasta: 30, tiempo: "El mismo día" },
      { id: "carga", nombre: "Puerto de carga", desde: 20, hasta: 40, tiempo: "1 día" },
      { id: "software", nombre: "Software, actualización o restauración", desde: 15, hasta: 30, tiempo: "El mismo día" },
      { id: "camara", nombre: "Cambio de cámara", desde: 20, hasta: 45, tiempo: "1 a 2 días" },
      { id: "agua", nombre: "Daño por líquidos (diagnóstico)", desde: 15, hasta: 50, tiempo: "2 a 4 días" },
    ],
  },
};

// ---------- Funciones de ayuda ----------

// Convierte un número en texto de precio: 24.9 → "$24,90"
const formatearPrecio = (valor) =>
  "$" + valor.toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Crea un enlace de WhatsApp con un mensaje ya escrito (template string + encodeURIComponent)
const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${NEGOCIO.whatsappInternacional}?text=${encodeURIComponent(mensaje)}`;

// ¿El negocio está abierto ahora? Usa la hora de Guayaquil sin importar dónde esté el visitante.
function estaAbierto() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Guayaquil",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const dia = partes.find((p) => p.type === "weekday").value;
  const hora = Number(partes.find((p) => p.type === "hour").value);
  const minuto = Number(partes.find((p) => p.type === "minute").value);
  const horario = NEGOCIO.horario[dia];

  if (!horario) return false;
  const ahora = hora + minuto / 60;
  return ahora >= horario[0] && ahora < horario[1];
}
