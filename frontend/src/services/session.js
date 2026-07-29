// Guardar la sesión al hacer login exitoso
export const guardarSesion = (usuario) => {
  localStorage.setItem('usuarioMarkSports', JSON.stringify(usuario));
};

// Obtener el usuario autenticado actual
export const obtenerUsuarioSesion = () => {
  const usuarioGuardado = localStorage.getItem('usuarioMarkSports');
  if (usuarioGuardado) {
    return JSON.parse(usuarioGuardado);
  }
  // Si no hay sesión, devolvemos un usuario invitado por defecto
  return {
    nombre: "Invitado",
    cedula: "Sin cédula",
    telefono: "Sin teléfono",
    rol: "jugador"
  };
};

// Cerrar sesión
export const cerrarSesion = () => {
  localStorage.removeItem('usuarioMarkSports');
};