import { useState } from 'react';

export function useLogicaConfirmarClave(cedulaUsuario, onClaveCorrecta) {
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const respuesta = await fetch('http://localhost:5000/api/usuarios/confirmar-clave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cedula: cedulaUsuario,
          contrasena: contrasena
        })
      });
      const data = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(data.error || 'Contraseña incorrecta');
      }

      setContrasena('');
      onClaveCorrecta();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return {
    contrasena,
    setContrasena,
    error,
    cargando,
    handleSubmit
  };
}