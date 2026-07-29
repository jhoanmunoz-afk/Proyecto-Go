const EstilosTarjeta = {
  tarjeta: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    backdropFilter: 'blur(12px)',
    borderRadius: '20px',
    border: '2px solid rgba(255, 255, 255, 0.14)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 10px 24px -5px rgba(0, 0, 0, 0.3)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  },
  imagenCancha: {
    width: '100%',
    height: '190px',
    objectFit: 'cover'
  },
  contenidoTarjeta: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flex: 1,
    justifyContent: 'space-between'
  },
  headerInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    color: '#38bdf8',
    border: '2px solid rgba(56, 189, 248, 0.25)',
    padding: '4px 10px',
    borderRadius: '9999px',
    fontSize: '11.5px',
    fontWeight: '700',
    width: 'fit-content'
  },
  nombreCancha: {
    margin: '4px 0 0 0',
    fontSize: '17px',
    fontWeight: '700',
    color: '#f8fafc',
    letterSpacing: '-0.6px'
  },
  ubicacion: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    margin: 0,
    fontSize: '13px',
    color: '#94a3b8'
  },
  footerTarjeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '14px',
    paddingTop: '14px',
    borderTop: '3px solid rgba(86, 84, 84, 0.49)'
  },
  precioContainer: {
    display: 'flex',
    flexDirection: 'column'
  },
  labelPrecio: {
    fontSize: '11px',
    color: '#64748b',
    textTransform: 'uppercase',
    fontWeight: '600'
  },
  precio: {
    fontSize: '14px',
    fontWeight: '800',
    color: '#34d399'
  },
  btnReservar: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: '#ffffff',
    border: 'none',
    padding: '9px 16px',
    borderRadius: '10px',
    fontWeight: '700',
    fontSize: '13px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.25)',
    transition: 'all 0.2s ease'
  }
};

export default EstilosTarjeta;