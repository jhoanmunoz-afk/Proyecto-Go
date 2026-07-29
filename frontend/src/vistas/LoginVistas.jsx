import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LoginBaseDatos } from '../Logica/LogicaLogin.js';
import { guardarSesion } from '../services/session.js';
import l from '../styles/EstiloLogin.jsx';

export default function LoginVistas() {
    const navigate = useNavigate();

    const [usuario, setUsuario] = useState('');    
    const [contrasena, setContrasena] = useState('');

    // Estado para controlar los 3 intentos
    const [intentosRestantes, setIntentosRestantes] = useState(3);
    const [mensaje, setMensaje] = useState('');
    const [esError, setEsError] = useState(false);

    const manejarLogin = async (e) => {
        e.preventDefault();
        
        // Si ya no quedan intentos, no dejamos procesar nada
        if (intentosRestantes === 0) return;

        setMensaje('Verificando credenciales...');
        setEsError(false);

        // Llamamos a MongoDB vía Go
        const resultado = await LoginBaseDatos({ usuario, contrasena });

        if (!resultado.exito) {
            const nuevosIntentos = intentosRestantes - 1;
            setIntentosRestantes(nuevosIntentos);
            setEsError(true);

            if (nuevosIntentos === 0) {
                setMensaje('Has superado el límite de 3 intentos fallidos. Acceso bloqueado por seguridad.');
            } else {
                setMensaje(`${resultado.mensaje || 'Credenciales incorrectas'}. Te quedan ${nuevosIntentos} intento(s).`);
            }
            return;
        }

        // Si la autenticación es exitosa:
        setMensaje(resultado.mensaje);
        setEsError(false);

        if (resultado.usuario) {
            guardarSesion(resultado.usuario);
        }

        setTimeout(() => {
            navigate('/inicio');
        }, 1000);
    };

    return (
        <div style={l.contenedor}>
            <div style={l.tarjeta}>
                <div style={l.encabezado}>
                    <h1 style={l.titulo}>MarkSports</h1>
                    <p style={l.subtitulo}>Acceso al sistema de Canchas</p>
                </div>
                <form onSubmit={manejarLogin} style={l.formulario}>

                    <h2 style={l.subtituloForm}>Ingresar a Camerinos</h2>
                    
                    <div style={l.campo}>
                        <label style={l.label}>Correo O Usuario</label>
                        <input 
                            style={l.input} 
                            type="text" 
                            placeholder="Ej. usuario@correo.com o LeoMessi10" 
                            value={usuario} 
                            onChange={(e) => setUsuario(e.target.value)} 
                            required 
                            disabled={intentosRestantes === 0}
                        />
                    </div>
                    
                    <div style={l.campo}>
                        <label style={l.label}>Contraseña</label>
                        <input 
                            style={l.input} 
                            type="password" 
                            placeholder="Ingresa tu clave" 
                            value={contrasena} 
                            onChange={(e) => setContrasena(e.target.value)} 
                            required 
                            disabled={intentosRestantes === 0}
                        />
                    </div>

                    {/* Contador de intentos visible para el usuario */}
                    <div style={{ fontSize: '12px', color: '#cbd5e1', marginBottom: '15px', textAlign: 'center' }}>
                        Intentos restantes: {' '}
                        <strong style={{ color: intentosRestantes <= 1 ? '#ff4444' : '#00ff66' }}>
                            {intentosRestantes}
                        </strong>
                    </div>

                    <button 
                        type="submit" 
                        style={{
                            ...l.boton,
                            background: intentosRestantes === 0 ? '#4a5568' : '#00ff66',
                            cursor: intentosRestantes === 0 ? 'not-allowed' : 'pointer'
                        }}
                        disabled={intentosRestantes === 0}
                    >
                        {intentosRestantes === 0 ? 'Acceso Bloqueado' : 'Ingresar a la Cancha'}
                    </button>                   
                </form>

                <div style={l.enlaceContenedor}>
                    <Link to="/registro" style={l.enlace}>
                        ¿No tienes cuenta? Regístrate aquí
                    </Link>
                </div>
                
                {mensaje && (
                    <div style={{
                        ...l.alerta,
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