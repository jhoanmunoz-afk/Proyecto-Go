import { useState, useEffect } from 'react';
import MR from '../styles/EstilosMisReservas';
import { obtenerReservasUsuario } from '../Logica/LogicaModalMisReservas.js';

// Importo los iconos vectoriales de react-icons
import { 
  FaTimes, 
  FaCalendarAlt, 
  FaClock, 
  FaDollarSign, 
  FaCreditCard, 
  FaRegFrown
} from 'react-icons/fa';

export default function ModalMisReservas({ usuario, onCerrar }) {
  // Manejo el estado de la lista de reservas y el estado de carga visual
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Ejecuto mi función de lógica para traer las reservas de mi usuario al montar el componente
  useEffect(() => {
    const cargarMisReservas = async () => {
      const cedula = usuario?.cedula || usuario?.numeroCedula || '';
      const datosReservas = await obtenerReservasUsuario(cedula);
      setReservas(datosReservas);
      setCargando(false);
    };

    if (usuario) {
      cargarMisReservas();
    } else {
      setCargando(false);
    }
  }, [usuario]);

  return (
    <div style={MR.overlay}>
      <div style={MR.modal}>
        {/* Encabezado del modal */}
        <div style={MR.header}>
          <h2 style={MR.tituloHeader}>
            <FaCalendarAlt style={{ color: '#10b981', fontSize: '22px' }} />
            <span>Mis Reservas Confirmadas</span>
          </h2>
          <button style={MR.btnCerrar} onClick={onCerrar}>
            <FaTimes />
          </button>
        </div>

        {/* Muestro el indicador de carga, la lista vacía o el listado de reservas */}
        {cargando ? (
          <p style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
            ⏳ Carga de mis reservas en proceso...
          </p>
        ) : reservas.length === 0 ? (
          <div style={MR.vacio}>
            <FaRegFrown style={{ fontSize: '42px', color: '#475569' }} />
            <p style={{ fontSize: '16px', margin: 0, fontWeight: '600' }}>
              Aún no he agendado ninguna reserva.
            </p>
            <p style={{ fontSize: '13.5px', margin: 0, color: '#64748b' }}>
              ¡Exploro las canchas del catálogo y reservo mi primera hora de juego!
            </p>
          </div>
        ) : (
          <div style={MR.lista}>
            {reservas.map((r, i) => {
              const estado = r.estado || 'confirmada';

              return (
                <div key={r.id || r._id || i} style={MR.tarjeta}>
                  {/* Encabezado de la tarjeta de reserva */}
                  <div style={MR.tarjetaHeader}>
                    <h3 style={{ margin: 0, color: '#38bdf8', fontSize: '16px' }}>
                      {r.nombreCancha || 'Cancha Deportiva'}
                    </h3>
                    <span style={{
                      ...MR.badgeState,
                      backgroundColor: estado === 'completada' ? '#047857' : estado === 'cancelada' ? '#b91c1c' : '#0284c7'
                    }}>
                      {estado}
                    </span>
                  </div>

                  {/* Grilla de información detallada de la reserva */}
                  <div style={MR.detallesGrid}>
                    <div style={MR.itemDetalle}>
                      <FaCalendarAlt style={{ color: '#94a3b8' }} />
                      <span><strong>Fecha:</strong> {r.fechaReserva}</span>
                    </div>
                    <div style={MR.itemDetalle}>
                      <FaClock style={{ color: '#94a3b8' }} />
                      <span><strong>Hora:</strong> {r.horaReserva}</span>
                    </div>
                    <div style={MR.itemDetalle}>
                      <FaDollarSign style={{ color: '#34d399' }} />
                      <span><strong>Total:</strong> ${r.montoTotal ? r.montoTotal.toLocaleString('es-CO') : '0'}</span>
                    </div>
                    <div style={MR.itemDetalle}>
                      <FaCreditCard style={{ color: '#94a3b8' }} />
                      <span><strong>Pago:</strong> {r.metodoPago}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}