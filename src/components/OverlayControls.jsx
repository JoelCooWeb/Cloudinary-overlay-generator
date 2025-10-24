import React from 'react';

const OverlayControls = ({ 
  rotacion, 
  anchoOverlay, 
  altoOverlay, 
  tamanoFuente, 
  colorTexto, 
  colorFondo,
  onRotacionChange,
  onAnchoChange,
  onAltoChange,
  onTamanoFuenteChange,
  onColorTextoChange,
  onColorFondoChange
}) => {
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
          🎨
        </div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1f2937',
          margin: '0'
        }}>
          Personalización del Overlay
        </h3>
      </div>
      
      {/* Rotación */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
          🔄 Rotación: {rotacion}°
        </label>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <button 
            onClick={() => onRotacionChange(0)}
            style={{
              padding: '8px 16px',
              backgroundColor: rotacion === 0 ? '#667eea' : '#e0e0e0',
              color: rotacion === 0 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            0°
          </button>
          <button 
            onClick={() => onRotacionChange(90)}
            style={{
              padding: '8px 16px',
              backgroundColor: rotacion === 90 ? '#667eea' : '#e0e0e0',
              color: rotacion === 90 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            90°
          </button>
          <button 
            onClick={() => onRotacionChange(180)}
            style={{
              padding: '8px 16px',
              backgroundColor: rotacion === 180 ? '#667eea' : '#e0e0e0',
              color: rotacion === 180 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            180°
          </button>
          <button 
            onClick={() => onRotacionChange(270)}
            style={{
              padding: '8px 16px',
              backgroundColor: rotacion === 270 ? '#667eea' : '#e0e0e0',
              color: rotacion === 270 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            270°
          </button>
        </div>
      </div>

      {/* Dimensiones */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
          📏 Ancho del Overlay: {anchoOverlay === 200 && altoOverlay === 80 ? 'Auto' : `${anchoOverlay}px`}
        </label>
        <input
          type="range"
          min="100"
          max="600"
          step="10"
          value={anchoOverlay}
          onChange={(e) => onAnchoChange(Number(e.target.value))}
          style={{ width: '100%' }}
        />
        {anchoOverlay === 200 && altoOverlay === 80 && (
          <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
            ℹ️ Modo automático: el overlay se ajusta al texto
          </p>
        )}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
          📐 Alto del Overlay: {anchoOverlay === 200 && altoOverlay === 80 ? 'Auto' : `${altoOverlay}px`}
        </label>
        <input
          type="range"
          min="50"
          max="200"
          step="5"
          value={altoOverlay}
          onChange={(e) => onAltoChange(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      {/* Tamaño de fuente */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
          🔤 Tamaño de Fuente: {tamanoFuente}px
        </label>
        <input
          type="range"
          min="20"
          max="80"
          step="2"
          value={tamanoFuente}
          onChange={(e) => onTamanoFuenteChange(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      {/* Colores del Overlay */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '12px', fontWeight: 'bold', color: '#555', fontSize: '16px' }}>
          🎨 Colores del Overlay
        </label>
        
        {/* Color de Fondo */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#666' }}>
            Color de Fondo
          </label>
          
          {/* Input para código de color personalizado */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <input
              type="color"
              value={`#${colorFondo}`}
              onChange={(e) => onColorFondoChange(e.target.value.substring(1))}
              style={{ 
                width: '50px', 
                height: '40px', 
                cursor: 'pointer', 
                border: '2px solid #ddd', 
                borderRadius: '8px' 
              }}
            />
            <input
              type="text"
              value={colorFondo}
              onChange={(e) => onColorFondoChange(e.target.value.replace('#', ''))}
              placeholder="ff6600"
              maxLength="6"
              style={{ 
                flex: 1, 
                padding: '10px 12px', 
                border: '2px solid #e0e0e0', 
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontSize: '14px',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(50px, 1fr))', gap: '8px' }}>
            {[
              { color: 'ff0000', nombre: 'Rojo' },
              { color: 'dc143c', nombre: 'Rojo Oscuro' },
              { color: 'ff6b6b', nombre: 'Rojo Claro' },
              { color: '0066cc', nombre: 'Azul' },
              { color: '2596be', nombre: 'Azul Farmatodo' },
              { color: '67bed9', nombre: 'Azul Claro' },
              { color: 'ffd700', nombre: 'Dorado' },
              { color: 'ffb700', nombre: 'Amarillo' },
              { color: 'ffa500', nombre: 'Naranja' },
              { color: '000000', nombre: 'Negro' },
              { color: '333333', nombre: 'Gris Oscuro' },
              { color: '808080', nombre: 'Gris' },
              { color: '00aa00', nombre: 'Verde' },
              { color: '28a745', nombre: 'Verde Claro' },
              { color: '00d084', nombre: 'Verde Menta' },
              { color: 'ff6600', nombre: 'Naranja Fuerte' },
              { color: '9933cc', nombre: 'Morado' },
              { color: '8b00ff', nombre: 'Violeta' },
              { color: 'ff1493', nombre: 'Rosa' },
              { color: 'ff69b4', nombre: 'Rosa Claro' },
              { color: '40e0d0', nombre: 'Turquesa' },
              { color: '00ced1', nombre: 'Cian' },
              { color: 'ffffff', nombre: 'Blanco' },
              { color: 'f8f9fa', nombre: 'Gris Claro' }
            ].map(({ color, nombre }) => (
              <button
                key={color}
                onClick={() => onColorFondoChange(color)}
                title={nombre}
                style={{
                  width: '100%',
                  height: '50px',
                  backgroundColor: `#${color}`,
                  border: colorFondo === color ? '3px solid #2596be' : '2px solid #ddd',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  boxShadow: colorFondo === color ? '0 0 12px rgba(37, 150, 190, 0.5)' : '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  if (colorFondo !== color) {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (colorFondo !== color) {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* Color de Texto */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#666' }}>
            Color del Texto
          </label>
          
          {/* Input para código de color personalizado */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <input
              type="color"
              value={`#${colorTexto}`}
              onChange={(e) => onColorTextoChange(e.target.value.substring(1))}
              style={{ 
                width: '50px', 
                height: '40px', 
                cursor: 'pointer', 
                border: '2px solid #ddd', 
                borderRadius: '8px' 
              }}
            />
            <input
              type="text"
              value={colorTexto}
              onChange={(e) => onColorTextoChange(e.target.value.replace('#', ''))}
              placeholder="ffffff"
              maxLength="6"
              style={{ 
                flex: 1, 
                padding: '10px 12px', 
                border: '2px solid #e0e0e0', 
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontSize: '14px',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            {[
              { color: 'ffffff', nombre: 'Blanco' },
              { color: '000000', nombre: 'Negro' },
              { color: 'ffd700', nombre: 'Dorado' },
              { color: '2596be', nombre: 'Azul' }
            ].map(({ color, nombre }) => (
              <button
                key={color}
                onClick={() => onColorTextoChange(color)}
                title={nombre}
                style={{
                  flex: 1,
                  height: '50px',
                  backgroundColor: `#${color}`,
                  border: colorTexto === color ? '3px solid #2596be' : '2px solid #ddd',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  boxShadow: colorTexto === color ? '0 0 12px rgba(37, 150, 190, 0.5)' : '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverlayControls;
