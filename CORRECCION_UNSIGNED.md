# 🔧 Corrección de Parámetros para Subida Sin Firmar

## ❌ Error Identificado

El error mostró dos problemas principales:

1. **Parámetro no permitido**: `use_filename` no está permitido en subidas sin firmar
2. **Upload preset no autorizado**: El preset debe estar en la lista blanca para subidas sin firmar

## ✅ Corrección Aplicada

### Parámetros Corregidos

**ANTES (incorrecto):**
```javascript
formData.append('upload_preset', config.uploadPreset);
formData.append('folder', 'samples/ecommerce');
formData.append('use_filename', 'true'); // ❌ No permitido
```

**AHORA (correcto):**
```javascript
formData.append('upload_preset', config.uploadPreset);
formData.append('folder', 'samples/ecommerce');
// use_filename removido - no permitido en subidas sin firmar
```

### Parámetros Permitidos para Subidas Sin Firmar

Según el error de Cloudinary, solo estos parámetros están permitidos:
- ✅ `upload_preset`
- ✅ `callback`
- ✅ `public_id`
- ✅ `folder`
- ✅ `asset_folder`
- ✅ `tags`
- ✅ `context`
- ✅ `metadata`
- ✅ `face_coordinates`
- ✅ `custom_coordinates`
- ✅ `source`
- ✅ `filename_override`
- ✅ `manifest_transformation`
- ✅ `manifest_json`
- ✅ `template`
- ✅ `template_vars`
- ✅ `regions`
- ✅ `public_id_prefix`

## 🚨 Problema Restante: Upload Preset en Lista Blanca

El error indica que el upload preset "cursor" debe estar en la lista blanca para subidas sin firmar.

### Soluciones Posibles:

1. **Configurar el upload preset como "Unsigned"** en la consola de Cloudinary
2. **Agregar el preset a la lista blanca** para subidas sin firmar
3. **Volver a usar subidas con firma** si el preset debe ser "Signed"

## 🚀 Próximo Paso

1. **Reinicia el servidor**: `npm run dev`
2. **Prueba la subida** - Debería funcionar si el preset está configurado correctamente
3. **Si sigue fallando**: Necesitaremos configurar el upload preset en Cloudinary

## 🔍 Logs Esperados

```
📤 Preparando subida SIN FIRMA (usando solo upload preset):
{
  cloudName: "dhuistzdt",
  uploadPreset: "cursor",
  folder: "samples/ecommerce",
  note: "use_filename removido - no permitido en subidas sin firmar"
}
```

## ⚠️ Acción Requerida

Si el error persiste, necesitarás:
1. Ir a la consola de Cloudinary
2. Buscar el upload preset "cursor"
3. Cambiar el "Signing mode" de "Signed" a "Unsigned"
4. O agregar el preset a la lista blanca para subidas sin firmar


