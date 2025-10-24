// Posiciones de gravedad para Cloudinary (9 puntos)
export const POSICIONES = [
  { id: 'north_west', nombre: 'Noroeste', icon: '↖' },
  { id: 'north', nombre: 'Norte', icon: '↑' },
  { id: 'north_east', nombre: 'Noreste', icon: '↗' },
  { id: 'west', nombre: 'Oeste', icon: '←' },
  { id: 'center', nombre: 'Centro', icon: '⊙' },
  { id: 'east', nombre: 'Este', icon: '→' },
  { id: 'south_west', nombre: 'Suroeste', icon: '↙' },
  { id: 'south', nombre: 'Sur', icon: '↓' },
  { id: 'south_east', nombre: 'Sureste', icon: '↘' }
];

// Configuración por defecto
export const CONFIG_DEFAULT = {
  productoId: '',
  overlayId: '',
  texto: '',
  posicion: 'north_east',
  offsetX: 0,
  offsetY: 20,
  // Nuevos controles de overlay
  rotacion: 270,
  anchoOverlay: 200,
  altoOverlay: 80,
  tamanoFuente: 50,
  colorTexto: 'ffffff',
  colorFondo: 'ff6600'
};

// Límites y validaciones
export const LIMITES = {
  textoMaxLength: 50,
  offsetMax: 100,
  offsetMin: 0
};

// Mensajes de error
export const ERRORES = {
  CLOUDINARY_NOT_CONFIGURED: 'Cloudinary no está configurado. Verifica tus variables de entorno.',
  PRODUCTO_REQUERIDO: 'Debes seleccionar un producto',
  TEXTO_DEMASIADO_LARGO: `El texto no puede tener más de ${LIMITES.textoMaxLength} caracteres`,
  IMAGEN_NO_CARGADA: 'Error al cargar la imagen. Verifica la URL generada.',
  URL_INVALIDA: 'URL de transformación inválida'
};

// Mensajes de éxito
export const MENSAJES = {
  URL_COPIADA: 'URL copiada al portapapeles',
  CONFIGURACION_APLICADA: 'Configuración aplicada correctamente'
};

// Configuración de transformaciones Cloudinary
export const TRANSFORMACIONES = {
  // Transformaciones base para la imagen principal
  IMAGEN_BASE: {
    width: 800,
    height: 800,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  },
  
  // Transformaciones para overlays
  OVERLAY: {
    width: 250,
    height: 250,
    crop: 'scale'
  },
  
  // Configuración de texto mejorada
  TEXTO: {
    font: 'Arial',
    size: 24,
    weight: 'bold',
    color: 'FFFFFF',
    stroke: '000000',
    strokeWidth: 3,
    shadow: true,
    shadowOpacity: 70
  }
};

// Catálogo de overlays disponibles
export const OVERLAYS = {
  'badge-circulo-rojo': {
    nombre: 'Ribbon Vertical Rojo',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical rojo que se extiende hacia la izquierda'
  },
  'badge-rectangulo-azul': {
    nombre: 'Ribbon Vertical Azul',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical azul que se extiende hacia la izquierda'
  },
  'ribbon-esquina-dorado': {
    nombre: 'Ribbon Vertical Dorado',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical dorado que se extiende hacia la izquierda'
  },
  'banner-inferior-negro': {
    nombre: 'Ribbon Vertical Negro',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical negro que se extiende hacia la izquierda'
  },
  'ribbon-vertical-naranja': {
    nombre: 'Ribbon Vertical Naranja',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical naranja que se extiende hacia la izquierda'
  },
  'ribbon-vertical-azul': {
    nombre: 'Ribbon Vertical Azul Info',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical azul informativo que se extiende hacia la izquierda'
  },
  'ribbon-vertical-verde': {
    nombre: 'Ribbon Vertical Verde',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical verde que se extiende hacia la izquierda'
  },
  'ribbon-vertical-rojo': {
    nombre: 'Ribbon Vertical Rojo Oferta',
    tipo: 'ribbon',
    descripcion: 'Ribbon vertical rojo para ofertas que se extiende hacia la izquierda'
  }
};

// Catálogo de productos disponibles
export const PRODUCTOS = {
  'laptop-negro': {
    nombre: 'Laptop Negro',
    descripcion: 'Laptop moderna en color negro'
  },
  'telefono-blanco': {
    nombre: 'Teléfono Blanco',
    descripcion: 'Smartphone en color blanco'
  },
  'vestido-azul': {
    nombre: 'Vestido Azul',
    descripcion: 'Vestido elegante en azul'
  }
};

// Configuración de la interfaz
export const UI_CONFIG = {
  previewMaxWidth: 400,
  previewMaxHeight: 400,
  overlayThumbnailSize: 60,
  positionGridSize: 150
};
