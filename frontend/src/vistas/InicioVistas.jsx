import { useState, useEffect } from 'react';
import L from '../styles/EstiloInicio';
import { obtenerCanchasDisponibles, obtenerSugerencias } from '../Logica/LogicaInicio.js';
import { obtenerUsuarioSesion, cerrarSesion } from '../services/session.js';

// Componentes Modulares
import Header from '../Componentes/Header';
import Hero from '../Componentes/Hero';
import Buscador from '../Componentes/Buscador';
import TarjetaCancha from '../Componentes/TarjetaCancha';
import ModalReserva from '../Componentes/ModalReserva';
import ModalPromotor from '../Componentes/ModalPromotor';
import ModalMisReservas from '../Componentes/ModalMisReservas.jsx';
import ModalMisCanchas from '../Componentes/ModalMisCanchas.jsx';

export default function InicioVistas({ onNavegarALogin }) {
  const [canchasTotales, setCanchasTotales] = useState([]);
  const [canchasFiltradas, setCanchasFiltradas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [esMovil, setEsMovil] = useState(window.innerWidth < 600);

  // Datos del Usuario Logueado desde MongoDB (localStorage)
  const [usuarioLogueado, setUsuarioLogueado] = useState(obtenerUsuarioSesion());

  // Estados del Buscador
  const [busqueda, setBusqueda] = useState('');
  const [sugerencias, setSugerencias] = useState([]);
  const [mostrarSugerencias, setMostrarSugerencias] = useState(false);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState('Todas');
  const [tipoSeleccionado, setTipoSeleccionado] = useState('Todos');
  const [precioMaximo, setPrecioMaximo] = useState(1000000); // 💡 Subimos el límite por seguridad

  // Estados Modales
  const [canchaSeleccionada, setCanchaSeleccionada] = useState(null); 
  const [fechaReserva, setFechaReserva] = useState('');
  const [horaReserva, setHoraReserva] = useState('');
  const [pasoModal, setPasoModal] = useState(1); 
  const [metodoPago, setMetodoPago] = useState('efectivo');

  const [mostrarModalPromotor, setMostrarModalPromotor] = useState(false);
  const [datosPromotor, setDatosPromotor] = useState({
    nombreComplejo: '',
    nitORut: '',
    ciudadComplejo: 'Bogotá',
    direccionComplejo: '',
    telefonoContacto: '',
    tipoCancha: 'Fútbol 5',
    precioHora: '',
    imagen: '',
  });

  const [mostrarModalMisReservas, setMostrarModalMisReservas] = useState(false);
  const [mostrarModalMisCanchas, setMostrarModalMisCanchas] = useState(false);

  const opcionesPago = [
    { id: 'efectivo', nombre: 'Pago en Cancha' },
    { id: 'nequi', nombre: 'Nequi / Daviplata'},
    { id: 'pse', nombre: 'PSE / Tarjeta' },
  ];

  useEffect(() => {
    const handleResize = () => setEsMovil(window.innerWidth < 600);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Cargar Canchas Reales desde Go
  const cargarCanchas = async () => {
    setCargando(true);
    const resultado = await obtenerCanchasDisponibles();
    if (resultado.exito) {
      const canchasObtenidas = resultado.canchas || [];
      console.log("CANCHAS CARGADAS DE GO:", canchasObtenidas);
      setCanchasTotales(canchasObtenidas);
      setCanchasFiltradas(canchasObtenidas);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarCanchas();
  }, []);

  // Manejo del Buscador
  const handleInputChange = (e) => {
    const valor = e.target.value;
    setBusqueda(valor);
    const listaSugerencias = obtenerSugerencias(valor, canchasTotales);
    setSugerencias(listaSugerencias);
    setMostrarSugerencias(listaSugerencias.length > 0);
  };

  const handleSeleccionarSugerencia = (texto) => {
    setBusqueda(texto);
    setMostrarSugerencias(false);
  };

  // FILTRADO ULTRA ROBUSTO Y TOLERANTE
  useEffect(() => {
    if (!canchasTotales || canchasTotales.length === 0) {
      setCanchasFiltradas([]);
      return;
    }

    let resultado = [...canchasTotales];

    // 1. Buscador por texto libre
    if (busqueda && busqueda.trim() !== '') {
      const termino = busqueda.toLowerCase().trim();
      resultado = resultado.filter((c) => {
        const nombre = (c.nombre || c.nombreComplejo || '').toLowerCase();
        const ciudad = (c.ciudad || c.ciudadComplejo || '').toLowerCase();
        const tipo = (c.tipo || c.tipoCancha || '').toLowerCase();
        return nombre.includes(termino) || ciudad.includes(termino) || tipo.includes(termino);
      });
    }

    // 2. Filtro de Ciudad (Insensible a mayúsculas/minúsculas y soporta ambas llaves)
    if (ciudadSeleccionada && ciudadSeleccionada !== 'Todas' && ciudadSeleccionada !== '') {
      resultado = resultado.filter((c) => {
        const ciudad = (c.ciudad || c.ciudadComplejo || '').toLowerCase().trim();
        return ciudad === ciudadSeleccionada.toLowerCase().trim();
      });
    }

    // 3. Filtro de Tipo de Cancha
    if (tipoSeleccionado && tipoSeleccionado !== 'Todos' && tipoSeleccionado !== '') {
      resultado = resultado.filter((c) => {
        const tipo = (c.tipo || c.tipoCancha || '').toLowerCase().trim();
        return tipo === tipoSeleccionado.toLowerCase().trim();
      });
    }

    // 4. Filtro de Precio (SI NO TIENE PRECIO O VALE 0, NO SE OCULTA)
    resultado = resultado.filter((c) => {
      const p = Number(c.precioHora);
      if (isNaN(p) || p <= 0) return true; // Si no hay precio explícito, se conserva
      return p <= Number(precioMaximo);
    });

    setCanchasFiltradas(resultado);
  }, [busqueda, ciudadSeleccionada, tipoSeleccionado, precioMaximo, canchasTotales]);

  // Abrir Modal Reserva
  const abrirModalReserva = (cancha) => {
    setCanchaSeleccionada(cancha);
    setFechaReserva('');
    setHoraReserva('');
    setPasoModal(1);
    setMetodoPago('efectivo');
  };

  // Guardar Reserva
  const handleSiguienteOPagar = async (e) => {
    e.preventDefault();

    if (pasoModal === 1 && metodoPago !== 'efectivo') {
      setPasoModal(2);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          canchaId: String(canchaSeleccionada.id || canchaSeleccionada._id || ''),
          nombreCancha: canchaSeleccionada.nombre || canchaSeleccionada.nombreComplejo,
          usuarioCedula: usuarioLogueado?.cedula || usuarioLogueado?.numeroCedula || '',
          nombreUsuario: usuarioLogueado?.nombre || usuarioLogueado?.usuario || '',
          telefonoUsuario: usuarioLogueado?.telefono || '',
          fechaReserva: fechaReserva,
          horaReserva: horaReserva,
          metodoPago: metodoPago,
          montoTotal: Number(canchaSeleccionada.precioHora) || 0
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert(` ¡Reserva Confirmada!\nFecha: ${fechaReserva} - Hora: ${horaReserva}`);
        setCanchaSeleccionada(null);
      } else {
        alert(data.error || 'Ocurrió un inconveniente al procesar la reserva.');
      }
    } catch (err) {
      alert('Error de conexión al procesar la reserva.');
    }
  };

  // Manejo de Cerrar Sesión
  const handleCerrarSesion = () => {
    cerrarSesion();
    if (typeof onNavegarALogin === 'function') {
      onNavegarALogin();
    } else {
      window.location.href = '/';
    }
  };

  // Acciones Promotor
  const handleInputPromotorChange = (e) => {
    const { name, value } = e.target;
    setDatosPromotor((prev) => ({ ...prev, [name]: value }));
  };

  // 🚀 Registro de Cancha
  const handleRegistrarCanchaPromotor = async (e, datosListos) => {
    e.preventDefault();

    const cedulaUsuario = String(usuarioLogueado?.cedula || usuarioLogueado?.numeroCedula || '');

    const payload = datosListos || {
      usuarioId: cedulaUsuario,
      nombreComplejo: datosPromotor.nombreComplejo,
      nitORut: datosPromotor.nitORut,
      ciudadComplejo: datosPromotor.ciudadComplejo,
      direccionComplejo: datosPromotor.direccionComplejo,
      telefonoContacto: datosPromotor.telefonoContacto,
      tipoCancha: datosPromotor.tipoCancha,
      precioHora: Number(datosPromotor.precioHora) || 800000,
      imagen: datosPromotor.imagen || ''
    };

    try {
      const res = await fetch('http://localhost:5000/api/promotores/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert(`Complejo "${datosPromotor.nombreComplejo || 'Deportivo'}" publicado con éxito.`);
        setMostrarModalPromotor(false);

        setDatosPromotor({
          nombreComplejo: '',
          nitORut: '',
          ciudadComplejo: 'Bogotá',
          direccionComplejo: '',
          telefonoContacto: '',
          tipoCancha: 'Fútbol 5',
          precioHora: '',
          imagen: '',
        });

        // Recargar catálogo inmediatamente desde Mongo
        await cargarCanchas();

      } else {
        const errData = await res.json();
        alert(errData.error || 'No se pudo registrar la cancha.');
      }
    } catch (err) {
      alert('Error de conexión al registrar la cancha.');
    }
  };

  return (
    <div style={L.container}>
      <Header 
        usuario={usuarioLogueado}
        esMovil={esMovil} 
        onAbrirPromotor={() => setMostrarModalPromotor(true)} 
        onVerMisReservas={() => setMostrarModalMisReservas(true)}
        onVerMisCanchas={() => setMostrarModalMisCanchas(true)}
        onCerrarSesion={handleCerrarSesion}
      />
      
      <Hero esMovil={esMovil} />

      <Buscador
        busqueda={busqueda}
        onInputChange={handleInputChange}
        mostrarSugerencias={mostrarSugerencias}
        sugerencias={sugerencias}
        onSeleccionarSugerencia={handleSeleccionarSugerencia}
        ciudadSeleccionada={ciudadSeleccionada}
        setCiudadSeleccionada={setCiudadSeleccionada}
        tipoSeleccionado={tipoSeleccionado}
        setTipoSeleccionado={setTipoSeleccionado}
        precioMaximo={precioMaximo}
        setPrecioMaximo={setPrecioMaximo}
        setMostrarSugerencias={setMostrarSugerencias}
      />

      {cargando ? (
        <div style={L.cargando}>Cargando canchas desde MongoDB...</div>
      ) : canchasFiltradas.length === 0 ? (
        <div style={L.sinResultados}>No se encontraron canchas que coincidan con los filtros.</div>
      ) : (
        <main style={L.gridCanchas}>
          {canchasFiltradas.map((cancha, index) => (
            <TarjetaCancha 
              key={cancha.id || cancha._id || index} 
              cancha={cancha} 
              onReservar={abrirModalReserva} 
            />
          ))}
        </main>
      )}

      {canchaSeleccionada && (
        <ModalReserva
          cancha={canchaSeleccionada}
          usuario={usuarioLogueado}
          pasoModal={pasoModal}
          setPasoModal={setPasoModal}
          metodoPago={metodoPago}
          setMetodoPago={setMetodoPago}
          opcionesPago={opcionesPago}
          fechaReserva={fechaReserva}
          setFechaReserva={setFechaReserva}
          horaReserva={horaReserva}
          setHoraReserva={setHoraReserva}
          onCerrar={() => setCanchaSeleccionada(null)}
          onSubmit={handleSiguienteOPagar}
        />
      )}

      {mostrarModalPromotor && (
        <ModalPromotor
          usuario={usuarioLogueado}
          datosPromotor={datosPromotor}
          onInputChange={handleInputPromotorChange}
          onCerrar={() => setMostrarModalPromotor(false)}
          onSubmit={handleRegistrarCanchaPromotor}
        />
      )}

      {mostrarModalMisReservas && (
        <ModalMisReservas
          usuario={usuarioLogueado}
          onCerrar={() => setMostrarModalMisReservas(false)}
        />
      )}

      {mostrarModalMisCanchas && (
        <ModalMisCanchas
          usuario={usuarioLogueado}
          onCerrar={() => setMostrarModalMisCanchas(false)}
        />
      )}
    </div>
  );
}