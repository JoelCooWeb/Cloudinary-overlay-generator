# 🔑 Configurar Credenciales de Cloudinary

Para que la subida de imágenes funcione, necesitas obtener tus credenciales reales de Cloudinary.

## 📋 Pasos para Obtener Credenciales

### 1. Ve a tu Dashboard de Cloudinary
- Abre [cloudinary.com/console](https://cloudinary.com/console)
- Inicia sesión con tu cuenta

### 2. Obtén tus Credenciales
En el Dashboard encontrarás:
- **Cloud Name**: `dxtqjqj8h` ✅ (ya configurado)
- **API Key**: Un número largo (ej: `123456789012345`)
- **API Secret**: Una cadena de texto (ej: `abcdefg12345`)

### 3. Actualiza el Archivo de Configuración

Edita `src/config/cloudinary.js` y reemplaza:

```javascript
export const CLOUDINARY_CONFIG = {
  cloudName: 'dxtqjqj8h', // ✅ Ya configurado
  
  // 🔑 REEMPLAZA ESTOS VALORES CON TUS CREDENCIALES REALES:
  apiKey: '123456789012345', // ← Tu API Key real aquí
  apiSecret: 'abcdefg12345', // ← Tu API Secret real aquí
  
  uploadPreset: 'ml_default',
};
```

### 4. Ejemplo de Configuración Real
```javascript
export const CLOUDINARY_CONFIG = {
  cloudName: 'dxtqjqj8h',
  apiKey: '987654321098765', // Tu API Key real
  apiSecret: 'xyz123abc456def', // Tu API Secret real
  uploadPreset: 'ml_default',
};
```

## ⚠️ Importante

- **Nunca subas** el archivo `cloudinary.js` con credenciales reales a repositorios públicos
- **Para producción**, usa variables de entorno
- **Mantén tus credenciales seguras**

## 🧪 Probar la Configuración

1. Actualiza las credenciales en `src/config/cloudinary.js`
2. Reinicia la aplicación (`npm run dev`)
3. Intenta subir una imagen
4. Debería funcionar sin errores

## 🆘 Si Sigue Fallando

1. Verifica que las credenciales sean exactas
2. Asegúrate de que no haya espacios extra
3. Reinicia la aplicación después de cambiar las credenciales
4. Revisa la consola del navegador para más detalles del error
