
import MR from '../styles/EstilosReserva';
import { validarDatosPaso1, obtenerResumenPago } from '../Logica/LogicaModalReserva.js';

// Importo los iconos vectoriales de react-icons para enriquecer la interfaz
import { 
  FaTimes, 
  FaCalendarAlt, 
  FaLock, 
  FaArrowLeft, 
  FaCreditCard, 
  FaMobileAlt, 
  FaMoneyBillWave,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';

export default function ModalReserva({
  cancha,
  usuario,
  pasoModal,
  setPasoModal,
  metodoPago,
  setMetodoPago,
  opcionesPago,
  fechaReserva,
  setFechaReserva,
  horaReserva,
  setHoraReserva,
  onCerrar,
  onSubmit
}) {
  // Manejo el flujo del formulario verificando antes de avanzar de paso
  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (pasoModal === 1 && metodoPago !== 'efectivo') {
      const validacion = validarDatosPaso1(fechaReserva, horaReserva);
      if (!validacion.valido) {
        alert(`⚠️ ${validacion.mensaje}`);
        return;
      }
      setPasoModal(2); // Avanzo al paso de pago digital
    } else {
      onSubmit(e); // Ejecuto el registro final de la reserva
    }
  };

  // Obtengo los textos y valores del resumen usando mi módulo de lógica
  const resumen = obtenerResumenPago(cancha, metodoPago);

  return (
    <div style={MR.overlayModal}>
      <div style={MR.modal}>
        {/* Botón superior de cierre */}
        <button style={MR.botonCerrar} onClick={onCerrar}>
          <FaTimes />
        </button>

        {/* Encabezado dinámico según el paso del proceso */}
        <h2 style={MR.tituloModal}>
          {pasoModal === 1 ? (
            <>
              <FaCalendarAlt style={{ color: '#10b981', fontSize: '20px' }} />
              <span>Reservar Cancha</span>
            </>
          ) : (
            <>
              <FaLock style={{ color: '#38bdf8', fontSize: '18px' }} />
              <span>Pasarela de Pago Seguro</span>
            </>
          )}
        </h2>
        <p style={MR.subtituloModal}>{cancha.nombre} - {cancha.ubicacion}</p>

        <form onSubmit={handleFormSubmit}>
          {/* PASO 1: DATOS DE LA RESERVA Y MÉTODO DE PAGO */}
          {pasoModal === 1 && (
            <>
              {/* Información del usuario (Lectura) */}
              <div style={MR.grupoFormulario}>
                <label style={MR.labelFormulario}>Responsable de la Reserva</label>
                <input
                  type="text"
                  style={{ ...MR.inputFormulario, ...MR.inputDeshabilitado }}
                  value={`${usuario.nombre} (C.C. ${usuario.cedula})`}
                  disabled
                />
              </div>

              <div style={MR.grupoFormulario}>
                <label style={MR.labelFormulario}>Teléfono de Contacto</label>
                <input
                  type="text"
                  style={{ ...MR.inputFormulario, ...MR.inputDeshabilitado }}
                  value={usuario.telefono}
                  disabled
                />
              </div>

              {/* Selección de Fecha y Hora */}
              <div style={MR.grupoFormulario}>
                <label style={MR.labelFormulario}>Fecha del Partido *</label>
                <input
                  type="date"
                  style={MR.inputFormulario}
                  required
                  value={fechaReserva}
                  onChange={(e) => setFechaReserva(e.target.value)}
                />
              </div>

              <div style={MR.grupoFormulario}>
                <label style={MR.labelFormulario}>Hora de Inicio *</label>
                <input
                  type="time"
                  style={MR.inputFormulario}
                  required
                  value={horaReserva}
                  onChange={(e) => setHoraReserva(e.target.value)}
                />
              </div>

              {/* Selección de Método de Pago */}
              <div style={MR.subtituloOpcion}>Método de Pago Preferido</div>
              <div style={MR.contenedorPagos}>
                {opcionesPago.map((metodo) => (
                  <div
                    key={metodo.id}
                    style={{
                      ...MR.tarjetaPago,
                      ...(metodoPago === metodo.id ? MR.tarjetaPagoSeleccionada : {})
                    }}
                    onClick={() => setMetodoPago(metodo.id)}
                  >
                    <span style={MR.iconoPago}>
                      {metodo.id === 'efectivo' && <FaMoneyBillWave />}
                      {metodo.id === 'pse' && <FaCreditCard />}
                      {metodo.id === 'nequi' && <FaMobileAlt />}
                    </span>
                    <span style={MR.nombrePago}>{metodo.nombre}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* PASO 2: FORMULARIO DE PAGO DIGITAL */}
          {pasoModal === 2 && (
            <>
              <button type="button" style={MR.btnVolver} onClick={() => setPasoModal(1)}>
                <FaArrowLeft />
                <span>Volver a los datos de la reserva</span>
              </button>

              <div style={MR.indicadorMetodo}>
                {metodoPago === 'pse' ? 'Pago con Tarjeta de Crédito / Débito' : 'Transacción Nequi / Daviplata'}
              </div>

              {/* Tarjeta de Crédito / Débito */}
              {metodoPago === 'pse' && (
                <>
                  <div style={MR.grupoFormulario}>
                    <label style={MR.labelFormulario}>Nombre en la Tarjeta *</label>
                    <input type="text" placeholder="Ej. JUAN PEREZ" style={MR.inputFormulario} required />
                  </div>
                  <div style={MR.grupoFormulario}>
                    <label style={MR.labelFormulario}>Número de Tarjeta *</label>
                    <input type="text" placeholder="4500 0000 0000 0000" maxLength="19" style={MR.inputFormulario} required />
                  </div>
                </>
              )}

              {/* Transferencia Nequi / Daviplata */}
              {metodoPago === 'nequi' && (
                <div style={MR.grupoFormulario}>
                  <label style={MR.labelFormulario}>Número de celular Nequi/Daviplata *</label>
                  <input type="tel" placeholder="300 000 0000" style={MR.inputFormulario} required />
                </div>
              )}
            </>
          )}

          {/* Resumen Final de Cobro */}
          <div style={MR.resumenPago}>
            <span style={MR.textoResumen}>{resumen.etiquetaCobro}</span>
            <span style={MR.totalResumen}>{resumen.montoFormateado}</span>
          </div>

          {/* Botón de Enviar o Avanzar */}
          <button type="submit" style={MR.btnConfirmarReserva}>
            {pasoModal === 1 ? (
              metodoPago === 'efectivo' ? (
                <>
                  <FaCheckCircle />
                  <span>Confirmar Reserva</span>
                </>
              ) : (
                <>
                  <span>Continuar al Pago</span>
                  <FaArrowRight />
                </>
              )
            ) : (
              <>
                <FaLock />
                <span>Pagar {resumen.montoFormateado}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}