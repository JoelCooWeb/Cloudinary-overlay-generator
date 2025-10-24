import React, { useState } from 'react';
import { getCloudinaryConfig, isCloudinaryConfigured } from '../config/cloudinary.js';
import CryptoJS from 'crypto-js';

// Función para generar firma de Cloudinary para subida
const generateSignatureForUpload = (config, timestamp, file) => {
  // Para subidas con upload preset, incluir todos los parámetros en el string to sign
  // Los parámetros deben estar ordenados alfabéticamente (sin use_filename)
  const stringToSign = `folder=samples/ecommerce&timestamp=${timestamp}&upload_preset=${config.uploadPreset}`;
  
  // Generar firma HMAC-SHA1 usando crypto-js
  const signatureSHA1 = CryptoJS.HmacSHA1(stringToSign, config.apiSecret).toString();
  
  // Generar firma HMAC-SHA256 usando crypto-js (formato base64)
  const signatureSHA256 = CryptoJS.HmacSHA256(stringToSign, config.apiSecret).toString();
  
  // Generar firma HMAC-SHA256 con formato hexadecimal (probando este formato)
  const signature = CryptoJS.HmacSHA256(stringToSign, config.apiSecret).toString(CryptoJS.enc.Hex);
  
  // Verificación de firma
  console.log('🔐 Generando firma con API Secret correcto:', {
    apiSecret: config.apiSecret.substring(0, 5) + '...',
    apiSecretLength: config.apiSecret.length,
    apiSecretFull: config.apiSecret, // Solo para debug - remover después
    algorithm: 'SHA-256 HEX (probando)'
  });
  
  console.log('🔐 Generando firma para subida:', {
    stringToSign,
    signatureSHA1: signatureSHA1,
    signatureSHA256: signatureSHA256,
    signatureHex: signature,
    timestamp,
    fileName: file.name,
    fileSize: file.size,
    apiSecret: config.apiSecret.substring(0, 5) + '...', // Solo mostrar primeros 5 caracteres por seguridad
    apiSecretLength: config.apiSecret.length,
    apiKey: config.apiKey,
    uploadPreset: config.uploadPreset
  });
  
  return signature;
};


const ImageUpload = ({ onImageUpload }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedImage, setUploadedImage] = useState(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido');
      return;
    }

    // Validar tamaño (máximo 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('El archivo es demasiado grande. Máximo 10MB');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const config = getCloudinaryConfig();
      
      if (!isCloudinaryConfigured()) {
        throw new Error('Cloudinary no está configurado. Por favor configura tus credenciales en src/config/cloudinary.js');
      }

      // Crear FormData para la subida autenticada
      const timestamp = Math.round((new Date()).getTime() / 1000).toString();
      
      // Generar firma con todos los parámetros de la solicitud
      const signature = generateSignatureForUpload(config, timestamp, file);
      
      console.log('📤 Preparando subida SIN FIRMA (upload preset Unsigned):', {
        cloudName: config.cloudName,
        uploadPreset: config.uploadPreset,
        folder: 'samples/ecommerce',
        note: 'Subida sin firma - preset debe ser Unsigned'
      });
      
      // Subida sin firma (upload preset debe ser "Unsigned")
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', config.uploadPreset);
      
      // Parámetros de configuración
      formData.append('folder', 'samples/ecommerce');

      // Subir a Cloudinary
      const response = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error al subir la imagen: ${errorData.error?.message || 'Error desconocido'}`);
      }

      const result = await response.json();
      
      setUploadedImage(result);
      onImageUpload(result.public_id);
      
      console.log('✅ Imagen subida exitosamente a Cloudinary:', result);
      
    } catch (error) {
      console.error('❌ Error al subir imagen:', error);
      alert('Error al subir la imagen. Por favor intenta de nuevo.');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      padding: '24px',
      border: '1px solid #f3f4f6',
      marginBottom: '24px'
    }}>
      {/* Header de la sección */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '20px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          backgroundColor: '#f0f9ff',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px'
        }}>
          🖼️
        </div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1f2937',
          margin: '0'
        }}>
          Imagen de Fondo
        </h3>
      </div>
      
      {/* Campo de upload - Solo se muestra cuando no hay imagen subida */}
      {!uploadedImage && (
        <div 
          style={{ 
            border: '2px dashed #d1d5db', 
            borderRadius: '12px', 
            padding: '24px', 
            textAlign: 'center',
            backgroundColor: uploading ? '#f8fafc' : '#ffffff',
            cursor: uploading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        onMouseEnter={(e) => {
          if (!uploading && !uploadedImage) {
            e.currentTarget.style.borderColor = '#3b82f6';
            e.currentTarget.style.backgroundColor = '#eff6ff';
            e.currentTarget.querySelector('svg').style.color = '#3b82f6';
            e.currentTarget.querySelector('div > div:first-child').style.color = '#3b82f6';
          }
        }}
        onMouseLeave={(e) => {
          if (!uploading && !uploadedImage) {
            e.currentTarget.style.borderColor = '#d1d5db';
            e.currentTarget.style.backgroundColor = '#ffffff';
            e.currentTarget.querySelector('svg').style.color = '#6b7280';
            e.currentTarget.querySelector('div > div:first-child').style.color = '#374151';
          }
        }}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={uploading}
          style={{ display: 'none' }}
          id="image-upload"
        />
        <label htmlFor="image-upload" style={{ 
          cursor: uploading ? 'not-allowed' : 'pointer', 
          display: 'block',
          width: '100%'
        }}>
          {uploading ? (
            <div>
              {/* Spinner animado */}
              <div style={{
                width: '40px',
                height: '40px',
                border: '3px solid #f3f4f6',
                borderTop: '3px solid #8b5cf6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px'
              }}></div>
              <div style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                fontWeight: '500',
                marginBottom: '8px'
              }}>
                Subiendo imagen...
              </div>
              <div style={{ 
                width: '100%', 
                height: '4px', 
                backgroundColor: '#e5e7eb', 
                borderRadius: '2px', 
                marginTop: '8px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${uploadProgress}%`, 
                  height: '100%', 
                  backgroundColor: '#8b5cf6', 
                  borderRadius: '2px',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
            </div>
          ) : !uploadedImage ? (
            <div>
              {/* Estado inicial - Diseño exacto del proyecto ftd-banner-generate-ai-v1 */}
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '8px'
              }}>
                {/* Icono de upload - SVG exacto */}
                <div style={{
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6b7280'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7,10 12,15 17,10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                </div>
                
                <div style={{ textAlign: 'left' }}>
                  <div style={{ 
                    fontSize: '16px', 
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '4px'
                  }}>
                    Subir Imagen de Fondo
                  </div>
                  
                  <div style={{ 
                    fontSize: '14px', 
                    color: '#6b7280'
                  }}>
                    JPG, PNG, GIF, WebP (máx. 10MB)
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </label>
        
        {/* Efecto de fondo sutil */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.02) 0%, rgba(59, 130, 246, 0.02) 100%)',
          pointerEvents: 'none'
        }}></div>
        </div>
      )}

      {/* Campo para cambiar imagen cuando ya hay una subida */}
      {uploadedImage && (
        <div style={{ marginTop: '16px' }}>
          <label style={{
            display: 'block',
            cursor: 'pointer',
            position: 'relative'
          }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
            
            <div style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '16px',
              border: '2px dashed #d1d5db',
              borderRadius: '12px',
              backgroundColor: 'white',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.backgroundColor = '#eff6ff';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = '#d1d5db';
              e.target.style.backgroundColor = 'white';
            }}>
              <div style={{ 
                color: '#9ca3af',
                transition: 'color 0.2s ease'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7,10 12,15 17,10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </div>
              
              <div style={{ textAlign: 'left' }}>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '4px'
                }}>
                  Cambiar Imagen de Fondo
                </div>
                
                <div style={{ 
                  fontSize: '14px', 
                  color: '#6b7280'
                }}>
                  JPG, PNG, GIF, WebP (máx. 10MB)
                </div>
              </div>
            </div>
          </label>
        </div>
      )}
      
      {/* CSS para la animación del spinner */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ImageUpload;
