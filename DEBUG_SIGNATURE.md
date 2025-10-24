# 🔍 Debug de Firma de Cloudinary

## ✅ Estado Actual

El string to sign ahora es **correcto** y coincide exactamente con lo que Cloudinary espera:

```
folder=samples/ecommerce&timestamp=1761163352&upload_preset=cursor&use_filename=true
```

## ❌ Problema Restante

Aunque el string to sign es correcto, la firma sigue siendo inválida. Esto sugiere:

1. **Algoritmo de hash incorrecto** - Puede ser SHA-1 en lugar de SHA-256
2. **API Secret incorrecto** - El secret puede no ser válido
3. **Formato de la firma** - Puede haber un problema con el formato

## 🔧 Cambios Aplicados para Debug

### 1. Cambio a SHA-1
```javascript
const signature = CryptoJS.HmacSHA1(stringToSign, config.apiSecret).toString();
```

### 2. Generación de Ambas Firmas
Ahora se generan ambas firmas (SHA-1 y SHA-256) para comparar.

### 3. Debug del API Secret
Se muestra el API Secret completo en los logs para verificación.

## 📋 Próximos Pasos

1. **Probar con SHA-1**: Reinicia el servidor y prueba la subida
2. **Verificar API Secret**: Compara el secret mostrado en los logs con el de tu cuenta
3. **Si sigue fallando**: Podemos probar otros métodos de generación de firma

## 🔍 Logs Esperados

Los logs ahora mostrarán:
```
🔐 Generando firma con API Secret correcto:
{
  apiSecret: "JVaZF...",
  apiSecretLength: 27,
  apiSecretFull: "JVaZF-4FS9IgTHy_TzUZc8h8wHk",
  algorithm: "SHA-1"
}

🔐 Generando firma para subida:
{
  stringToSign: "folder=samples/ecommerce&timestamp=...&upload_preset=cursor&use_filename=true",
  signatureSHA1: "[firma_sha1]",
  signatureSHA256: "[firma_sha256]",
  ...
}
```

## 🚀 Instrucciones

1. Reinicia el servidor: `npm run dev`
2. Prueba la subida de una imagen
3. Verifica en los logs si el API Secret es correcto
4. Compara las firmas SHA-1 y SHA-256