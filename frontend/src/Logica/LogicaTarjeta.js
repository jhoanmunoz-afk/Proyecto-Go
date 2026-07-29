// Archivo de Lógica para las Tarjetas del Catálogo de Canchas

/**
 * Proceso la información recibida de la base de datos para garantizar valores seguros
 * e inmunes a errores de tipo de dato (String/Number/Null).
 */
export const procesarDatosCancha = (cancha) => {
  const imagenDefault = 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=500&auto=format&fit=crop';

  // 1. Convertimos el precio a número seguro sin importar si viene como String, Number o undefined
  const precioNumerico = Number(String(cancha?.precioHora || 0).replace(/[^0-9]/g, '')) || 0;
  
  // 2. Formateamos el precio usando Intl.NumberFormat para evitar fallos de método
  const precioFormateado = precioNumerico > 0 
    ? `$${new Intl.NumberFormat('es-CO').format(precioNumerico)}`
    : '$0';

  return {
    imagenUrl: (cancha?.imagen && cancha.imagen.trim() !== '') ? cancha.imagen : imagenDefault,
    precioFormateado: precioFormateado,
    
    // Mapeamos soportando tanto los nombres cortos como los largos del formulario del promotor
    tipo: cancha?.tipo || cancha?.tipoCancha || 'Sintética',
    ciudad: cancha?.ciudad || cancha?.ciudadComplejo || 'Colombia',
    nombre: cancha?.nombre || cancha?.nombreComplejo || 'Cancha Deportiva',
    ubicacion: cancha?.ubicacion || cancha?.direccion || cancha?.direccionComplejo || 'Ubicación no especificada'
  };
};