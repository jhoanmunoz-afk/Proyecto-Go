export const LoginBaseDatos = async (credenciales) => {
  try {
    const respuesta = await fetch('http://localhost:5000/api/usuarios/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credenciales),
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      return { exito: false, mensaje: datos.error || 'Credenciales incorrectas' };
    }

    return {
      exito: true,
      mensaje: datos.mensaje,
      usuario: datos.usuario 
    };
  } catch (error) {
    console.error('Error en LoginBaseDatos:', error); 
    return { exito: false, mensaje: 'Error de conexión con el servidor.' };
  }
};