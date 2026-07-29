// Archivo de Lógica para la creación y publicación de canchas (Promotor)

/**
 * Mapea y prepara el objeto JSON exacto que espera la API de Go y MongoDB.
 */
export const prepararDatosPublicacion = (datosPromotor, usuario) => {
  // Extraigo la cédula de cualquier campo posible
  const cedulaReal = String(usuario?.cedula || usuario?.numeroCedula || usuario?.documento || '');

  // Convierto el precio a número entero limpio
  const precioLimpio = Number(String(datosPromotor.precioHora).replace(/[^0-9]/g, '')) || 50000;

  return {
    // Asignamos tanto el nombre que espera Go como el que espera la tarjeta de React
    usuarioId: cedulaReal,
    promotorCedula: cedulaReal,
    
    nombre: datosPromotor.nombreComplejo,
    nombreComplejo: datosPromotor.nombreComplejo,
    
    nitORut: datosPromotor.nitORut,
    
    ciudad: datosPromotor.ciudadComplejo,
    ciudadComplejo: datosPromotor.ciudadComplejo,
    
    direccion: datosPromotor.direccionComplejo,
    direccionComplejo: datosPromotor.direccionComplejo,
    ubicacion: datosPromotor.direccionComplejo,
    
    telefonoContacto: datosPromotor.telefonoContacto,
    
    tipo: datosPromotor.tipoCancha,
    tipoCancha: datosPromotor.tipoCancha,
    
    precioHora: precioLimpio,
    
    imagen: datosPromotor.imagen?.trim() !== '' 
      ? datosPromotor.imagen.trim() 
      : 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=500&auto=format&fit=crop'
  };
};