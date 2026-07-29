import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registrarUsuarioEnBaseDatos } from '../Logica/LogicaRegistro';
import s from '../styles/EstiloRegistro';

export default function RegistroVistas() {
  const navigate = useNavigate();
  
  const [nombre, setNombre] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState('CC');
  const [numeroDocumento, setNumeroDocumento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [mensaje, setMensaje] = useState('');
  const [esError, setEsError] = useState(false);
  const [cargando, setCargando] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('Validando credenciales con el sistema...');
    setEsError(false);

    const datosFormulario = { 
      nombre, 
      tipoDocumento, 
      numeroDocumento, 
      telefono, 
      email, 
      password 
    };

    const resultado = await registrarUsuarioEnBaseDatos(datosFormulario);

    setMensaje(resultado.mensaje);
    setEsError(!resultado.exito);
    setCargando(false);

    if (resultado.exito) {
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  return (
    <div style={s.contenedor}>
      <div style={s.tarjeta}>
        <div style={s.encabezado}>
          <h1 style={s.titulo}>MarkSports</h1>
          <p style={s.subtitulo}>Sistema de Alquiler de Canchas Sintéticas</p>
        </div>

        <form onSubmit={manejarEnvio} style={s.formulario}>
          <h2 style={s.subtituloForm}>Crear Cuenta de Jugador</h2>
          
          <div style={s.campo}>
            <label style={s.label}>Nombre Completo</label>
            <input 
              style={s.input} 
              type="text" 
              placeholder="Ej. Lionel Messi" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
              required 
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ ...s.campo, flex: 1 }}>
              <label style={s.label}>Tipo Doc.</label>
              <select 
                value={tipoDocumento} 
                onChange={(e) => setTipoDocumento(e.target.value)} 
                style={s.input} 
                required 
              >
                <option value="CC">Cédula de Ciudadanía (CC)</option>
                <option value="CE">Cédula de Extranjería (CE)</option>
                <option value="TI">Tarjeta de Identidad (TI)</option>
              </select>
            </div>

            <div style={{ ...s.campo, flex: 2 }}>
              <label style={s.label}>Número de Documento</label>
              <input 
                style={s.input} 
                type="text" 
                placeholder="Ej. 10203040" 
                value={numeroDocumento} 
                onChange={(e) => setNumeroDocumento(e.target.value)} 
                required 
              />
            </div>
          </div>

          <div style={s.campo}>
            <label style={s.label}>Número de Teléfono</label>
            <input 
              style={s.input} 
              type="tel" 
              placeholder="Ej. 3101234567" 
              value={telefono} 
              onChange={(e) => setTelefono(e.target.value)} 
              required 
            />
          </div>

          <div style={s.campo}>
            <label style={s.label}>Correo Electrónico</label>
            <input 
              style={s.input} 
              type="email" 
              placeholder="Ej. usuario@correo.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div style={s.campo}>
            <label style={s.label}>Contraseña del Sistema</label>
            <input 
              style={s.input} 
              type="password" 
              placeholder="Escribe una contraseña segura" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              ...s.boton, 
              background: cargando ? '#4a5568' : '#00ff66', 
              cursor: cargando ? 'not-allowed' : 'pointer' 
            }} 
            disabled={cargando}
          >
            {cargando ? 'Procesando...' : 'Saltar a la Cancha'}
          </button>
        </form>

        <div style={s.enlaceContenedor}>
          <Link to="/login" style={s.enlace}>
            ¿Ya Tienes Cuenta? Inicia aquí
          </Link>
        </div>

        {mensaje && (
          <div style={{
            ...s.alerta,
            backgroundColor: esError ? '#5c1d1d' : '#1b4332',
            color: esError ? '#fecdd3' : '#d1fae5',
            border: `1px solid ${esError ? '#e11d48' : '#10b981'}`
          }}>
            {mensaje}
          </div>
        )}
      </div>
    </div>
  );
}