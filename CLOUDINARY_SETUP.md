# Configuración de Cloudinary para Subida de Imágenes

Para que la funcionalidad de subida de imágenes funcione correctamente, necesitas configurar tu propia cuenta de Cloudinary.

## Pasos para Configurar Cloudinary

### 1. Crear una Cuenta en Cloudinary

1. Ve a [cloudinary.com](https://cloudinary.com)
2. Crea una cuenta gratuita
3. Una vez registrado, ve a tu [Dashboard](https://cloudinary.com/console)

### 2. Obtener tus Credenciales

En tu Dashboard de Cloudinary encontrarás:
- **Cloud Name**: Tu nombre de nube (ej: `mi-nube`)
- **API Key**: Tu clave de API
- **API Secret**: Tu secreto de API

### 3. Configurar un Upload Preset

1. En tu Dashboard, ve a **Settings** > **Upload**
2. En la sección **Upload presets**, haz clic en **Add upload preset**
3. Configura el preset:
   - **Preset name**: `ml_default` (o el nombre que prefieras)
   - **Signing Mode**: `Unsigned` (para subidas no autenticadas)
   - **Folder**: `uploads` (opcional)
4. Guarda el preset

### 4. Actualizar la Configuración

Edita el archivo `src/config/cloudinary.js` y reemplaza:

```javascript
export const CLOUDINARY_CONFIG = {
  // Reemplaza con tu Cloud Name
  cloudName: 'tu-cloud-name-aqui',
  
  // Reemplaza con tu preset configurado
  uploadPreset: 'ml_default', // o el nombre que configuraste
};
```

### 5. Probar la Funcionalidad

1. Reinicia la aplicación
2. Sube una imagen
3. Aplica overlays y texto
4. La imagen se subirá a tu cuenta de Cloudinary y se generarán las URLs correctas

## Características de la Cuenta Gratuita

- **10 GB de almacenamiento**
- **10 GB de ancho de banda por mes**
- **25,000 transformaciones por mes**
- **Suficiente para desarrollo y pruebas**

## Solución de Problemas

### Error: "Cloudinary no está configurado"
- Verifica que hayas actualizado `src/config/cloudinary.js`
- Asegúrate de que el `cloudName` sea correcto

### Error: "Upload preset not found"
- Verifica que el preset esté configurado como "Unsigned"
- Asegúrate de que el nombre del preset coincida

### Error: "Invalid cloud name"
- Verifica que el `cloudName` sea exactamente como aparece en tu Dashboard

## Seguridad

⚠️ **Importante**: No subas el archivo `cloudinary.js` con credenciales reales a repositorios públicos. Para producción, usa variables de entorno.
