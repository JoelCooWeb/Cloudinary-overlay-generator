/**
 * Configuración de Cloudinary
 * Usa variables de entorno para mayor seguridad
 */

// Configuración usando variables de entorno
export const CLOUDINARY_CONFIG = {
  // Cloud Name desde variable de entorno
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dhuistzdt',
  
  // Credenciales desde variables de entorno
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY || '789836959515799',
  apiSecret: import.meta.env.VITE_CLOUDINARY_API_SECRET || 'JVaZF-4FS9IgTHy_TzUZc8h8wHk',
  
  // Upload preset desde variable de entorno
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'cursor',
};

// Debug: Mostrar configuración cargada
console.log('🔧 Configuración Cloudinary cargada:', {
  cloudName: CLOUDINARY_CONFIG.cloudName,
  apiKey: CLOUDINARY_CONFIG.apiKey,
  apiSecret: CLOUDINARY_CONFIG.apiSecret?.substring(0, 5) + '...',
  uploadPreset: CLOUDINARY_CONFIG.uploadPreset,
  envVars: {
    VITE_CLOUDINARY_CLOUD_NAME: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
    VITE_CLOUDINARY_API_KEY: import.meta.env.VITE_CLOUDINARY_API_KEY,
    VITE_CLOUDINARY_API_SECRET: import.meta.env.VITE_CLOUDINARY_API_SECRET,
    VITE_CLOUDINARY_UPLOAD_PRESET: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  }
});

/**
 * Verifica si las credenciales están configuradas
 */
export const isCloudinaryConfigured = () => {
  console.log('🔍 Verificando configuración Cloudinary:', {
    cloudName: CLOUDINARY_CONFIG.cloudName,
    apiKey: CLOUDINARY_CONFIG.apiKey,
    apiSecret: CLOUDINARY_CONFIG.apiSecret ? 'Presente' : 'Ausente',
    uploadPreset: CLOUDINARY_CONFIG.uploadPreset
  });
  
  // Verificar que todos los campos requeridos estén presentes
  const isConfigured = CLOUDINARY_CONFIG.cloudName && 
                      CLOUDINARY_CONFIG.cloudName !== 'demo' && 
                      CLOUDINARY_CONFIG.apiKey &&
                      CLOUDINARY_CONFIG.apiSecret &&
                      CLOUDINARY_CONFIG.uploadPreset;
  
  console.log('✅ Cloudinary configurado:', isConfigured);
  return isConfigured;
};

/**
 * Obtiene la configuración de Cloudinary
 */
export const getCloudinaryConfig = () => {
  return CLOUDINARY_CONFIG;
};
