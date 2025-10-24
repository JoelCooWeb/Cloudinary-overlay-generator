import React from 'react';

const FarmatodoLogo = ({ height = 60 }) => {
  return (
    <svg 
      height={height} 
      viewBox="0 0 200 60" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      {/* Icono de la flor/estrella */}
      <g transform="translate(10, 10)">
        {/* Pétalos blancos */}
        <ellipse cx="20" cy="10" rx="8" ry="15" fill="white" />
        <ellipse cx="30" cy="10" rx="8" ry="15" fill="white" />
        <ellipse cx="25" cy="20" rx="15" ry="8" fill="white" transform="rotate(60 25 20)" />
        
        {/* Pétalos azules */}
        <ellipse cx="15" cy="25" rx="10" ry="18" fill="#2596be" transform="rotate(-30 15 25)" />
        <ellipse cx="35" cy="25" rx="10" ry="18" fill="#67bed9" transform="rotate(30 35 25)" />
      </g>
      
      {/* Texto FARMATODO */}
      <text 
        x="60" 
        y="35" 
        fontFamily="Arial, sans-serif" 
        fontSize="20" 
        fontWeight="bold" 
        fill="#2596be"
      >
        FARMATODO
      </text>
    </svg>
  );
};

export default FarmatodoLogo;
