const EstilosBuscador = {
  contenedorBuscador: {
    position: 'relative',
    maxWidth: '1100px',
    margin: '-30px auto 30px auto',
    padding: '0 18px',
    zIndex: 10
  },
  barraBuscador: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    backgroundColor: 'rgba(15, 23, 42, 0.87)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.26)',
    borderRadius: '20px',
    padding: '12px 18px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.48), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
    flexWrap: 'wrap'
  },
  seccionBusqueda: {
    flex: '1 1 260px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '12px',
    padding: '12px 18px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  },
  iconoLupa: {
    color: '#3ce260',
    fontSize: '16px',
    flexShrink: 0
  },
  inputTexto: {
    width: '100%',
    backgroundColor: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '500'
  },
  selectFiltro: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.26)',
    borderRadius: '12px',
    padding: '10px 14px',
    fontSize: '13.5px',
    fontWeight: '500',
    outline: 'none',
    cursor: 'pointer',
    flex: '1 1 160px'
  },
  seccionPrecio: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flex: '1 1 200px',
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    padding: '8px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  },
  headerPrecio: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#ffffff',
    fontWeight: '600'
  },
  sliderPrecio: {
    width: '100%',
    accentColor: '#3ce260',
    cursor: 'pointer',
    height: '4px'
  },
  menuAutocompletado: {
    position: 'absolute',
    top: '100%',
    left: '16px',
    right: '16px',
    marginTop: '8px',
    backgroundColor: '#0f172a',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '15px',
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.5)',
    overflow: 'hidden',
    zIndex: 30
  },
  itemSugerencia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    color: '#e2e8f0',
    fontSize: '13.5px',
    cursor: 'pointer',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'background-color 0.2s ease'
  },
  badgeSugerencia: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    color: '#34d399',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '9999px',
    padding: '2px 10px',
    fontSize: '11px',
    fontWeight: '700',
    textTransform: 'uppercase'
  }
};

export default EstilosBuscador;