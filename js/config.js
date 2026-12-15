/* ============================================================
   Caja Digital · contenido editable
   Cambia aquí los datos de contacto, precios, clientes y demos.
   Todos los valores marcados como EJEMPLO deben reemplazarse
   antes de publicar. No necesitas tocar index.html ni main.js.
   ============================================================ */
window.CAJA_CONFIG = {

  /* --- Contacto (EJEMPLO) --- */
  // WhatsApp con lada de país, sin "+" ni espacios. México: 52 + 10 dígitos.
  whatsapp: "7621115764",
  whatsappVisible: "762 111 5764",
  correo: "hola@cajadigital.mx",
  ubicacion: "Tu ciudad, Estado",
  horario: "Lunes a sábado · 9:00 a 19:00",

  /* --- Mensajes que se precargan en WhatsApp --- */
  mensajeGeneral: "Hola, quiero cotizar un servicio de Caja Digital.",

  /* --- Nota debajo de los paquetes (EJEMPLO: quítala al poner precios reales) --- */
  notaPrecios: "Precios de ejemplo en pesos mexicanos. Cada proyecto se confirma con una cotización sin compromiso.",

  /* --- Clientes ---
     icono: kitchen | diamond | glass | book
     logo: ruta de una imagen (ej. "img/clientes/taqueria.webp"); si se deja vacío se usa el ícono.
     La sección se oculta sola si hay menos de "minClientes" clientes. */
  minClientes: 1,
  mostrarMarcadorLogo: false, // casilla punteada "Tu logo"; ponlo en false al tener clientes reales
  clientes: [
    { nombre: "Villa de Torres", icono: "diamond", logo: "img/clientes/villa-de-torres.webp" }
  ],

  /* --- "Míralo en acción" ---
     imagen: ruta de una captura real (ej. "img/capturas/pos.webp"). Si se deja vacía
     se muestra la maqueta por defecto. */
  demos: [
    { titulo: "Vende más rápido", frase: "Cobra, imprime tickets y consulta las ventas del día.",
      puntos: ["Ticket al instante", "Corte de caja diario", "Compatible con impresora y lector"], imagen: "" },
    { titulo: "Controla tu inventario", frase: "Sabe cuánto tienes y qué se está acabando.",
      puntos: ["Avisos de pocas piezas", "Entradas y salidas", "Reportes para tu contador"], imagen: "" },
    { titulo: "Menú digital a tu estilo", frase: "Hojea tres ejemplos reales de diseño: marisquería, cafetería y restaurante.",
      puntos: ["Diseño pensado para tu negocio", "Se abre al escanear un código QR", "Cambias precios sin rediseñar todo"], imagen: "" },
    { titulo: "Invitación para compartir", frase: "Tus invitados la abren desde WhatsApp y confirman asistencia.",
      puntos: ["Confirmación de asistencia", "Mapa del lugar", "Cuenta regresiva al evento"], imagen: "" },
    { titulo: "Tu página web", frase: "Presenta tu negocio con una página clara, rápida y fácil de encontrar.",
      puntos: ["Servicios, galería y contacto", "Botón directo a tu WhatsApp", "Se ve bien en celular y computadora"], imagen: "img/capturas/pagina-web.webp" },
    { titulo: "Tu tienda en línea", frase: "Tu negocio abierto todo el día: catálogo, carrito y pedidos por WhatsApp.",
      puntos: ["Catálogo con fotos y precios", "Carrito de compras", "Pedidos directo a tu WhatsApp"], imagen: "" }
  ],

  /* --- Demo interactiva (primera sub-pestaña de "Menú digital") ---
     url: dirección de la demo. qr: ruta del QR (ej. "img/qr-demo-menu.png"); déjalo vacío si no hay. */
  menuInteractivo: {
    url: "https://menu-interactivo-9101d.web.app",
    qr: "",
    titulo: "Menú digital interactivo",
    frase: "Pruébalo como lo vería tu cliente al escanear el QR de su mesa.",
    puntos: ["Pedidos directo a tu WhatsApp", "Sin app que descargar", "Cambias precios y platillos cuando quieras"]
  },

  /* --- Menús de ejemplo (pestaña "Menú digital") ---
     Puedes agregar, quitar o cambiar menús desde aquí: cada uno lleva un "nombre"
     (texto del botón) y sus "paginas" (rutas de imágenes .webp, proporción 2:3, 960×1440). */
  menus: [
    { nombre: "Marisquería", paginas: ["img/menus/la-palma-1.webp", "img/menus/la-palma-2.webp", "img/menus/la-palma-3.webp"] },
    { nombre: "Cafetería", paginas: ["img/menus/cafe-cacao-1.webp", "img/menus/cafe-cacao-2.webp", "img/menus/cafe-cacao-3.webp"] },
    { nombre: "Restaurante café", paginas: ["img/menus/casa-almanza-1.webp", "img/menus/casa-almanza-2.webp", "img/menus/casa-almanza-3.webp"] }
  ],

  /* --- Paquetes y precios (EJEMPLO) ---
     popular: true marca el paquete con "Más popular".
     precio "Cotiza" muestra el botón "Pedir cotización". */
  paquetes: [
    { servicio: "Invitaciones", items: [
      { nombre: "Básica", precio: "$600", puntos: ["Diseño con tus datos", "Mapa del lugar", "Enlace para compartir"] },
      { nombre: "Con confirmación", precio: "$1,100", popular: true, puntos: ["Todo lo de Básica", "Confirmación de asistencia", "Lista de invitados"] },
      { nombre: "Premium", precio: "$1,800", puntos: ["Todo lo anterior", "Música y galería de fotos", "Cuenta regresiva al evento"] }
    ]},
    { servicio: "Menús digitales", items: [
      { nombre: "Menú QR", precio: "$900", puntos: ["Menú con tus platillos", "Código QR para las mesas", "Cambios de precios"] },
      { nombre: "Con pedidos", precio: "$2,200", popular: true, puntos: ["Todo lo de Menú QR", "Pedidos desde el celular", "Aviso directo a cocina"] },
      { nombre: "Completo", precio: "$3,800", puntos: ["Todo lo anterior", "Reportes de ventas", "Soporte mensual"] }
    ]},
    { servicio: "Sistemas de venta", items: [
      { nombre: "Punto de venta", precio: "$4,500", puntos: ["Ventas y tickets", "Corte de caja diario", "Capacitación incluida"] },
      { nombre: "Con inventario", precio: "$8,500", popular: true, puntos: ["Todo lo anterior", "Inventario y alertas", "Reportes de ventas"] },
      { nombre: "A tu medida", precio: "Cotiza", puntos: ["Sistema hecho para tu negocio", "Análisis de tus procesos", "Soporte y mejoras"] }
    ]},
    { servicio: "Reparación", items: [
      { nombre: "Diagnóstico", precio: "$200", puntos: ["Revisión del equipo", "Presupuesto claro", "Sin compromiso"] },
      { nombre: "Mantenimiento", precio: "$450", popular: true, puntos: ["Limpieza interna", "Optimización del sistema", "Revisión de componentes"] },
      { nombre: "Reparación", precio: "$700", puntos: ["Cambio de piezas", "Recuperación de datos", "Garantía por escrito"] }
    ]}
  ]
};
