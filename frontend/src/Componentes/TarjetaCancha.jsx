
import TC from '../styles/EstilosTarjeta';
import { procesarDatosCancha } from '../Logica/LogicaTarjeta.js';

// Importo los iconos vectoriales de react-icons
import { FaMapMarkerAlt, FaCalendarPlus } from 'react-icons/fa';
import { GiSoccerField } from 'react-icons/gi';

export default function TarjetaCancha({ cancha, onReservar }) {
  // Proceso los datos con mi módulo de lógica para evitar errores por campos indefinidos
  const datos = procesarDatosCancha(cancha);

  return (
    <div style={TC.tarjeta}>
      {/* Imagen representativa de la cancha */}
      <img src={datos.imagenUrl} alt={datos.nombre} style={TC.imagenCancha} />

      <div style={TC.contenidoTarjeta}>
        <div style={TC.headerInfo}>
          {/* Badge con tipo de cancha y ciudad */}
          <span style={TC.badge}>
            <GiSoccerField style={{ fontSize: '13px' }} />
            <span>{datos.tipo} • {datos.ciudad}</span>
          </span>

          {/* Nombre principal */}
          <h3 style={TC.nombreCancha}>{datos.nombre}</h3>

          {/* Dirección o Ubicación */}
          <p style={TC.ubicacion}>
            <FaMapMarkerAlt style={{ color: '#10b981' }} />
            <span>{datos.ubicacion}</span>
          </p>
        </div>

        {/* Footer con el precio y botón de agendamiento */}
        <div style={TC.footerTarjeta}>
          <div style={TC.precioContainer}>
            <span style={TC.labelPrecio}>Tarifa</span>
            <span style={TC.precio}>{datos.precioFormateado}/hr</span>
          </div>

          <button style={TC.btnReservar} onClick={() => onReservar(cancha)}>
            <FaCalendarPlus />
            <span>Reservar Hora</span>
          </button>
        </div>
      </div>
    </div>
  );
}