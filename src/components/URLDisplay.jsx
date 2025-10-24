import React, { useState } from 'react';
import { MENSAJES } from '../utils/constants.js';

const URLDisplay = ({ url }) => {
  const [copiado, setCopiado] = useState(false);

  const copiarUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (err) {
      console.error('Error al copiar URL:', err);
      // Fallback para navegadores que no soportan clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  };

  const abrirUrl = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!url) {
    return (
      <div className="url-display">
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          Genera una imagen para ver la URL de transformación
        </p>
      </div>
    );
  }

  return (
    <div className="url-display">
      <div style={{ marginBottom: '8px' }}>
        <strong>URL de Transformación:</strong>
      </div>
      
      <div style={{ 
        backgroundColor: '#f8f9fa',
        border: '1px solid #dee2e6',
        borderRadius: '4px',
        padding: '12px',
        fontFamily: 'monospace',
        fontSize: '11px',
        wordBreak: 'break-all',
        lineHeight: '1.4',
        maxHeight: '120px',
        overflowY: 'auto'
      }}>
        {url}
      </div>
      
      <div className="url-actions">
        <button 
          className={`btn ${copiado ? 'btn-success' : 'btn-secondary'}`}
          onClick={copiarUrl}
          style={{ fontSize: '12px' }}
        >
          {copiado ? '✓ Copiado' : '📋 Copiar'}
        </button>
        
        <button 
          className="btn"
          onClick={abrirUrl}
          style={{ fontSize: '12px' }}
        >
          🔗 Abrir
        </button>
      </div>
      
      {copiado && (
        <div style={{ 
          marginTop: '8px', 
          fontSize: '12px', 
          color: '#28a745',
          fontWeight: 'bold'
        }}>
          {MENSAJES.URL_COPIADA}
        </div>
      )}
      
      <div style={{ 
        marginTop: '12px', 
        fontSize: '11px', 
        color: '#666',
        backgroundColor: '#e9ecef',
        padding: '8px',
        borderRadius: '4px'
      }}>
        <strong>💡 Tip:</strong> Esta URL se puede usar directamente en cualquier lugar que soporte imágenes web.
        Cloudinary optimiza automáticamente la imagen según el dispositivo.
      </div>
    </div>
  );
};

export default URLDisplay;
