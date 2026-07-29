const EstilosReserva= {
  overlayModal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '16px'
  },
  modal: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    borderRadius: '20px',
    width: '100%',
    maxWidth: '540px',
    maxHeight: '90vh',
    overflowY: 'auto',
    padding: '28px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
    position: 'relative'
  },
  botonCerrar: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#94a3b8',
    width: '32px',
    height: '32px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease'
  },
  tituloModal: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    margin: '0 0 4px 0',
    fontSize: '20px',
    fontWeight: '700',
    color: '#f8fafc'
  },
  subtituloModal: {
    margin: '0 0 20px 0',
    fontSize: '14px',
    color: '#38bdf8',
    fontWeight: '500'
  },
  grupoFormulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '14px'
  },
  labelFormulario: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#cbd5e1'
  },
  inputFormulario: {
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    padding: '11px 14px',
    color: '#f8fafc',
    fontSize: '13.5px',
    outline: 'none'
  },
  inputDeshabilitado: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    color: '#64748b',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    cursor: 'not-allowed'
  },
  subtituloOpcion: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#cbd5e1',
    margin: '16px 0 10px 0'
  },
  contenedorPagos: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
    gap: '10px',
    marginBottom: '18px'
  },
  tarjetaPago: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  tarjetaPagoSeleccionada: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    border: '1px solid #10b981',
    boxShadow: '0 0 12px rgba(16, 185, 129, 0.2)'
  },
  iconoPago: {
    fontSize: '20px',
    color: '#10b981'
  },
  nombrePago: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#f8fafc'
  },
  btnVolver: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'transparent',
    border: 'none',
    color: '#38bdf8',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    padding: 0,
    marginBottom: '16px'
  },
  indicadorMetodo: {
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    color: '#38bdf8',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    padding: '10px 14px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '16px'
  },
  resumenPago: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    margin: '18px 0'
  },
  textoResumen: {
    fontSize: '13.5px',
    color: '#cbd5e1'
  },
  totalResumen: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#34d399'
  },
  btnConfirmarReserva: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: '#ffffff',
    border: 'none',
    padding: '12px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '14.5px',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
    transition: 'all 0.2s ease'
  }
};

export default  EstilosReserva;