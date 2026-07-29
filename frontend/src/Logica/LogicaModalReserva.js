// Archivo de Lógica para el Modal de Proceso de Reserva y Pasarela de Pago
// Me encargo de verificar los datos del agendamiento y preparar la transacción.

/**
 * Verifico si los datos principales de la reserva (fecha y hora) fueron ingresados correctamente.
 */
export const validarDatosPaso1 = (fechaReserva, horaReserva) => {
  if (!fechaReserva || !horaReserva) {
    return { valido: false, mensaje: 'Por favor selecciona la fecha y la hora para el partido.' };
  }
  return { valido: true };
};

/**
 * Calculo el resumen del monto a pagar según la cancha seleccionada.
 */
export const obtenerResumenPago = (cancha, metodoPago) => {
  const monto = cancha?.precioHora || 0;
  const esEfectivo = metodoPago === 'efectivo';

  return {
    montoFormateado: `$${monto.toLocaleString('es-CO')}`,
    etiquetaCobro: esEfectivo ? 'Total a pagar en cancha:' : 'Total a debitar:'
  };
};