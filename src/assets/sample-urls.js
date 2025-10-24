// Catálogo de assets de ejemplo para el POC
// Estas son URLs públicas que puedes usar para probar la funcionalidad

export const PRODUCTOS_EJEMPLO = [
  {
    id: 'sample',
    nombre: 'Imagen de Muestra',
    url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
    descripcion: 'Imagen de muestra de Cloudinary'
  },
  {
    id: 'sample-2',
    nombre: 'Imagen de Muestra 2',
    url: 'https://res.cloudinary.com/demo/image/upload/sample-2.jpg',
    descripcion: 'Segunda imagen de muestra de Cloudinary'
  },
  {
    id: 'sample-3',
    nombre: 'Imagen de Muestra 3',
    url: 'https://res.cloudinary.com/demo/image/upload/sample-3.jpg',
    descripcion: 'Tercera imagen de muestra de Cloudinary'
  },
  {
    id: 'sample-4',
    nombre: 'Imagen de Muestra 4',
    url: 'https://res.cloudinary.com/demo/image/upload/sample-4.jpg',
    descripcion: 'Cuarta imagen de muestra de Cloudinary'
  },
  {
    id: 'sample-5',
    nombre: 'Imagen de Muestra 5',
    url: 'https://res.cloudinary.com/demo/image/upload/sample-5.jpg',
    descripcion: 'Quinta imagen de muestra de Cloudinary'
  }
];

export const OVERLAYS_EJEMPLO = [
  {
    id: 'badge-circulo-rojo',
    nombre: 'Ribbon Vertical Rojo',
    url: 'https://res.cloudinary.com/demo/image/upload/w_200,h_200,c_fill,r_max,co_rgb:FF0000,bo_4px_solid_rgb:FFFFFF/overlays/badge-circulo-rojo.png',
    descripcion: 'Ribbon vertical rojo que se extiende hacia la izquierda',
    tipo: 'ribbon'
  },
  {
    id: 'badge-rectangulo-azul',
    nombre: 'Ribbon Vertical Azul',
    url: 'https://res.cloudinary.com/demo/image/upload/w_200,h_100,c_fill,co_rgb:0066CC,bo_2px_solid_rgb:FFFFFF/overlays/badge-rectangulo-azul.png',
    descripcion: 'Ribbon vertical azul que se extiende hacia la izquierda',
    tipo: 'ribbon'
  },
  {
    id: 'ribbon-esquina-dorado',
    nombre: 'Ribbon Vertical Dorado',
    url: 'https://res.cloudinary.com/demo/image/upload/w_150,h_150,c_fill,co_rgb:FFD700,bo_2px_solid_rgb:FFFFFF/overlays/ribbon-esquina-dorado.png',
    descripcion: 'Ribbon vertical dorado que se extiende hacia la izquierda',
    tipo: 'ribbon'
  },
  {
    id: 'banner-inferior-negro',
    nombre: 'Ribbon Vertical Negro',
    url: 'https://res.cloudinary.com/demo/image/upload/w_300,h_80,c_fill,co_rgb:000000,bo_1px_solid_rgb:FFFFFF/overlays/banner-inferior-negro.png',
    descripcion: 'Ribbon vertical negro que se extiende hacia la izquierda',
    tipo: 'ribbon'
  }
];

// Instrucciones para subir tus propios assets a Cloudinary:
export const INSTRUCCIONES_CLOUDINARY = `
Para usar tus propios assets:

1. Sube tus imágenes de productos a la carpeta 'products/' en Cloudinary
2. Sube tus overlays a la carpeta 'overlays/' en Cloudinary
3. Actualiza este archivo con los IDs reales de tus assets
4. Asegúrate de que los overlays tengan transparencia (PNG)

Convención de nombres:
- Productos: products/nombre-producto.jpg
- Overlays: overlays/tipo-overlay.png

Ejemplo de URL de Cloudinary:
https://res.cloudinary.com/TU_CLOUD_NAME/image/upload/products/mi-producto.jpg
`;

// Casos de uso pre-configurados
export const CASOS_USO = {
  oferta: {
    nombre: 'Badge de Oferta',
    producto: 'sample',
    overlay: 'rojo',
    texto: '50% DESC',
    posicion: 'north_east',
    offsetX: 20,
    offsetY: 20
  },
  nuevo: {
    nombre: 'Ribbon Producto Nuevo',
    producto: 'sample-2',
    overlay: 'dorado',
    texto: 'NUEVO',
    posicion: 'north_west',
    offsetX: 20,
    offsetY: 20
  },
  precio: {
    nombre: 'Banner de Precio',
    producto: 'sample-3',
    overlay: 'negro',
    texto: '$899',
    posicion: 'south',
    offsetX: 0,
    offsetY: 20
  },
  protector: {
    nombre: 'Ribbon Vertical Protector',
    producto: 'sample-4',
    overlay: 'naranja',
    texto: 'PROTECTOR SOLAR FACIAL TOQUE SECO',
    posicion: 'north_east',
    offsetX: 0,
    offsetY: 20,
    rotacion: 270,
    anchoOverlay: 200,
    altoOverlay: 80,
    tamanoFuente: 50,
    colorTexto: 'ffffff',
    colorFondo: 'ff6600'
  },
  informacion: {
    nombre: 'Ribbon Vertical Azul',
    producto: 'sample-5',
    overlay: 'azul',
    texto: 'INFORMACION IMPORTANTE',
    posicion: 'north_east',
    offsetX: 10,
    offsetY: 10
  },
  natural: {
    nombre: 'Ribbon Vertical Verde',
    producto: 'sample',
    overlay: 'verde',
    texto: 'PRODUCTO NATURAL',
    posicion: 'north_east',
    offsetX: 10,
    offsetY: 10
  },
  oferta_rojo: {
    nombre: 'Ribbon Vertical Rojo',
    producto: 'sample-2',
    overlay: 'rojo',
    texto: 'OFERTA LIMITADA',
    posicion: 'north_east',
    offsetX: 10,
    offsetY: 10
  }
};
