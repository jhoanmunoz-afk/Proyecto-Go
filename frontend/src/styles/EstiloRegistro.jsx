const stylesRegistro = {
  contenedor: { 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '100vh', 
    backgroundColor: '#111a13', 
    fontFamily: 'system-ui, sans-serif', 
    padding: '20px', 
    boxSizing: 'border-box' 
  },
  tarjeta: { 
    background: '#1a291e', 
    padding: '2.5rem', 
    borderRadius: '12px', 
    border: '1px solid #2e4a36', 
    width: '100%', 
    maxWidth: '450px', 
    boxShadow: '0 8px 24px rgba(0,0,0,0.5)', 
    color: '#ffffff' 
  },
  encabezado: { 
    textAlign: 'center', 
    marginBottom: '2rem' 
},
enlaceContenedor: { 
  textAlign: 'center', 
  marginTop: '15px' 
},
enlace: { 
  color: '#00ff66', 
  textDecoration: 'none', 
  fontSize: '0.9rem', 
  fontWeight: '500' 
},
  titulo: { color: '#00ff66', margin: 0, fontSize: '2.2rem', fontWeight: 'bold' },
  subtitulo: { color: '#a0aec0', margin: '5px 0 0 0', fontSize: '0.9rem' },
  formulario: { display: 'flex', flexDirection: 'column', gap: '15px' },
  subtituloForm: { fontSize: '1.2rem', color: '#ffffff', borderBottom: '1px solid #2e4a36', paddingBottom: '10px', margin: '0 0 10px 0' },
  campo: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.85rem', color: '#a0aec0', fontWeight: '600' },
  input: { padding: '0.75rem', borderRadius: '6px', border: '1px solid #2e4a36', background: '#111a13', color: 'white', fontSize: '1rem', outline: 'none' },
  intentos: { background: 'rgba(255, 255, 255, 0.05)', padding: '10px', borderRadius: '6px', textAlign: 'center', fontSize: '0.9rem', border: '1px dashed #2e4a36', margin: '10px 0' },
  boton: { width: '100%', padding: '0.75rem', color: '#111a13', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '10px' },
  alerta: { marginTop: '15px', padding: '10px', borderRadius: '6px', textAlign: 'center', fontWeight: '500' }
};

export default stylesRegistro;