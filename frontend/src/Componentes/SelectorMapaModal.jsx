import { useState } from 'react';
import { FaTimes, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';
import Mp from '../styles/SelectorMapaModal.jsx'; 

export default function SelectorMapaModal({ visible, onCerrar, onSeleccionarUbicacion }) {
  //Hook siempre arriba del todo (elimina el error de useState condicional)
  const [direccionTemp, setDireccionTemp] = useState('');

  // 2. Retorno temprano
  if (!visible) return null;

  const handleConfirmar = () => {
    if (direccionTemp.trim() !== '') {
      onSeleccionarUbicacion(direccionTemp);
      onCerrar();
    }
  };

  return (
    <div style={Mp.overlay}>
      <div style={Mp.contenedor}>
        {/* Cabecera */}
        <div style={Mp.cabecera}>
          <h3 style={Mp.titulo}>
            <FaMapMarkerAlt style={Mp.iconoMapa} />
            <span>Seleccionar Dirección en el Mapa</span>
          </h3>
          <button onClick={onCerrar} style={Mp.btnCerrar}>
            <FaTimes />
          </button>
        </div>

        {/* Visualizador del Mapa */}
        <div style={Mp.mapaContenedor}>
          <iframe
            title="Mapa de Selección"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-74.1500%2C4.5500%2C-74.0000%2C4.7500&layer=mapnik"
          />
        </div>

        {/* Input */}
        <div>
          <label style={Mp.label}>
            Escribe o confirma la dirección seleccionada:
          </label>
          <input
            type="text"
            placeholder="Ej: Calle 53 # 24-10, Bogotá"
            value={direccionTemp}
            onChange={(e) => setDireccionTemp(e.target.value)}
            style={Mp.input}
          />
        </div>

        {/* Botón */}
        <button
          type="button"
          onClick={handleConfirmar}
          style={Mp.btnConfirmar}
        >
          <FaCheck />
          <span>Confirmar Dirección</span>
        </button>
      </div>
    </div>
  );
}