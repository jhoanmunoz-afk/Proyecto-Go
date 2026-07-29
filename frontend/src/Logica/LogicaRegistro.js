/**
 * Envía los datos de registro al servidor Backend conectado a MongoDB
 */
export const registrarUsuarioEnBaseDatos = async (datos) => {
  try {
    const URL_API = 'http://localhost:5000/api/usuarios/registro';

    const respuesta = await fetch(URL_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      return {
        exito: false,
        mensaje: resultado.error || resultado.mensaje || 'Hubo un error al procesar el registro en el servidor.'
      };
    }

    return {
      exito: true,
      mensaje: '¡Guardado en la base de datos! Saltando a la cancha...',
    };

  } catch (error) {
    console.error('Error de conexión:', error);
    return {
      exito: false,
      mensaje: 'No se pudo conectar con el servidor de MarkSports. Revisa tu conexión.',
    };
  }
};