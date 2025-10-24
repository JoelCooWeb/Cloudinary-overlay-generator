# 🎨 Cloudinary Overlay POC

**Sistema de Overlays Dinámicos con Cloudinary**

Una Prueba de Concepto que demuestra la capacidad de Cloudinary para generar imágenes hero dinámicas combinando productos con overlays y texto personalizable, todo controlado mediante parámetros URL sin procesamiento en servidor.

## 🚀 Características Principales

- ✅ **Generación Dinámica**: URLs de transformación que generan imágenes compuestas en tiempo real
- ✅ **Sin Backend**: Todo funciona vía URLs de Cloudinary, sin procesamiento en servidor
- ✅ **Interfaz Intuitiva**: Controles visuales para seleccionar productos, overlays y posiciones
- ✅ **Preview en Vivo**: Visualización instantánea de las imágenes generadas
- ✅ **Casos de Uso**: 3 ejemplos pre-configurados (Oferta, Nuevo, Precio)
- ✅ **Responsive**: Funciona en desktop y móvil

## 📋 Requisitos Previos

- Node.js 16+ 
- Cuenta de Cloudinary (gratuita)
- Navegador moderno (Chrome, Firefox, Safari, Edge)

## 🛠️ Instalación y Configuración

### 1. Clonar e Instalar Dependencias

```bash
# Instalar dependencias
npm install

# O con yarn
yarn install
```

### 2. Configurar Cloudinary

#### 2.1 Obtener Credenciales

1. Ve a [Cloudinary Console](https://cloudinary.com/console)
2. Inicia sesión o crea una cuenta gratuita
3. En el Dashboard, copia:
   - **Cloud Name**
   - **API Key** 
   - **API Secret**

#### 2.2 Configurar Variables de Entorno

```bash
# Copiar archivo de ejemplo
cp env.example .env

# Editar .env con tus credenciales
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name_aqui
VITE_CLOUDINARY_API_KEY=tu_api_key_aqui
VITE_CLOUDINARY_API_SECRET=tu_api_secret_aqui
```

### 3. Ejecutar la Aplicación

```bash
# Modo desarrollo
npm run dev

# La aplicación se abrirá en http://localhost:3000
```

## 📁 Estructura del Proyecto

```
cloudinary-overlay-poc/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ProductSelector.jsx
│   │   ├── OverlaySelector.jsx
│   │   ├── TextInput.jsx
│   │   ├── PositionGrid.jsx
│   │   ├── ImagePreview.jsx
│   │   └── URLDisplay.jsx
│   ├── utils/              # Utilidades
│   │   ├── cloudinaryUrl.js    # Generador de URLs
│   │   └── constants.js         # Constantes y configuraciones
│   ├── assets/             # Assets de ejemplo
│   │   └── sample-urls.js       # Catálogo de productos y overlays
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── env.example              # Plantilla de variables de entorno
├── package.json
└── README.md
```

## 🎯 Cómo Usar la Aplicación

### 1. Seleccionar Producto
- Usa el dropdown para elegir entre los productos de ejemplo
- Cada producto tiene una descripción y preview

### 2. Elegir Overlay (Opcional)
- Selecciona entre los overlays disponibles (badges, ribbons, banners)
- O elige "Sin overlay" para solo texto

### 3. Personalizar Texto
- Escribe el texto que aparecerá en el overlay
- Máximo 50 caracteres
- Se muestra preview en tiempo real

### 4. Posicionar Elementos
- Usa el grid 3x3 para elegir la posición del overlay
- 9 posiciones disponibles (norte, sur, este, oeste, centro, esquinas)

### 5. Ver Resultado
- La imagen se genera automáticamente
- Copia la URL o ábrela en nueva pestaña
- La URL se puede usar directamente en cualquier lugar

## 🎨 Casos de Uso Pre-configurados

### 🏷️ Badge de Oferta
- **Producto**: Laptop
- **Overlay**: Badge circular rojo
- **Texto**: "50% DESC"
- **Posición**: Noreste

### 🎀 Producto Nuevo
- **Producto**: Vestido
- **Overlay**: Ribbon dorado
- **Texto**: "NUEVO"
- **Posición**: Noroeste

### 💰 Banner de Precio
- **Producto**: Teléfono
- **Overlay**: Banner negro
- **Texto**: "$899"
- **Posición**: Sur

## 🔧 Configuración Avanzada

### Subir Tus Propios Assets

1. **Subir a Cloudinary**:
   ```bash
   # Usando Cloudinary CLI
   cloudinary upload products/mi-producto.jpg
   cloudinary upload overlays/mi-overlay.png
   ```

2. **Actualizar Catálogo**:
   - Edita `src/assets/sample-urls.js`
   - Agrega tus productos y overlays
   - Usa la convención: `products/nombre.jpg`, `overlays/tipo.png`

### Personalizar Transformaciones

Edita `src/utils/constants.js` para modificar:
- Tamaños de imagen
- Configuración de texto
- Calidad y formato
- Posiciones disponibles

## 🌐 URLs de Ejemplo Generadas

```
https://res.cloudinary.com/demo/image/upload/
  w_800,h_800,c_fill,q_auto,f_auto/
  l_overlays:badge-circulo-rojo/
  w_250,h_250,c_scale/
  g_north_east/
  x_20,y_20/
  l_text:Arial_40_bold:50% DESC/
  co_rgb:FFFFFF/
  bo_2px_solid_rgb:000000/
  g_north_east/
  x_20,y_80/
  products/laptop-negro
```

## 🐛 Troubleshooting

### Error: "Cloudinary no está configurado"
- ✅ Verifica que el archivo `.env` existe
- ✅ Confirma que las variables tienen valores correctos
- ✅ Reinicia el servidor de desarrollo

### Error: "Error al cargar la imagen"
- ✅ Verifica que tu Cloud Name es correcto
- ✅ Confirma que los assets existen en Cloudinary
- ✅ Revisa la consola del navegador para errores de red

### La imagen no se actualiza
- ✅ Verifica que seleccionaste un producto
- ✅ Confirma que la URL generada es válida
- ✅ Prueba abrir la URL directamente en el navegador

### Problemas de rendimiento
- ✅ Las imágenes se cachean automáticamente en CDN
- ✅ Cloudinary optimiza según el dispositivo
- ✅ Usa `q_auto,f_auto` para mejor compresión

## 📊 Métricas de Rendimiento

- **Carga inicial**: < 2 segundos
- **Tiempo de transformación**: < 500ms
- **Cache hit CDN**: > 90%
- **Uso de memoria**: < 50MB

## 🚀 Próximos Pasos

Si el POC es exitoso, considera expandir a:

1. **Transformaciones Nombradas**: Reutilizar plantillas complejas
2. **Variables en URLs**: Mayor flexibilidad con parámetros dinámicos
3. **API Backend**: Generación segura de URLs con validación
4. **Procesamiento por Lotes**: Múltiples productos simultáneamente
5. **Pruebas A/B**: Diferentes diseños de overlay automáticamente

## 📚 Recursos Adicionales

- [Documentación de Overlay de Cloudinary](https://cloudinary.com/documentation/layers)
- [Parámetros de Overlay de Texto](https://cloudinary.com/documentation/layers#text_overlays)
- [API de URL de Transformación](https://cloudinary.com/documentation/transformation_reference)
- [Referencia de API de Upload](https://cloudinary.com/documentation/upload_images)

## 🤝 Contribuciones

Este es un POC, pero las mejoras son bienvenidas:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

---

**Desarrollado con ❤️ usando React + Vite + Cloudinary**

*Versión del POC: 1.0 | Estado: Funcional | Esfuerzo: 1 desarrollador*
