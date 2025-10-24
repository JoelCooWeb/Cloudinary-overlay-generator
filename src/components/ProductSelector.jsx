import React from 'react';
import { PRODUCTOS_EJEMPLO } from '../assets/sample-urls.js';

const ProductSelector = ({ productoId, onProductoChange, cloudName }) => {
  const handleChange = (e) => {
    onProductoChange(e.target.value);
  };

  return (
    <div className="form-group">
      <label className="form-label">Producto:</label>
      <select 
        className="form-control" 
        value={productoId} 
        onChange={handleChange}
      >
        <option value="">Selecciona un producto</option>
        {PRODUCTOS_EJEMPLO.map(producto => (
          <option key={producto.id} value={producto.id}>
            {producto.nombre}
          </option>
        ))}
      </select>
      
      {productoId && (
        <div style={{ marginTop: '8px' }}>
          <img 
            src={`https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop`}
            alt="Preview del producto"
            style={{ 
              width: '60px', 
              height: '60px', 
              objectFit: 'cover', 
              borderRadius: '4px',
              border: '1px solid #ddd'
            }}
          />
          <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
            {PRODUCTOS_EJEMPLO.find(p => p.id === productoId)?.descripcion}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductSelector;
