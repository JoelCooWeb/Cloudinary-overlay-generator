# 🔧 Prueba con SHA-256 y Múltiples Formatos

## 🔍 Problema Persistente

Aunque el string to sign coincide exactamente, la firma sigue siendo inválida. Esto sugiere que puede ser un problema con:

1. **Algoritmo de hash** - Puede requerir SHA-256 en lugar de SHA-1
2. **Formato de la firma** - Puede requerir un formato específico
3. **Configuración de la cuenta** - Puede tener restricciones especiales

## ✅ Cambios Aplicados

### 1. Cambio a SHA-256
```javascript
// ANTES (SHA-1):
const signature = CryptoJS.HmacSHA1(stringToSign, config.apiSecret).toString();

// AHORA (SHA-256):
const signature = CryptoJS.HmacSHA256(stringToSign, config.apiSecret).toString();
```

### 2. Múltiples Formatos de Firma
Ahora se generan tres tipos de firma para comparar:
- ✅ `signatureSHA1` - Firma con SHA-1
- ✅ `signatureSHA256` - Firma con SHA-256 (formato base64)
- ✅ `signatureHex` - Firma con SHA-256 (formato hexadecimal)

## 🔍 Logs Esperados

Los logs mostrarán:
```
🔐 Generando firma con API Secret correcto:
{
  algorithm: "SHA-256 (probando)"
}

🔐 Generando firma para subida:
{
  stringToSign: "folder=samples/ecommerce&timestamp=...&upload_preset=cursor",
  signatureSHA1: "[firma_sha1]",
  signatureSHA256: "[firma_sha256]",
  signatureHex: "[firma_hex]",
  ...
}
```

## 🚀 Próximo Paso

1. **Reinicia el servidor**: `npm run dev`
2. **Prueba la subida** - Ahora usa SHA-256
3. **Verifica los logs** - Compara las tres firmas generadas
4. **Si sigue fallando**: Podemos probar con el formato hexadecimal

## 🎯 Posibles Soluciones

- Si SHA-256 funciona → Problema resuelto
- Si no funciona → Podemos probar con formato hexadecimal
- Si nada funciona → Puede ser un problema de configuración de la cuenta

## 📋 Nota

Esta prueba nos ayudará a identificar exactamente qué algoritmo y formato requiere tu cuenta de Cloudinary.


