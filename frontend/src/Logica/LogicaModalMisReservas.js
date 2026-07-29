// Archivo de Lógica para el Modal de Mis Reservas (Jugador)
// Me encargo de solicitar la lista de reservas asociadas a mi cédula al backend de Go.

const API_BASE = 'http://localhost:5000/api';

/**
 * Consulto a mi backend en Go las reservas registradas bajo la cédula del usuario actual.
 */
export const obtenerReservasUsuario = async (cedula) => {
  if (!cedula) return [];

  try {
    const res = await fetch(`${API_BASE}/reservas/usuario/${cedula}`);
    if (res.ok) {
      const data = await res.json();
      return data || [];
    }
    return [];
  } catch (error) {
    console.error("Error al consultar mis reservas en el backend de Go:", error);
    return [];
  }
};