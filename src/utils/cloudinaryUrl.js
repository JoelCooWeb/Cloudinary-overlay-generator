import { TRANSFORMACIONES, ERRORES } from './constants.js';

/**
 * Genera una URL de transformación de Cloudinary para crear imágenes hero
 * con overlays y texto dinámico
 * 
 * @param {Object} config - Configuración de la imagen
 * @param {string} config.cloudName - Nombre de la nube de Cloudinary
 * @param {string} config.productoId - ID del producto en Cloudinary
 * @param {string} config.overlayId - ID del overlay (opcional)
 * @param {string} config.texto - Texto a mostrar (opcional)
 * @param {string} config.posicion - Posición del overlay/texto
 * @param {number} config.offsetX - Desplazamiento horizontal
 * @param {number} config.offsetY - Desplazamiento vertical
 * @param {number} config.rotacion - Rotación del overlay (0, 90, 180, 270)
 * @param {number} config.anchoOverlay - Ancho del overlay
 * @param {number} config.altoOverlay - Alto del overlay
 * @param {number} config.tamanoFuente - Tamaño de la fuente
 * @param {string} config.colorTexto - Color del texto (hex sin #)
 * @param {string} config.colorFondo - Color de fondo (hex sin #)
 * @returns {string} URL de transformación de Cloudinary
 */
export const generarUrlImagenHero = (config) => {
  const {
    cloudName,
    productoId,
    overlayId = '',
    texto = '',
    posicion = 'north_east',
    offsetX = 0,
    offsetY = 20,
    rotacion = 270,
    anchoOverlay = 200,
    altoOverlay = 80,
    tamanoFuente = 50,
    colorTexto = 'ffffff',
    colorFondo = 'ff6600'
  } = config;

  // Validaciones básicas
  if (!cloudName) {
    throw new Error(ERRORES.CLOUDINARY_NOT_CONFIGURED);
  }
  
  if (!productoId) {
    throw new Error(ERRORES.PRODUCTO_REQUERIDO);
  }

  // URL base de Cloudinary
  const baseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`;
  
  // Determinar qué imagen usar
  let imagenBase;
  if (productoId && (productoId.startsWith('uploaded_') || productoId.includes('/'))) {
    // Es una imagen subida localmente, usar directamente
    imagenBase = productoId;
  } else {
    // Usar imagen de prueba de Cloudinary
    imagenBase = 'sample.jpg';
  }
  
  // Construir transformaciones paso a paso - dimensiones fijas para la imagen base
  const transformaciones = ['w_800,h_800,c_fill,q_80,f_auto'];
  
  // Agregar overlay si hay texto
  if (texto) {
    console.log('🎨 Agregando overlay con texto:', texto);
    
    const overlayTexto = texto;
    
    // Dividir texto en líneas para wrap automático
    let textoConLineas = overlayTexto;
    let lineas = [overlayTexto];
    
    // Dividir en líneas si el texto es muy largo (más de 25 caracteres)
    // Esto permite que frases como "PROTECTOR SOLAR FACIAL" quepan en una línea
    if (overlayTexto.length > 25) {
      const palabras = overlayTexto.split(' ');
      lineas = [];
      let lineaActual = '';
      const maxCaracteresPorLinea = 25; // Máximo de caracteres por línea (aumentado)
      
      for (let i = 0; i < palabras.length; i++) {
        const palabra = palabras[i];
        const testLinea = lineaActual ? lineaActual + ' ' + palabra : palabra;
        
        if (testLinea.length <= maxCaracteresPorLinea) {
          lineaActual = testLinea;
        } else {
          if (lineaActual) lineas.push(lineaActual);
          lineaActual = palabra;
        }
      }
      if (lineaActual) lineas.push(lineaActual);
      textoConLineas = lineas.join('%0A');
    }
    
    const textoEncoded = encodeURIComponent(textoConLineas);
    
    // Usar los colores personalizados del usuario
    const colorTextoFinal = colorTexto.replace('#', '');
    const colorFondoFinal = colorFondo.replace('#', '');
    
    // Determinar si usar dimensiones automáticas o personalizadas
    // Si el usuario no ha modificado los valores por defecto (200x80), usar auto
    const usarDimensionesAuto = (anchoOverlay === 200 && altoOverlay === 80);
    
    // Crear overlay con fondo redondeado + texto
    // Usar aproximación de dos capas: fondo redondeado + texto encima
    
    if (usarDimensionesAuto) {
      // Modo automático: crear rectángulo redondeado como fondo
      // Primero el fondo con bordes redondeados
      const fondoRedondeado = `l_text:Arial_${tamanoFuente}_bold_center:${textoEncoded},co_rgb:${colorTextoFinal},b_rgb:${colorFondoFinal},r_20`;
      transformaciones.push(fondoRedondeado);
      transformaciones.push(`a_${rotacion}`);
      transformaciones.push(`fl_layer_apply,g_${posicion},x_${offsetX},y_${offsetY}`);
    } else {
      // Modo personalizado: crear rectángulo redondeado con dimensiones específicas
      // Primero el fondo con bordes redondeados y dimensiones específicas
      const fondoRedondeado = `l_text:Arial_${tamanoFuente}_bold_center:${textoEncoded},co_rgb:${colorTextoFinal},c_fit,w_${anchoOverlay},h_${altoOverlay},g_center,b_rgb:${colorFondoFinal},r_20`;
      transformaciones.push(fondoRedondeado);
      transformaciones.push(`a_${rotacion}`);
      transformaciones.push(`fl_layer_apply,g_${posicion},x_${offsetX},y_${offsetY}`);
    }
  }
  
  const transformacionesString = transformaciones.join('/');
  
  // Construir URL final
  const urlFinal = `${baseUrl}/${transformacionesString}/${imagenBase}`;
  
  // Debug detallado
  console.log('🔧 Generando URL:', {
    cloudName,
    overlayId,
    texto,
    posicion,
    offsetX,
    offsetY,
    transformaciones,
    urlFinal
  });
  
  return urlFinal;
};

/**
 * Valida una URL de Cloudinary
 * @param {string} url - URL a validar
 * @returns {boolean} True si la URL es válida
 */
export const validarUrlCloudinary = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.includes('cloudinary.com') && 
           urlObj.pathname.includes('/image/upload/');
  } catch {
    return false;
  }
};

/**
 * Extrae parámetros de una URL de Cloudinary
 * @param {string} url - URL de Cloudinary
 * @returns {Object} Parámetros extraídos
 */
export const extraerParametrosUrl = (url) => {
  if (!validarUrlCloudinary(url)) {
    throw new Error(ERRORES.URL_INVALIDA);
  }
  
  const urlObj = new URL(url);
  const pathParts = urlObj.pathname.split('/');
  
  // Extraer cloud name
  const cloudName = pathParts[2];
  
  // Extraer ID del producto (última parte del path)
  const productoId = pathParts[pathParts.length - 1];
  
  // Extraer transformaciones del path
  const transformaciones = pathParts.slice(4, -1);
  
  return {
    cloudName,
    productoId,
    transformaciones
  };
};

/**
 * Genera una URL de preview para un asset específico
 * @param {string} cloudName - Nombre de la nube
 * @param {string} assetId - ID del asset
 * @param {string} folder - Carpeta del asset (products, overlays)
 * @param {Object} options - Opciones de transformación
 * @returns {string} URL de preview
 */
export const generarUrlPreview = (cloudName, assetId, folder = 'products', options = {}) => {
  const { width = 200, height = 200, crop = 'fill' } = options;
  return `https://res.cloudinary.com/${cloudName}/image/upload/w_${width},h_${height},c_${crop}/${folder}/${assetId}`;
};

/**
 * Genera múltiples variaciones de una imagen con diferentes posiciones
 * @param {Object} config - Configuración base
 * @param {Array} posiciones - Array de posiciones a probar
 * @returns {Array} Array de URLs generadas
 */
export const generarVariaciones = (config, posiciones = ['north_east', 'south_east', 'center']) => {
  return posiciones.map(posicion => ({
    posicion,
    url: generarUrlImagenHero({ ...config, posicion })
  }));
};
