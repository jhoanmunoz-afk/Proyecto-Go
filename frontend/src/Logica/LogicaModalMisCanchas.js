// Archivo de Lógica para el Modal de Mis Canchas / Promotor
// Me encargo de realizar las peticiones HTTP al backend de Go.

const API_BASE = 'http://localhost:5000/api';


//Consulto a mi API en Go las reservas y las canchas registradas por la cédula del promotor.

export const obtenerDatosPromotor = async (cedula) => {
  if (!cedula) return { reservas: [], canchas: [] };

  try {
    // 1. Petición para traer mis reservas recibidas
    const resReservas = await fetch(`${API_BASE}/reservas/promotor/${cedula}`);
    const reservas = resReservas.ok ? await resReservas.json() : [];

    // 2. Petición para traer mis canchas creadas
    const resCanchas = await fetch(`${API_BASE}/canchas?t=${Date.now()}`);
    let canchas = [];
    if (resCanchas.ok) {
      const dataCanchas = await resCanchas.json();
      canchas = (dataCanchas || []).filter(
        (c) => String(c.promotorCedula) === String(cedula)
      );
    }

    return { reservas: reservas || [], canchas: canchas || [] };
  } catch (error) {
    console.error("Error al consultar mi backend en Go:", error);
    return { reservas: [], canchas: [] };
  }
};


//Solicito a mi API en Go actualizar el estado de una reserva (completada / cancelada).

export const actualizarEstadoReservaAPI = async (idReserva, nuevoEstado) => {
  try {
    const res = await fetch(`${API_BASE}/reservas/${idReserva}/estado`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nuevoEstado })
    });

    if (res.ok) {
      return { exito: true };
    }
    const data = await res.json();
    return { exito: false, mensaje: data.error || 'No se pudo actualizar la reserva' };
  } catch (error) {
    console.error("Error de conexión con Go:", error);
    return { exito: false, mensaje: 'Error de conexión con el servidor.' };
  }
};

// Actualizar cancha por ID (PUT)
export const actualizarCanchaAPI = async (id, datosActualizados) => {
  try {
    const res = await fetch(`http://localhost:5000/api/canchas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datosActualizados)
    });
    if (!res.ok) throw new Error('No se pudo actualizar la cancha');
    return { exito: true };
  } catch (err) {
    return { exito: false, mensaje: err.message };
  }
};

// Eliminar cancha por ID (DELETE)
export const eliminarCanchaAPI = async (id) => {
  try {
    const res = await fetch(`http://localhost:5000/api/canchas/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('No se pudo eliminar la cancha');
    return { exito: true };
  } catch (err) {
    return { exito: false, mensaje: err.message };
  }
};