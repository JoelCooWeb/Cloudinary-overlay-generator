/**
 * Procesador de imágenes para aplicar overlays a imágenes base64
 */

/**
 * Aplica overlays a una imagen base64
 * @param {string} imageData - Imagen en base64
 * @param {Object} config - Configuración del overlay
 * @returns {Promise<string>} - Imagen procesada en base64
 */
export const aplicarOverlayAImagen = async (imageData, config) => {
  const { overlayId, texto, posicion = 'north_east', offsetX = 20, offsetY = 20 } = config;
  
  console.log('🎨 Aplicando overlay:', { overlayId, texto, posicion });
  
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Configurar canvas con el tamaño de la imagen
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Dibujar la imagen base
        ctx.drawImage(img, 0, 0);
        
        if (overlayId && texto) {
          console.log('🔧 Aplicando overlay con texto:', texto);
          // Aplicar overlay
          aplicarOverlay(ctx, canvas.width, canvas.height, overlayId, texto, posicion, offsetX, offsetY);
        }
        
        // Convertir a base64
        const processedImageData = canvas.toDataURL('image/jpeg', 0.9);
        console.log('✅ Imagen procesada exitosamente');
        resolve(processedImageData);
      } catch (error) {
        console.error('❌ Error procesando imagen:', error);
        reject(error);
      }
    };
    
    img.onerror = (error) => {
      console.error('❌ Error cargando imagen:', error);
      reject(error);
    };
    
    img.src = imageData;
  });
};

/**
 * Aplica un overlay específico al canvas
 */
const aplicarOverlay = (ctx, canvasWidth, canvasHeight, overlayId, texto, posicion, offsetX, offsetY) => {
  console.log('🎨 Aplicando overlay:', { overlayId, texto, posicion });
  
  // Configuración del overlay
  const overlayConfig = obtenerConfiguracionOverlay(overlayId);
  console.log('🔧 Configuración del overlay:', overlayConfig);
  
  // Calcular posición
  const posicionCalculada = calcularPosicion(canvasWidth, canvasHeight, posicion, offsetX, offsetY);
  console.log('📍 Posición calculada:', posicionCalculada);
  
  // Configurar fuente
  ctx.font = `bold ${overlayConfig.fontSize}px Arial`;
  ctx.fillStyle = overlayConfig.colorTexto;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // Agregar borde al texto para mejor visibilidad
  ctx.strokeStyle = 'black';
  ctx.lineWidth = 2;
  
  // Dibujar fondo del overlay
  if (overlayConfig.colorFondo) {
    const padding = 15;
    const textMetrics = ctx.measureText(texto);
    const textWidth = textMetrics.width;
    const textHeight = overlayConfig.fontSize;
    
    console.log('📐 Dimensiones del texto:', { textWidth, textHeight });
    
    ctx.fillStyle = overlayConfig.colorFondo;
    ctx.fillRect(
      posicionCalculada.x - textWidth/2 - padding,
      posicionCalculada.y - textHeight/2 - padding,
      textWidth + padding * 2,
      textHeight + padding * 2
    );
  }
  
  // Dibujar texto con borde
  ctx.strokeText(texto, posicionCalculada.x, posicionCalculada.y);
  ctx.fillText(texto, posicionCalculada.x, posicionCalculada.y);
  
  console.log('✅ Overlay aplicado exitosamente');
};

/**
 * Obtiene la configuración del overlay según su ID
 */
const obtenerConfiguracionOverlay = (overlayId) => {
  const configs = {
    'badge-circulo-rojo': {
      colorTexto: 'white',
      colorFondo: 'red',
      fontSize: 24
    },
    'badge-rectangulo-azul': {
      colorTexto: 'white',
      colorFondo: 'blue',
      fontSize: 24
    },
    'ribbon-esquina-dorado': {
      colorTexto: 'black',
      colorFondo: 'yellow',
      fontSize: 24
    },
    'banner-inferior-negro': {
      colorTexto: 'white',
      colorFondo: 'black',
      fontSize: 24
    },
    'ribbon-vertical-naranja': {
      colorTexto: 'white',
      colorFondo: 'orange',
      fontSize: 24
    },
    'ribbon-vertical-azul': {
      colorTexto: 'white',
      colorFondo: 'blue',
      fontSize: 24
    },
    'ribbon-vertical-verde': {
      colorTexto: 'white',
      colorFondo: 'green',
      fontSize: 24
    },
    'ribbon-vertical-rojo': {
      colorTexto: 'white',
      colorFondo: 'red',
      fontSize: 24
    }
  };
  
  return configs[overlayId] || {
    colorTexto: 'white',
    colorFondo: 'red',
    fontSize: 16
  };
};

/**
 * Calcula la posición del overlay
 */
const calcularPosicion = (canvasWidth, canvasHeight, posicion, offsetX, offsetY) => {
  console.log('📏 Dimensiones del canvas:', { canvasWidth, canvasHeight });
  
  const positions = {
    'north_east': { x: Math.max(50, canvasWidth - offsetX), y: Math.max(50, offsetY) },
    'north_west': { x: Math.max(50, offsetX), y: Math.max(50, offsetY) },
    'south_east': { x: Math.max(50, canvasWidth - offsetX), y: Math.max(50, canvasHeight - offsetY) },
    'south_west': { x: Math.max(50, offsetX), y: Math.max(50, canvasHeight - offsetY) },
    'center': { x: canvasWidth / 2, y: canvasHeight / 2 },
    'north': { x: canvasWidth / 2, y: Math.max(50, offsetY) },
    'south': { x: canvasWidth / 2, y: Math.max(50, canvasHeight - offsetY) },
    'east': { x: Math.max(50, canvasWidth - offsetX), y: canvasHeight / 2 },
    'west': { x: Math.max(50, offsetX), y: canvasHeight / 2 }
  };
  
  const posicionCalculada = positions[posicion] || positions['north_east'];
  console.log('📍 Posición final:', posicionCalculada);
  
  return posicionCalculada;
};
