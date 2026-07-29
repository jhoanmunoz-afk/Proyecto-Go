import { useState } from 'react';
import MP from '../styles/EstilosPromotor';
import { prepararDatosPublicacion } from '../Logica/LogicaModalPromotor';
import SelectorMapaModal from './SelectorMapaModal';

// Importo iconos vectoriales de react-icons
import { 
  FaTimes, 
  FaPlusCircle, 
  FaBuilding, 
  FaIdCard, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaDollarSign, 
  FaImage,
  FaRocket,
  FaClock,
  FaGlobe
} from 'react-icons/fa';

export default function ModalPromotor({ usuario, datosPromotor, onInputChange, onCerrar, onSubmit }) {
  
  // Estado para controlar la visibilidad del mapa
  const [mostrarMapa, setMostrarMapa] = useState(false);

  const handleSubmitForm = (e) => {
    e.preventDefault();
    // Sanitizamos y preparamos los datos ANTES de llamar a onSubmit
    const datosListos = prepararDatosPublicacion(datosPromotor, usuario);
    // Se los enviamos a la función de InicioVistas
    onSubmit(e, datosListos);
  };

  // Función para asignar la dirección que venga del selector de mapa
  const handleUbicacionSeleccionada = (nuevaDireccion) => {
    onInputChange({
      target: {
        name: 'direccionComplejo',
        value: nuevaDireccion
      }
    });
  };

  return (
    <div style={MP.overlay}>
      <div style={MP.modal}>
        {/* Encabezado del Modal */}
        <div style={MP.header}>
          <h2 style={MP.tituloHeader}>
            <FaPlusCircle style={{ color: '#10b981', fontSize: '22px' }} />
            <span>Publicar Complejo Deportivo</span>
          </h2>
          <button style={MP.btnCerrar} onClick={onCerrar}>
            <FaTimes />
          </button>
        </div>

        {/* Formulario de registro de cancha */}
        <form onSubmit={handleSubmitForm} style={MP.formulario}>
          {/* Nombre del Complejo */}
          <label style={MP.label}>
            <span>Nombre del Complejo / Cancha:</span>
            <div style={MP.inputIconoBox}>
              <FaBuilding style={MP.iconoInput} />
              <input
                type="text"
                name="nombreComplejo"
                value={datosPromotor.nombreComplejo}
                onChange={onInputChange}
                required
                placeholder="Ej: Canchas El Campín"
                style={MP.input}
              />
            </div>
          </label>

          {/* NIT o RUT */}
          <label style={MP.label}>
            <span>NIT o RUT:</span>
            <div style={MP.inputIconoBox}>
              <FaIdCard style={MP.iconoInput} />
              <input
                type="text"
                name="nitORut"
                value={datosPromotor.nitORut}
                onChange={onInputChange}
                required
                placeholder="Ej: 900123456-1"
                style={MP.input}
              />
            </div>
          </label>

          {/* Selección de Ciudad y Tipo en Grid */}
          <div style={MP.gridDoble}>
            <label style={MP.label}>
              <span>Ciudad:</span>
              <select
                name="ciudadComplejo"
                value={datosPromotor.ciudadComplejo}
                onChange={onInputChange}
                style={MP.select}
              >
                <option value="Bogotá">Bogotá</option>
                <option value="Medellín">Medellín</option>
                <option value="Cali">Cali</option>
                <option value="Barranquilla">Barranquilla</option>
                <option value="Soacha">Soacha</option>
                <option value="Pereira">Pereira</option>

              </select>
            </label>

            <label style={MP.label}>
              <span>Tipo de Cancha:</span>
              <select
                name="tipoCancha"
                value={datosPromotor.tipoCancha}
                onChange={onInputChange}
                style={MP.select}
              >
                <option value="Fútbol 5">Fútbol 5</option>
                <option value="Fútbol 8">Fútbol 8</option>
                <option value="Fútbol 11">Fútbol 11</option>
                <option value="Sintética">Sintética</option>
                <option value="Padel">Padel</option>
                <option value="Tennis">Tennis</option>
                <option value="Baloncesto">Baloncesto</option>
                <option value="Voleibol Playa">Voleibol Playa</option>
                
                
              </select>
            </label>
          </div>

          {/* Dirección */}
          <label style={MP.label}>
            <span>Dirección del Complejo:</span>
            <div style={MP.inputIconoBox}>
              <FaMapMarkerAlt style={MP.iconoInput} />
              <input
                type="text"
                name="direccionComplejo"
                value={datosPromotor.direccionComplejo}
                onChange={onInputChange}
                required
                placeholder="Ej: Calle 53 # 24-10"
                style={MP.input}
              />
              {/* Botón para abrir el mapa */}
              <button
                type="button"
                onClick={() => setMostrarMapa(true)}
                style={{
                  background: '#10b981',
                  color: '#fff',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  whiteSpace: 'nowrap'
                }}
              >
                <FaGlobe />
                <span>Elegir en mapa</span>
              </button>
            </div>
          </label>

          {/* Teléfono y Precio por hora en Grid */}
          <div style={MP.gridDoble}>
            <label style={MP.label}>
              <span>Teléfono de Contacto:</span>
              <div style={MP.inputIconoBox}>
                <FaPhone style={MP.iconoInput} />
                <input
                  type="tel"
                  name="telefonoContacto"
                  value={datosPromotor.telefonoContacto}
                  onChange={onInputChange}
                  required
                  placeholder="Ej: 3001234567"
                  style={MP.input}
                />
              </div>
            </label>

            <label style={MP.label}>
              <span>Precio por Hora ($):</span>
              <div style={MP.inputIconoBox}>
                <FaDollarSign style={MP.iconoInput} />
                <input
                  type="number"
                  name="precioHora"
                  value={datosPromotor.precioHora}
                  onChange={onInputChange}
                  required
                  placeholder="Ej: 80000"
                  style={MP.input}
                />
              </div>
            </label>
          </div>

          {/* Horarios de Atención */}
          <div style={MP.gridDoble}>
            <label style={MP.label}>
              <span>Hora de Apertura:</span>
              <div style={MP.inputIconoBox}>
                <FaClock style={MP.iconoInput} />
                <input
                  type="time"
                  name="horaApertura"
                  value={datosPromotor.horaApertura || '08:00'}
                  onChange={onInputChange}
                  required
                  style={MP.input}
                />
              </div>
            </label>

            <label style={MP.label}>
              <span>Hora de Cierre:</span>
              <div style={MP.inputIconoBox}>
                <FaClock style={MP.iconoInput} />
                <input
                  type="time"
                  name="horaCierre"
                  value={datosPromotor.horaCierre || '22:00'}
                  onChange={onInputChange}
                  required
                  style={MP.input}
                />
              </div>
            </label>
          </div>

          {/* URL de la Imagen */}
          <label style={MP.label}>
            <span>URL de la Imagen (Opcional):</span>
            <div style={MP.inputIconoBox}>
              <FaImage style={MP.iconoInput} />
              <input
                type="url"
                name="imagen"
                value={datosPromotor.imagen || ''}
                onChange={onInputChange}
                placeholder="Ej: https://midominio.com/imagen.jpg"
                style={MP.input}
              />
            </div>
          </label>

          {/* Botón de Enviar */}
          <button type="submit" style={MP.btnPublicar}>
            <FaRocket />
            <span>Publicar Cancha</span>
          </button>
        </form>

        {/* Modal Desplegable del Mapa */}
        <SelectorMapaModal
          visible={mostrarMapa}
          onCerrar={() => setMostrarMapa(false)}
          onSeleccionarUbicacion={handleUbicacionSeleccionada}
        />
      </div>
    </div>
  );
}