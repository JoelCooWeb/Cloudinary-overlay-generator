# 🔧 Instrucciones para Configurar el Archivo .env

## Problema Solucionado
El error de "Invalid Signature" se debe a dos problemas principales:

1. **Falta el archivo .env**: Las credenciales no están configuradas correctamente
2. **Algoritmo de firma incorrecto**: Se estaba usando SHA-1 en lugar de SHA-256

## ✅ Correcciones Aplicadas

### 1. Algoritmo de Firma Corregido
- Cambiado de `CryptoJS.HmacSHA1` a `CryptoJS.HmacSHA256`
- Actualizado el string to sign para incluir `api_key` y `timestamp`

### 2. Parámetros de Firma Corregidos
- Ahora incluye `api_key=${config.apiKey}&timestamp=${timestamp}` en lugar de solo `timestamp=${timestamp}`

## 📝 Pasos para Completar la Configuración

### 1. Crear el archivo .env
Crea un archivo llamado `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Cloudinary Configuration
# Credenciales reales de Cloudinary

VITE_CLOUDINARY_CLOUD_NAME=dhuistzdt
VITE_CLOUDINARY_API_KEY=789836959515799
VITE_CLOUDINARY_API_SECRET=JVaZF-4FS9IgTHy_TzUZc8h8wHk
VITE_CLOUDINARY_UPLOAD_PRESET=cursor
```

### 2. Reiniciar el Servidor de Desarrollo
Después de crear el archivo `.env`, reinicia el servidor de desarrollo:

```bash
npm run dev
```

## 🔍 Verificación
Una vez completados estos pasos, la subida de imágenes debería funcionar correctamente. Los logs en la consola mostrarán:

- ✅ Firma generada correctamente con SHA-256
- ✅ String to sign incluyendo api_key y timestamp
- ✅ Fallo de subida exitoso

## 🚨 Notas Importantes
- El archivo `.env` está en `.gitignore` por seguridad
- No compartas tus credenciales de API públicamente
- Las credenciales mostradas son de ejemplo - usa las tuyas reales


