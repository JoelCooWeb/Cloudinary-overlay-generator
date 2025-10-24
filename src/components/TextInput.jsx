import React from 'react';
import { LIMITES } from '../utils/constants.js';

const TextInput = ({ texto, onTextoChange }) => {
  const handleChange = (e) => {
    const nuevoTexto = e.target.value;
    if (nuevoTexto.length <= LIMITES.textoMaxLength) {
      onTextoChange(nuevoTexto);
    }
  };

  const caracteresRestantes = LIMITES.textoMaxLength - texto.length;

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
          📝
        </div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1f2937',
          margin: '0'
        }}>
          Texto del Overlay
        </h3>
      </div>

      {/* Contenido */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontWeight: '500', 
          color: '#374151',
          fontSize: '14px'
        }}>
          Texto del Overlay:
          <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
            ({caracteresRestantes} caracteres restantes)
          </span>
        </label>
        <input
          type="text"
          value={texto}
          onChange={handleChange}
          placeholder="Ej: 50% DESC, NUEVO, $899"
          maxLength={LIMITES.textoMaxLength}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            transition: 'all 0.2s ease',
            outline: 'none'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3b82f6';
            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e5e7eb';
            e.target.style.boxShadow = 'none';
          }}
        />
        
        {texto && (
          <div style={{ 
            marginTop: '12px', 
            padding: '12px 16px',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '12px', 
            color: '#64748b'
          }}>
            <strong>Vista previa del texto:</strong> 
            <div style={{ 
              marginTop: '8px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              padding: '8px 12px',
              backgroundColor: '#ffffff',
              border: '1px solid #d1d5db',
              borderRadius: '6px'
            }}>
              "{texto}"
            </div>
          </div>
        )}
        
        {caracteresRestantes <= 5 && (
          <div style={{ 
            marginTop: '8px', 
            fontSize: '12px', 
            color: '#dc2626',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <span>⚠️</span>
            Quedan pocos caracteres disponibles
          </div>
        )}
      </div>
    </div>
  );
};

export default TextInput;
