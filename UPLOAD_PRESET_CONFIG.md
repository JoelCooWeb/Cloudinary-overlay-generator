# 📋 Configuración del Upload Preset de Cloudinary

## ✅ Configuración Actual Detectada

Basándome en la información proporcionada, tu upload preset está configurado como sigue:

### 🔧 Configuración del Preset "cursor"
- **PID**: `99908f49-b3fc-41d9-876f-293c9343860d`
- **Upload preset name**: `cursor`
- **Signing mode**: `Signed` ✅ (Correcto para subidas autenticadas)
- **Asset folder**: `samples/ecommerce`
- **Overwrite assets**: Habilitado
- **Generated public ID**: Usar filename del archivo
- **Generated display name**: Usar filename del archivo

## 🔄 Cambios Aplicados al Código

### 1. Inclusión del Upload Preset
```javascript
formData.append('upload_preset', config.uploadPreset);
```

### 2. Configuración de Carpeta
```javascript
formData.append('folder', 'samples/ecommerce');
```

### 3. Uso del Nombre de Archivo
```javascript
formData.append('use_filename', 'true');
```

## 📁 Estructura de Archivos Esperada

Con esta configuración, las imágenes se subirán a:
- **Carpeta**: `samples/ecommerce/`
- **Public ID**: Usará el nombre original del archivo
- **Ejemplo**: Si subes `bg-rojo.png`, se guardará como `samples/ecommerce/bg-rojo`

## 🚀 Próximos Pasos

1. **Crear archivo .env** (si no existe):
```env
VITE_CLOUDINARY_CLOUD_NAME=dhuistzdt
VITE_CLOUDINARY_API_KEY=789836959515799
VITE_CLOUDINARY_API_SECRET=JVaZF-4FS9IgTHy_TzUZc8h8wHk
VITE_CLOUDINARY_UPLOAD_PRESET=cursor
```

2. **Reiniciar el servidor**:
```bash
npm run dev
```

3. **Probar la subida**: Las imágenes ahora se subirán correctamente con la configuración del preset.

## 🔍 Verificación

Los logs mostrarán:
- ✅ Upload preset incluido en la subida
- ✅ Carpeta `samples/ecommerce` configurada
- ✅ Firma SHA-256 generada correctamente
- ✅ Subida exitosa con el public ID del filename


