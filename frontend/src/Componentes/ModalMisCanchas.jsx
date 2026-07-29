import { useState, useEffect, useCallback } from 'react';
import MC from '../styles/EstilosMisCanchas';
import ModalConfirmarClave from './ModalConfirmarClave';
import { 
  obtenerDatosPromotor, 
  actualizarEstadoReservaAPI,
  actualizarCanchaAPI,
  eliminarCanchaAPI
} from '../Logica/LogicaModalMisCanchas.js';

// Importo iconos vectoriales
import { 
  FaTimes, FaCalendarCheck, FaUser, FaPhone, 
  FaCalendarAlt, FaClock, FaDollarSign, FaCreditCard, 
  FaCheckCircle, FaTimesCircle, FaMapMarkerAlt,
  FaEdit, FaTrashAlt, FaSave, FaLock, FaChartLine, FaUnlock
} from 'react-icons/fa';
import { GiSoccerField } from 'react-icons/gi';

export default function ModalMisCanchas({ usuario, onCerrar, onCanchaModificada }) {
  const [canchas, setCanchas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pestaña, setPestaña] = useState('canchas');

  // Estado para la reautenticación privada
  const [mostrarModalClave, setMostrarModalClave] = useState(false);
  const [accesoEstadisticas, setAccesoEstadisticas] = useState(false);

  // Estado para la cancha en edición
  const [canchaEditando, setCanchaEditando] = useState(null);

  // Cargar datos promotor
  const cargarInformacion = useCallback(async () => {
    if (!usuario) {
      setCargando(false);
      return;
    }
    
    setCargando(true);
    try {
      const cedula = usuario?.cedula || usuario?.numeroCedula || '';
      const { reservas, canchas } = await obtenerDatosPromotor(cedula);
      setReservas(reservas || []);
      setCanchas(canchas || []);
    } catch (error) {
      console.error("Error al cargar la información del promotor:", error);
    } finally {
      setCargando(false);
    }
  }, [usuario]);

  useEffect(() => {
    cargarInformacion();
  }, [cargarInformacion]);

  // Manejo de clic en pestaña de estadísticas protegida
  const handleClicPestanaEstadisticas = () => {
    if (accesoEstadisticas) {
      setPestaña('estadisticas');
    } else {
      setMostrarModalClave(true);
    }
  };

  // Manejo de reservas
  const handleCambiarEstado = async (reservaObj, nuevoEstado) => {
    const idReserva = typeof reservaObj === 'string' ? reservaObj : (reservaObj?.id || reservaObj?._id);

    if (!idReserva) {
      alert("No pude identificar el código de la reserva.");
      return;
    }

    const resultado = await actualizarEstadoReservaAPI(idReserva, nuevoEstado);
    if (resultado.exito) {
      alert(`Marqué la reserva como: ${nuevoEstado.toUpperCase()}`);
      cargarInformacion();
    } else {
      alert(` ${resultado.mensaje}`);
    }
  };

  // Eliminar cancha
  const handleEliminarCancha = async (cancha) => {
    const idCancha = cancha.id || cancha._id;
    const nombre = cancha.nombre || cancha.nombreComplejo || 'esta cancha';

    if (!window.confirm(`¿Estás seguro de que deseas eliminar la cancha "${nombre}"?\nEsta acción no se puede deshacer.`)) {
      return;
    }

    const resultado = await eliminarCanchaAPI(idCancha);
    if (resultado.exito) {
      alert(`Cancha "${nombre}" eliminada correctamente.`);
      await cargarInformacion();
      if (typeof onCanchaModificada === 'function') onCanchaModificada();
    } else {
      alert(` Error al eliminar: ${resultado.mensaje}`);
    }
  };

  // Abrir edición
  const handleAbrirEdicion = (cancha) => {
    setCanchaEditando({
      id: cancha.id || cancha._id,
      nombre: cancha.nombre || cancha.nombreComplejo || '',
      ciudad: cancha.ciudad || cancha.ciudadComplejo || 'Bogotá',
      ubicacion: cancha.ubicacion || cancha.direccionComplejo || cancha.direccion || '',
      tipo: cancha.tipo || cancha.tipoCancha || 'Fútbol 5',
      precioHora: cancha.precioHora || 0,
      imagen: cancha.imagen || ''
    });
  };

  // Guardar edición
  const handleGuardarEdicion = async (e) => {
    e.preventDefault();
    if (!canchaEditando) return;

    const resultado = await actualizarCanchaAPI(canchaEditando.id, canchaEditando);
    if (resultado.exito) {
      alert('Cancha actualizada con éxito.');
      setCanchaEditando(null);
      await cargarInformacion();
      if (typeof onCanchaModificada === 'function') onCanchaModificada();
    } else {
      alert(` Error al actualizar: ${resultado.mensaje}`);
    }
  };

  // Métricas calculadas para el panel de estadísticas
  const ingresosTotales = reservas
    .filter(r => r.estado === 'completada' || r.estado === 'confirmada')
    .reduce((acc, r) => acc + (Number(r.montoTotal) || 0), 0);

  const reservasCompletadas = reservas.filter(r => r.estado === 'completada').length;
  const reservasCanceladas = reservas.filter(r => r.estado === 'cancelada').length;

  return (
    <div style={MC.overlay}>
      <div style={MC.modal}>
        {/* Encabezado */}
        <div style={MC.header}>
          <h2 style={MC.tituloHeader}>
            <GiSoccerField style={{ color: '#0284c7', fontSize: '24px' }} />
            <span>Panel del Promotor</span>
          </h2>
          <button style={MC.btnCerrar} onClick={onCerrar}>
            <FaTimes />
          </button>
        </div>

        {/* Pestañas */}
        <div style={MC.pestanasContainer}>
          <button 
            style={pestaña === 'canchas' ? MC.btnPestanaActiva : MC.btnPestana}
            onClick={() => setPestaña('canchas')}
          >
            <GiSoccerField />
            <span>Mis Canchas ({canchas.length})</span>
          </button>
          
          <button 
            style={pestaña === 'reservas' ? MC.btnPestanaActiva : MC.btnPestana}
            onClick={() => setPestaña('reservas')}
          >
            <FaCalendarCheck />
            <span>Reservas Recibidas ({reservas.length})</span>
          </button>

          {/* Pestaña Protegida con Contraseña */}
          <button 
            style={pestaña === 'estadisticas' ? MC.btnPestanaActiva : MC.btnPestana}
            onClick={handleClicPestanaEstadisticas}
          >
            {accesoEstadisticas ? <FaUnlock style={{ color: '#10b981' }} /> : <FaLock style={{ color: '#f59e0b' }} />}
            <span>Estadísticas Privadas</span>
          </button>
        </div>

        {/* Contenido */}
        {cargando ? (
          <p style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
            Cargando mi información...
          </p>
        ) : pestaña === 'canchas' ? (
          canchas.length === 0 ? (
            <div style={MC.vacio}>
              <GiSoccerField style={{ fontSize: '40px', color: '#475569' }} />
              <p>Aún no he publicado ninguna cancha con mi cuenta.</p>
            </div>
          ) : (
            <div style={MC.lista}>
              {canchas.map((c, i) => {
                const precio = Number(c.precioHora) || 0;
                const nombre = c.nombre || c.nombreComplejo || 'Cancha Deportivo';
                const ciudad = c.ciudad || c.ciudadComplejo || 'Bogotá';
                const ubicacion = c.ubicacion || c.direccionComplejo || c.direccion || 'Sin dirección';

                return (
                  <div key={c.id || c._id || i} style={MC.tarjetaCancha}>
                    <div style={MC.canchaInfoMain}>
                      <img 
                        src={c.imagen || 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=500&auto=format&fit=crop'} 
                        alt={nombre} 
                        style={MC.imgThumb} 
                      />
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 4px 0', color: '#38bdf8', fontSize: '16px' }}>{nombre}</h3>
                        <p style={{ margin: '3px 0', fontSize: '13px', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FaMapMarkerAlt style={{ color: '#94a3b8' }} />
                          {ubicacion} • {ciudad}
                        </p>
                        <p style={{ margin: '3px 0', fontSize: '13px', color: '#34d399', fontWeight: 'bold' }}>
                          ${precio.toLocaleString('es-CO')} / hora
                        </p>
                      </div>
                    </div>

                    <div style={MC.accionesCanchaContainer}>
                      <button style={MC.btnEditarCancha} onClick={() => handleAbrirEdicion(c)}>
                        <FaEdit /> Editar
                      </button>
                      <button style={MC.btnEliminarCancha} onClick={() => handleEliminarCancha(c)}>
                        <FaTrashAlt /> Eliminar
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : pestaña === 'reservas' ? (
          reservas.length === 0 ? (
            <div style={MC.vacio}>
              <FaCalendarAlt style={{ fontSize: '40px', color: '#475569' }} />
              <p>No tengo reservas registradas para mis canchas por el momento.</p>
            </div>
          ) : (
            <div style={MC.lista}>
              {reservas.map((r, i) => {
                const estadoActual = r.estado || 'confirmada';

                return (
                  <div key={r.id || r._id || i} style={MC.tarjetaReserva}>
                    <div style={MC.tarjetaHeader}>
                      <h4 style={{ margin: 0, color: '#38bdf8', fontSize: '15px' }}>{r.nombreCancha || 'Cancha'}</h4>
                      <span style={{
                        ...MC.badgeState,
                        backgroundColor: estadoActual === 'completada' ? '#047857' : estadoActual === 'cancelada' ? '#b91c1c' : '#0284c7'
                      }}>
                        {estadoActual}
                      </span>
                    </div>

                    <div style={MC.detallesGrid}>
                      <div style={MC.itemDetalle}>
                        <FaUser style={{ color: '#94a3b8' }} />
                        <span><strong>Cliente:</strong> {r.nombreUsuario || 'Jugador'}</span>
                      </div>
                      <div style={MC.itemDetalle}>
                        <FaPhone style={{ color: '#94a3b8' }} />
                        <span><strong>Tel:</strong> {r.telefonoUsuario || 'No registra'}</span>
                      </div>
                      <div style={MC.itemDetalle}>
                        <FaCalendarAlt style={{ color: '#94a3b8' }} />
                        <span><strong>Fecha:</strong> {r.fechaReserva}</span>
                      </div>
                      <div style={MC.itemDetalle}>
                        <FaClock style={{ color: '#94a3b8' }} />
                        <span><strong>Hora:</strong> {r.horaReserva}</span>
                      </div>
                      <div style={MC.itemDetalle}>
                        <FaDollarSign style={{ color: '#34d399' }} />
                        <span><strong>Cobro:</strong> ${r.montoTotal ? r.montoTotal.toLocaleString('es-CO') : '0'}</span>
                      </div>
                      <div style={MC.itemDetalle}>
                        <FaCreditCard style={{ color: '#94a3b8' }} />
                        <span><strong>Pago:</strong> {r.metodoPago}</span>
                      </div>
                    </div>

                    {estadoActual === 'confirmada' && (
                      <div style={MC.accionesContainer}>
                        <button 
                          style={MC.btnCompletar}
                          onClick={() => handleCambiarEstado(r, 'completada')}
                        >
                          <FaCheckCircle />
                          <span>Confirmar Asistencia</span>
                        </button>
                        <button 
                          style={MC.btnCancelar}
                          onClick={() => handleCambiarEstado(r, 'cancelada')}
                        >
                          <FaTimesCircle />
                          <span>Cancelar Reserva</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )
        ) : (
          /* PESTAÑA DE ESTADÍSTICAS PRIVADAS (DESBLOQUEADA) */
          <div style={{ padding: '20px', color: '#f8fafc' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <FaChartLine style={{ color: '#34d399', fontSize: '24px' }} />
              <h3 style={{ margin: 0, fontSize: '18px', color: '#38bdf8' }}>Resumen Financiero y Métricas</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* Tarjeta 1: Ingresos */}
              <div style={{ backgroundColor: '#1e293b', padding: '16px', borderRadius: '10px', borderLeft: '4px solid #34d399' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '13px' }}>
                  <span>Ingresos Estimados</span>
                  <FaDollarSign style={{ color: '#34d399' }} />
                </div>
                <p style={{ margin: '8px 0 0', fontSize: '22px', fontWeight: 'bold', color: '#f8fafc' }}>
                  ${ingresosTotales.toLocaleString('es-CO')}
                </p>
              </div>

              {/* Tarjeta 2: Reservas Completadas */}
              <div style={{ backgroundColor: '#1e293b', padding: '16px', borderRadius: '10px', borderLeft: '4px solid #38bdf8' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '13px' }}>
                  <span>Reservas Exitosas</span>
                  <FaCheckCircle style={{ color: '#38bdf8' }} />
                </div>
                <p style={{ margin: '8px 0 0', fontSize: '22px', fontWeight: 'bold', color: '#f8fafc' }}>
                  {reservasCompletadas}
                </p>
              </div>

              {/* Tarjeta 3: Cancelaciones */}
              <div style={{ backgroundColor: '#1e293b', padding: '16px', borderRadius: '10px', borderLeft: '4px solid #f43f5e' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '13px' }}>
                  <span>Cancelaciones</span>
                  <FaTimesCircle style={{ color: '#f43f5e' }} />
                </div>
                <p style={{ margin: '8px 0 0', fontSize: '22px', fontWeight: 'bold', color: '#f8fafc' }}>
                  {reservasCanceladas}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SUBMODAL PARA EDITAR CANCHA */}
        {canchaEditando && (
          <div style={MC.submodalOverlay}>
            <div style={MC.submodalContainer}>
              <div style={MC.submodalHeader}>
                <h3 style={MC.submodalTitulo}>Editar Cancha</h3>
                <button onClick={() => setCanchaEditando(null)} style={MC.btnCerrar}>
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleGuardarEdicion} style={MC.formularioEditar}>
                <label style={MC.labelEditar}>
                  <span>Nombre del Complejo:</span>
                  <input 
                    type="text" 
                    value={canchaEditando.nombre} 
                    onChange={(e) => setCanchaEditando({ ...canchaEditando, nombre: e.target.value })}
                    required
                    style={MC.inputEditar}
                  />
                </label>

                <label style={MC.labelEditar}>
                  <span>Ciudad:</span>
                  <select 
                    value={canchaEditando.ciudad} 
                    onChange={(e) => setCanchaEditando({ ...canchaEditando, ciudad: e.target.value })}
                    style={MC.inputEditar}
                  >
                    <option value="Bogotá">Bogotá</option>
                    <option value="Medellín">Medellín</option>
                    <option value="Cali">Cali</option>
                    <option value="Barranquilla">Barranquilla</option>
                  </select>
                </label>

                <label style={MC.labelEditar}>
                  <span>Dirección / Ubicación:</span>
                  <input 
                    type="text" 
                    value={canchaEditando.ubicacion} 
                    onChange={(e) => setCanchaEditando({ ...canchaEditando, ubicacion: e.target.value })}
                    required
                    style={MC.inputEditar}
                  />
                </label>

                <label style={MC.labelEditar}>
                  <span>Precio por Hora ($):</span>
                  <input 
                    type="number" 
                    value={canchaEditando.precioHora} 
                    onChange={(e) => setCanchaEditando({ ...canchaEditando, precioHora: Number(e.target.value) })}
                    required
                    style={MC.inputEditar}
                  />
                </label>

                <label style={MC.labelEditar}>
                  <span>URL de Imagen:</span>
                  <input 
                    type="url" 
                    value={canchaEditando.imagen} 
                    onChange={(e) => setCanchaEditando({ ...canchaEditando, imagen: e.target.value })}
                    style={MC.inputEditar}
                  />
                </label>

                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                  <button type="submit" style={MC.btnGuardarCambios}>
                    <FaSave /> Guardar Cambios
                  </button>
                  <button type="button" onClick={() => setCanchaEditando(null)} style={MC.btnCancelarEdicion}>
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL REAUTENTICACIÓN */}
        <ModalConfirmarClave
          visible={mostrarModalClave}
          cedulaUsuario={usuario?.cedula || usuario?.numeroCedula}
          onCerrar={() => setMostrarModalClave(false)}
          onClaveCorrecta={() => {
            setMostrarModalClave(false);
            setAccesoEstadisticas(true);
            setPestaña('estadisticas');
          }}
        />
      </div>
    </div>
  );
}