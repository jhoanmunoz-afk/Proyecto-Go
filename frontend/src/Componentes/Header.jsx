
import H from '../styles/EstilosHeader';

// Iconos vectoriales profesionales
import { FaFutbol, FaCalendarAlt, FaPlusCircle, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { GiSoccerField } from 'react-icons/gi';

export default function Header({ 
  usuario, 
  esMovil, 
  onAbrirPromotor, 
  onVerMisReservas, 
  onVerMisCanchas, 
  onCerrarSesion
}) {
  const handleCancelarSesion =  ()=>{
    const confirmar =window.confirm(`¿Estas seguro que quieres Cerrar Sesion?`);

    if (confirmar){
      onCerrarSesion();
    }

  }

  
  
  return (
    <header style={H.header}>
      {/* Brand Logo con Icono Gradient */}
      <div style={H.logoContenedor}>
        <div style={H.logoIconoBox}>
          <FaFutbol />
        </div>
        <span style={H.logoTexto}>MarkSports</span>
      </div>
      
      {/* Menú de Acciones */}
      <div style={H.accionesContenedor}>
        {/* Etiqueta de Usuario */}
        <span style={{
          ...H.usuarioTag,
          fontSize: esMovil ? '12px' : '13.5px'
        }}>
          <FaUserCircle style={{ color: '#10b981', fontSize: '20px' }} />
          {usuario?.nombre || 'Usuario'}
        </span>

        {/* Mis Reservas */}
        <button 
          onClick={onVerMisReservas}
          style={{ ...H.btnBase, ...H.btnReservas }}
        >
          <FaCalendarAlt style={{ fontSize: '14px' }} />
          <span>Mis Reservas</span>
        </button>

        {/* Mis Canchas */}
        <button 
          onClick={onVerMisCanchas}
          style={{ ...H.btnBase, ...H.btnCanchas }}
        >
          <GiSoccerField style={{ fontSize: '16px' }} />
          <span>Mis Canchas</span>
        </button>

        {/* Publicar Cancha */}
        <button 
          onClick={onAbrirPromotor}
          style={{ ...H.btnBase, ...H.btnPromotor }}
        >
          <FaPlusCircle style={{ fontSize: '14px' }} />
          <span>{esMovil ? 'Publicar' : '¿Tienes cancha? Publica'}</span>
        </button>

        {/* Cerrar Sesión */}
        <button 
      
          onClick={handleCancelarSesion}
          style={{ ...H.btnBase, ...H.btnSalir }}
        >
          <FaSignOutAlt style={{ fontSize: '14px' }} />
          <span>Salir</span>
        </button>
      </div>
    </header>
  );
}