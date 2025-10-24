import React, { useState, useEffect } from 'react';

const ImagePreview = ({ url, alt = 'Preview de imagen generada' }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Reiniciar estado cuando cambia la URL
  useEffect(() => {
    if (url) {
      setLoading(true);
      setError(false);
    }
  }, [url]);

  const handleImageLoad = () => {
    setLoading(false);
    setError(false);
    console.log('✅ Imagen cargada correctamente:', url);
  };

  const handleImageError = (e) => {
    setLoading(false);
    setError(true);
    if (import.meta.env.DEV) {
      console.log('🚨 Error al cargar imagen:', url);
    }
  };

  // Usar la URL de Cloudinary directamente
  const imageSource = url;

  if (!imageSource) {
    return (
      <div style={{ marginTop: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '800px',
              height: '400px',
              border: '2px solid #d1d5db',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
              backgroundColor: 'white'
            }}
          >
            {/* Canvas vacío - solo muestra el área de preview */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '800px',
            height: '400px',
            border: '2px solid #d1d5db',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white'
          }}
        >
          {/* Imagen - siempre renderizada para que onLoad funcione */}
          <img
            src={imageSource}
            alt={alt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: loading || error ? 'none' : 'block'
            }}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          
          {/* Estado de carga */}
          {loading && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'white',
              zIndex: 10
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid #f3f4f6',
                  borderTop: '3px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  margin: '0 auto 16px'
                }}></div>
                <p style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  fontWeight: '500'
                }}>
                  Cargando imagen...
                </p>
              </div>
            </div>
          )}
          
          {/* Estado de error */}
          {error && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#fef2f2',
              zIndex: 10
            }}>
              <div style={{ textAlign: 'center', padding: '24px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#fee2e2',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px'
                }}>
                  ❌
                </div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#dc2626',
                  marginBottom: '8px'
                }}>
                  Error al cargar la imagen
                </h3>
                <p style={{
                  fontSize: '12px',
                  color: '#ef4444'
                }}>
                  Verifica que las credenciales de Cloudinary estén configuradas correctamente
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Información adicional cuando la imagen está cargada */}
      {url && !loading && !error && (
        <div style={{
          marginTop: '16px',
          padding: '12px',
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <span style={{
            fontSize: '12px',
            color: '#2563eb',
            fontWeight: '500'
          }}>
            ✅ Imagen generada correctamente
          </span>
        </div>
      )}
      
      {/* CSS para la animación del spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ImagePreview;
