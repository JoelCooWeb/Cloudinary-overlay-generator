# 🔐 Configuración con Variables de Entorno (.env)

Para mayor seguridad, ahora el sistema usa variables de entorno. Sigue estos pasos:

## 📋 Pasos para Configurar

### 1. Crear archivo `.env`
Crea un archivo llamado `.env` en la raíz del proyecto (mismo nivel que `package.json`):

```bash
# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=dxtqjqj8h
VITE_CLOUDINARY_API_KEY=TU_API_KEY_REAL
VITE_CLOUDINARY_API_SECRET=TU_API_SECRET_REAL
VITE_CLOUDINARY_UPLOAD_PRESET=ml_default
```

### 2. Obtener Credenciales Reales
Ve a [cloudinary.com/console](https://cloudinary.com/console) y obtén:
- **API Key**: Un número largo
- **API Secret**: Una cadena de texto

### 3. Actualizar el archivo `.env`
Reemplaza los valores de ejemplo con tus credenciales reales:

```bash
# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=dxtqjqj8h
VITE_CLOUDINARY_API_KEY=987654321098765
VITE_CLOUDINARY_API_SECRET=xyz123abc456def
VITE_CLOUDINARY_UPLOAD_PRESET=ml_default
```

### 4. Reiniciar la Aplicación
```bash
npm run dev
```

## ⚠️ Importante

- **Nunca subas** el archivo `.env` a repositorios públicos
- **El archivo `.env` ya está en `.gitignore`** por seguridad
- **Usa valores reales** de tu cuenta de Cloudinary

## 🧪 Probar la Configuración

1. Crea el archivo `.env` con tus credenciales
2. Reinicia la aplicación
3. Intenta subir una imagen
4. Debería funcionar sin errores

## 🆘 Si Sigue Fallando

1. Verifica que el archivo `.env` esté en la raíz del proyecto
2. Asegúrate de que las credenciales sean exactas
3. Reinicia la aplicación después de cambiar el `.env`
4. Revisa la consola para más detalles


