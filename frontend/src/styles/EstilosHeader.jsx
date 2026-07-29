

const EstilosHeader = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 40px',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(0, 4, 255, 0.26)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  logoContenedor: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    cursor: 'pointer'
  },
  logoIconoBox: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
    color: '#ffffff',
    fontSize: '22px'
  },
  logoTexto: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#f8fafc',
    letterSpacing: '-0.5px'
  },
  accionesContenedor: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    flexWrap: 'wrap'
  },
  usuarioTag: {
    color: '#f9f9f9',
    fontWeight: '600',
    padding: '10px 20px',
    backgroundColor: 'rgba(12, 12, 12, 0.97)',
    borderRadius: '9999px',
    boxShadow: '0 1px 3px rgba(251, 251, 251, 0.99)',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  },
  btnBase: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    border: 'none',
    padding: '9px 18px',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13.5px',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
  },
  btnReservas: {
    backgroundColor: 'rgb(9, 9, 9)',
    color: '#4c95ef',
    boxShadow: '0 1px 3px rgba(251, 251, 251, 0.99)'
  },
  btnCanchas: {
    backgroundColor: 'rgb(0, 0, 0)',
    color: '#4c95ef',
    boxShadow: '0 1px 3px rgba(251, 251, 251, 0.99)'  
},
  btnPromotor: {
    background: 'rgb(0, 0, 0)',
    color: '#4c95ef',
    boxShadow: '0 1px 3px rgba(251, 251, 251, 0.99)'
  },
  btnSalir: {
    backgroundColor: 'rgba(5, 5, 5, 0.12)',
    color: '#ff0000e9',
    boxShadow: '0 1px 3px rgba(255, 0, 0, 0.99)'
  }
};

export default EstilosHeader;