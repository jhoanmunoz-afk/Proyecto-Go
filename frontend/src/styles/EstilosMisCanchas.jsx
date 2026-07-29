const EstilosMisCanchas = {
  overlay: {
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
    maxWidth: '640px', 
    maxHeight: '85vh', 
    overflowY: 'auto',
    padding: '28px', 
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
  },
  header: {
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)', 
    paddingBottom: '16px', 
    marginBottom: '20px'
  },
  tituloHeader: {
    display: 'flex', 
    alignItems: 'center', 
    gap: '10px', 
    margin: 0, 
    fontSize: '20px', 
    fontWeight: '700', 
    color: '#f8fafc'
  },
  btnCerrar: {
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
    fontSize: '14px'
  },
  pestanasContainer: {
    display: 'flex', 
    gap: '10px', 
    marginBottom: '20px', 
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    padding: '6px', 
    borderRadius: '14px', 
    border: '1px solid rgba(255, 255, 255, 0.05)'
  },
  btnPestana: {
    flex: 1, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '8px',
    backgroundColor: 'transparent', 
    color: '#94a3b8', 
    border: 'none', 
    padding: '10px 14px',
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontWeight: '600', 
    fontSize: '13.5px'
  },
  btnPestanaActiva: {
    flex: 1, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '8px',
    backgroundColor: '#0284c7', 
    color: '#ffffff', 
    border: 'none', 
    padding: '10px 14px',
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontWeight: '700', 
    fontSize: '13.5px',
    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
  },
  vacio: {
    textAlign: 'center', 
    padding: '40px 20px', 
    color: '#94a3b8', 
    display: 'flex',
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: '12px'
  },
  lista: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '14px' 
  },
  tarjetaCancha: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)', 
    borderRadius: '14px', 
    padding: '14px',
    border: '1px solid rgba(255, 255, 255, 0.08)', 
    display: 'flex', 
    flexDirection: 'column',
    gap: '12px'
  },
  canchaInfoMain: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center'
  },
  imgThumb: { 
    width: '90px', 
    height: '70px',
    borderRadius: '10px', 
    objectFit: 'cover' 
  },
  tarjetaReserva: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)', 
    borderRadius: '14px', 
    padding: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  },
  tarjetaHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '12px' 
  },
  badgeState: {
    color: '#ffffff', 
    padding: '4px 10px', 
    borderRadius: '9999px', 
    fontSize: '11px',
    fontWeight: '700', 
    textTransform: 'uppercase', 
    letterSpacing: '0.5px'
  },
  detallesGrid: {
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
    gap: '10px',
    fontSize: '13px', 
    color: '#cbd5e1', 
    marginBottom: '14px'
  },
  itemDetalle: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '8px' 
  },
  accionesContainer: {
    display: 'flex', 
    gap: '10px', 
    marginTop: '12px', 
    borderTop: '1px solid rgba(255, 255, 255, 0.08)', 
    paddingTop: '14px'
  },
  btnCompletar: {
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '8px',
    backgroundColor: 'rgba(16, 185, 129, 0.15)', 
    color: '#34d399', 
    border: '1px solid rgba(16, 185, 129, 0.3)',
    padding: '10px 14px', 
    borderRadius: '10px', 
    fontSize: '12.5px', 
    fontWeight: '700', 
    cursor: 'pointer', 
    flex: 1
  },
  btnCancelar: {
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '8px',
    backgroundColor: 'rgba(239, 68, 68, 0.15)', 
    color: '#f87171', 
    border: '1px solid rgba(239, 68, 68, 0.3)',
    padding: '10px 14px', 
    borderRadius: '10px', 
    fontSize: '12.5px', 
    fontWeight: '700', 
    cursor: 'pointer', 
    flex: 1
  },

  /* --- NUEVOS ESTILOS PARA EDICIÓN Y ELIMINACIÓN --- */
  accionesCanchaContainer: {
    display: 'flex', 
    gap: '10px', 
    justifyContent: 'flex-end', 
    borderTop: '1px solid rgba(255, 255, 255, 0.08)', 
    paddingTop: '10px',
    marginTop: '4px'
  },
  btnEditarCancha: {
    display: 'flex', 
    alignItems: 'center', 
    gap: '6px', 
    backgroundColor: 'rgba(2, 132, 199, 0.15)', 
    color: '#38bdf8', 
    border: '1px solid rgba(2, 132, 199, 0.3)', 
    padding: '6px 12px', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: '12.5px', 
    fontWeight: '600'
  },
  btnEliminarCancha: {
    display: 'flex', 
    alignItems: 'center', 
    gap: '6px', 
    backgroundColor: 'rgba(239, 68, 68, 0.15)', 
    color: '#f87171', 
    border: '1px solid rgba(239, 68, 68, 0.3)', 
    padding: '6px 12px', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: '12.5px', 
    fontWeight: '600'
  },
  submodalOverlay: {
    position: 'fixed', 
    top: 0, 
    left: 0, 
    width: '100%', 
    height: '100%', 
    backgroundColor: 'rgba(15, 23, 42, 0.85)', 
    backdropFilter: 'blur(8px)',
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 1100,
    padding: '16px'
  },
  submodalContainer: {
    backgroundColor: '#0f172a', 
    padding: '24px', 
    borderRadius: '18px', 
    width: '100%', 
    maxWidth: '440px', 
    border: '1px solid rgba(255, 255, 255, 0.1)', 
    color: '#f8fafc',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
  },
  submodalHeader: {
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '16px'
  },
  submodalTitulo: {
    margin: 0, 
    color: '#38bdf8', 
    fontSize: '18px',
    fontWeight: '700'
  },
  formularioEditar: {
    display: 'flex', 
    flexDirection: 'column', 
    gap: '12px'
  },
  labelEditar: {
    fontSize: '13px', 
    color: '#cbd5e1',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  inputEditar: {
    width: '100%', 
    padding: '9px 12px', 
    borderRadius: '8px', 
    border: '1px solid rgba(255, 255, 255, 0.1)', 
    backgroundColor: 'rgba(30, 41, 59, 0.8)', 
    color: '#ffffff', 
    fontSize: '13.5px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  btnGuardarCambios: {
    flex: 1, 
    padding: '10px', 
    backgroundColor: '#10b981', 
    color: '#ffffff', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontWeight: '700', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '6px'
  },
  btnCancelarEdicion: {
    flex: 1, 
    padding: '10px', 
    backgroundColor: 'rgba(255, 255, 255, 0.05)', 
    color: '#94a3b8', 
    border: '1px solid rgba(255, 255, 255, 0.1)', 
    borderRadius: '8px', 
    cursor: 'pointer',
    fontWeight: '600'
  }
};

export default EstilosMisCanchas;