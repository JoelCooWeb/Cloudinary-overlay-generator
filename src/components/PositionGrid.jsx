import React from 'react';
import { POSICIONES } from '../utils/constants.js';

const PositionGrid = ({ posicion, onPosicionChange }) => {
  const handlePositionSelect = (posicionId) => {
    onPosicionChange(posicionId);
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
          📍
        </div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1f2937',
          margin: '0'
        }}>
          Posición del Overlay
        </h3>
      </div>

      {/* Grid de posiciones */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '8px',
        marginBottom: '16px'
      }}>
        {POSICIONES.map(pos => (
          <button
            key={pos.id}
            onClick={() => handlePositionSelect(pos.id)}
            title={pos.nombre}
            style={{
              width: '100%',
              height: '60px',
              border: posicion === pos.id ? '2px solid #3b82f6' : '2px solid #e5e7eb',
              borderRadius: '8px',
              backgroundColor: posicion === pos.id ? '#eff6ff' : '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'all 0.2s ease',
              boxShadow: posicion === pos.id ? '0 4px 12px rgba(59, 130, 246, 0.15)' : '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              if (posicion !== pos.id) {
                e.target.style.borderColor = '#9ca3af';
                e.target.style.backgroundColor = '#f9fafb';
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
              }
            }}
            onMouseLeave={(e) => {
              if (posicion !== pos.id) {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              }
            }}
          >
            {pos.icon}
          </button>
        ))}
      </div>
      
      {/* Información de posición seleccionada */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '14px',
        color: '#64748b',
        textAlign: 'center'
      }}>
        <span style={{ fontWeight: '500' }}>Posición seleccionada:</span>{' '}
        <span style={{ fontWeight: '600', color: '#1f2937' }}>
          {POSICIONES.find(p => p.id === posicion)?.nombre}
        </span>
      </div>
    </div>
  );
};

export default PositionGrid;
