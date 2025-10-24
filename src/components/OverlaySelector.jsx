import React from 'react';

// Colores disponibles para ribbons
const COLORES_RIBBON = [
  { id: '', nombre: 'Sin overlay', color: '#f8f9fa', tipo: 'none' },
  { id: 'rojo', nombre: 'Ribbon Rojo', color: '#FF0000', tipo: 'ribbon' },
  { id: 'azul', nombre: 'Ribbon Azul', color: '#0066CC', tipo: 'ribbon' },
  { id: 'dorado', nombre: 'Ribbon Dorado', color: '#FFD700', tipo: 'ribbon' },
  { id: 'negro', nombre: 'Ribbon Negro', color: '#000000', tipo: 'ribbon' },
  { id: 'verde', nombre: 'Ribbon Verde', color: '#00AA00', tipo: 'ribbon' },
  { id: 'naranja', nombre: 'Ribbon Naranja', color: '#FF6600', tipo: 'ribbon' },
  { id: 'morado', nombre: 'Ribbon Morado', color: '#6600CC', tipo: 'ribbon' },
  { id: 'rosa', nombre: 'Ribbon Rosa', color: '#FF69B4', tipo: 'ribbon' },
  { id: 'turquesa', nombre: 'Ribbon Turquesa', color: '#40E0D0', tipo: 'ribbon' },
  { id: 'gris', nombre: 'Ribbon Gris', color: '#808080', tipo: 'ribbon' },
  { id: 'blanco', nombre: 'Ribbon Blanco', color: '#FFFFFF', tipo: 'ribbon' }
];

const OverlaySelector = ({ overlayId, onOverlayChange }) => {
  const handleOverlaySelect = (colorId) => {
    onOverlayChange(colorId);
  };

  return (
    <div className="form-group">
      <label className="form-label">Overlay:</label>
      <div className="overlay-grid">
        {COLORES_RIBBON.map(color => (
          <div 
            key={color.id}
            className={`overlay-item ${overlayId === color.id ? 'active' : ''}`}
            onClick={() => handleOverlaySelect(color.id)}
          >
            <div style={{ 
              width: '100%', 
              height: '60px', 
              backgroundColor: color.color,
              border: color.tipo === 'none' ? '2px dashed #ddd' : '2px solid #fff',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '4px',
              color: color.tipo === 'none' ? '#666' : 
                     color.color === '#FFFFFF' ? '#000' : '#fff',
              fontSize: '12px',
              fontWeight: 'bold',
              boxShadow: color.tipo === 'ribbon' ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'
            }}>
              {color.tipo === 'none' ? 'Sin overlay' : 'RIBBON'}
            </div>
            <div className="overlay-name">{color.nombre}</div>
          </div>
        ))}
      </div>
      
      {overlayId && (
        <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
          {COLORES_RIBBON.find(c => c.id === overlayId)?.nombre} - Ribbon que se extiende hacia la esquina
        </p>
      )}
    </div>
  );
};

export default OverlaySelector;
