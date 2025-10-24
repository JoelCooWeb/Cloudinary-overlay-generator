import React, { useState, useEffect } from 'react';
import { generarUrlImagenHero } from './utils/cloudinaryUrl.js';
import { CONFIG_DEFAULT, ERRORES } from './utils/constants.js';
import { CASOS_USO } from './assets/sample-urls.js';
import { getCloudinaryConfig } from './config/cloudinary.js';

// Componentes
import TextInput from './components/TextInput.jsx';
import PositionGrid from './components/PositionGrid.jsx';
import ImagePreview from './components/ImagePreview.jsx';
import URLDisplay from './components/URLDisplay.jsx';
import ImageUpload from './components/ImageUpload.jsx';
import OverlayControls from './components/OverlayControls.jsx';

const App = () => {
  // Estado principal
  const [config, setConfig] = useState(CONFIG_DEFAULT);
  const [urlGenerada, setUrlGenerada] = useState('');
  const [error, setError] = useState('');
  const [cloudName, setCloudName] = useState('');
  const [imagenSubida, setImagenSubida] = useState(null);
  const [downloading, setDownloading] = useState(false);

  // Obtener cloud name de la configuración
  useEffect(() => {
    const cloudinaryConfig = getCloudinaryConfig();
    if (cloudinaryConfig?.cloudName) {
      setCloudName(cloudinaryConfig.cloudName);
    } else {
      setError(ERRORES.CLOUDINARY_NOT_CONFIGURED);
    }
  }, []);

  // Actualizar productoId cuando se sube una imagen
  useEffect(() => {
    if (imagenSubida?.publicId) {
      setConfig(prev => ({ ...prev, productoId: imagenSubida.publicId }));
    }
  }, [imagenSubida]);

  // Generar URL cuando cambia la configuración
  useEffect(() => {
    if (cloudName && config.productoId) {
      try {
        const url = generarUrlImagenHero({ ...config, cloudName });
        setUrlGenerada(url);
        setError('');
      } catch (err) {
        console.log('❌ Error generando URL:', err.message);
        setError(err.message);
        setUrlGenerada('');
      }
    } else {
      setUrlGenerada('');
    }
  }, [config, cloudName]);

  // Handlers para actualizar configuración
  const handleTextoChange = (texto) => {
    setConfig(prev => ({ ...prev, texto }));
  };

  const handlePosicionChange = (posicion) => {
    setConfig(prev => ({ ...prev, posicion }));
  };

  const handleImageUpload = (publicId) => {
    setImagenSubida({ publicId });
  };

  const handleRotacionChange = (rotacion) => {
    setConfig(prev => ({ ...prev, rotacion }));
  };

  const handleAnchoChange = (anchoOverlay) => {
    setConfig(prev => ({ ...prev, anchoOverlay }));
  };

  const handleAltoChange = (altoOverlay) => {
    setConfig(prev => ({ ...prev, altoOverlay }));
  };

  const handleTamanoFuenteChange = (tamanoFuente) => {
    setConfig(prev => ({ ...prev, tamanoFuente }));
  };

  const handleColorTextoChange = (colorTexto) => {
    setConfig(prev => ({ ...prev, colorTexto }));
  };

  const handleColorFondoChange = (colorFondo) => {
    setConfig(prev => ({ ...prev, colorFondo }));
  };

  // Aplicar caso de uso pre-configurado
  const aplicarCasoUso = (casoUso) => {
    setConfig(prev => ({
      ...prev,
      ...casoUso
    }));
  };

  // Resetear configuración
  const resetearConfig = () => {
    setConfig(CONFIG_DEFAULT);
  };

  // Descargar imagen
  const handleDownload = async () => {
    if (!urlGenerada) return;
    
    setDownloading(true);
    try {
      const response = await fetch(urlGenerada);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `banner-desktop-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      console.log('✅ Imagen descargada correctamente');
    } catch (error) {
      console.error('❌ Error al descargar imagen:', error);
      alert('Error al descargar la imagen. Intenta nuevamente.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="container">
      {/* Header Moderno */}
      <header style={{
        background: 'linear-gradient(135deg, #2596be 0%, #67bed9 100%)',
        padding: '16px 32px',
        boxShadow: '0 4px 20px rgba(37, 150, 190, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img 
            src="/images/logo farmatodo.jpg" 
            alt="Farmatodo Logo"
            style={{ 
              height: '40px',
              objectFit: 'contain'
            }}
          />
          <div>
            <h1 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '700',
              color: 'white',
              margin: '0',
              letterSpacing: '-0.5px'
            }}>
              Generador de Banners
            </h1>
            <p style={{ 
              fontSize: '0.875rem',
              color: 'rgba(255, 255, 255, 0.9)',
              margin: '0'
            }}>
              Crea banners profesionales en segundos
            </p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={resetearConfig}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(10px)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
          >
            🔄 Resetear
          </button>
        </div>
      </header>

      {/* Error Message */}
      {error && (
        <div style={{
          background: '#fee2e2',
          border: '1px solid #fecaca',
          color: '#dc2626',
          padding: '16px',
          margin: '16px 32px',
          borderRadius: '8px',
          fontSize: '14px'
        }}>
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '600px 1fr',
        gap: '0',
        overflow: 'hidden'
      }}>
        {/* Sidebar */}
        <div style={{
          background: 'white',
          borderRight: '1px solid #e5e7eb',
          overflowY: 'auto',
          padding: '24px'
        }}>
          {/* Tabs Header */}
          <div style={{
            borderBottom: '1px solid #e5e7eb',
            marginBottom: '20px'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap'
            }}>
              <button style={{
                flex: '1',
                minWidth: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'all 0.2s ease',
                position: 'relative',
                backgroundColor: 'white',
                border: 'none',
                cursor: 'pointer',
                color: '#3b82f6',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                borderBottom: '3px solid #3b82f6'
              }}>
                <div style={{ fontSize: '18px' }}>🎛️</div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start'
                }}>
                  <span style={{
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Controles
                  </span>
                  <span style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>
                    Panel de herramientas
                  </span>
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  right: '0',
                  height: '2px',
                  backgroundColor: '#3b82f6'
                }}></div>
              </button>
            </div>
          </div>

          {/* Subir imagen */}
          <ImageUpload 
            onImageUpload={handleImageUpload}
          />

          {/* Texto */}
          <TextInput 
            texto={config.texto}
            onTextoChange={handleTextoChange}
          />

          {/* Posición */}
          <PositionGrid 
            posicion={config.posicion}
            onPosicionChange={handlePosicionChange}
          />

          {/* Controles avanzados */}
          {config.texto && (
            <OverlayControls
              rotacion={config.rotacion}
              anchoOverlay={config.anchoOverlay}
              altoOverlay={config.altoOverlay}
              tamanoFuente={config.tamanoFuente}
              colorTexto={config.colorTexto}
              colorFondo={config.colorFondo}
              onRotacionChange={handleRotacionChange}
              onAnchoChange={handleAnchoChange}
              onAltoChange={handleAltoChange}
              onTamanoFuenteChange={handleTamanoFuenteChange}
              onColorTextoChange={handleColorTextoChange}
              onColorFondoChange={handleColorFondoChange}
            />
          )}
        </div>

        {/* Preview Area */}
        <div style={{
          background: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          padding: '40px',
          overflowY: 'auto'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            maxWidth: '800px',
            width: '100%'
          }}>
            {/* Header de la vista previa */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <div>
                <h2 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  margin: '0 0 4px 0'
                }}>
                  Vista Previa - Desktop Banner
                </h2>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  margin: '0'
                }}>
                  800 × 400px
                </p>
              </div>
              
              {/* Botón de descargar */}
              <button 
                onClick={handleDownload}
                disabled={downloading || !urlGenerada}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  backgroundColor: downloading || !urlGenerada ? '#9ca3af' : '#2596be',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: downloading || !urlGenerada ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!downloading && urlGenerada) {
                    e.target.style.backgroundColor = '#1e7a9a';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!downloading && urlGenerada) {
                    e.target.style.backgroundColor = '#2596be';
                  }
                }}
              >
                <span>{downloading ? '⏳' : '📥'}</span>
                {downloading ? 'Descargando...' : 'Descargar Desktop Banner'}
              </button>
            </div>

            <ImagePreview 
              url={urlGenerada}
              alt="Banner generado"
            />

            <URLDisplay url={urlGenerada} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
