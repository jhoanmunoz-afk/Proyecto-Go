
import B from '../styles/EstilosBuscador';

// Iconos vectoriales profesionales
import { FaSearch, FaMapMarkerAlt, FaFutbol, FaDollarSign } from 'react-icons/fa';

export default function Buscador({
  busqueda,
  onInputChange,
  mostrarSugerencias,
  sugerencias,
  onSeleccionarSugerencia,
  ciudadSeleccionada,
  setCiudadSeleccionada,
  tipoSeleccionado,
  setTipoSeleccionado,
  precioMaximo,
  setPrecioMaximo,
  setMostrarSugerencias
}) {
  return (
    <div style={B.contenedorBuscador}>
      <div style={B.barraBuscador}>
        {/* Campo de Búsqueda Principal */}
        <div style={B.seccionBusqueda}>
          <FaSearch style={B.iconoLupa} />
          <input
            type="text"
            placeholder="Buscar cancha, ciudad o tipo..."
            style={B.inputTexto}
            value={busqueda}
            onChange={onInputChange}
            onFocus={() => busqueda && setMostrarSugerencias(true)}
          />
        </div>

        {/* Filtro por Ciudad */}
        <select
          style={B.selectFiltro}
          value={ciudadSeleccionada}
          onChange={(e) => setCiudadSeleccionada(e.target.value)}
        >
          <option value="Todas">Todas las Ciudades</option>
          <option value="Bogotá">Bogotá</option>
          <option value="Medellín">Medellín</option>
          <option value="Cali">Cali</option>
          <option value="Soacha">Soacha</option>
          <option value="Pereira">Pereira</option>
          <option value="Barranquilla">Barranquilla</option>

        </select>

        {/* Filtro por Tipo de Cancha */}
        <select
          style={B.selectFiltro}
          value={tipoSeleccionado}
          onChange={(e) => setTipoSeleccionado(e.target.value)}
        >
          <option value="Todos">Todos los Tipos</option>
          <option value="Fútbol 5">Fútbol 5</option>
          <option value="Fútbol 8">Fútbol 8</option>
           <option value="Fútbol 11">Fútbol 11</option>
          <option value="Sintética">Sintética</option>
          <option value="Padel">Padel</option>
          <option value="Tennis">Tennis</option>
          <option value="Baloncesto">Baloncesto</option>
          <option value="Voleibol Playa">Voleibol Playa</option>
                
        </select>

        {/* Slider de Filtro de Precio */}
        <div style={B.seccionPrecio}>
          <div style={B.headerPrecio}>
            <span><FaDollarSign style={{ verticalAlign: 'middle' }} /> Máximo:</span>
            <span>${precioMaximo.toLocaleString('es-CO')} / hr</span>
          </div>
          <input
            type="range"
            min="50000"
            max="250000"
            step="10000"
            value={precioMaximo}
            onChange={(e) => setPrecioMaximo(Number(e.target.value))}
            style={B.sliderPrecio}
          />
        </div>
      </div>

      {/* Menú Flotante Autocompletado */}
      {mostrarSugerencias && sugerencias.length > 0 && (
        <div style={B.menuAutocompletado}>
          {sugerencias.map((sug, index) => (
            <div
              key={index}
              style={B.itemSugerencia}
              onClick={() => onSeleccionarSugerencia(sug.texto)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {sug.tipo === 'Ciudad' ? (
                  <FaMapMarkerAlt style={{ color: '#38bdf8' }} />
                ) : (
                  <FaFutbol style={{ color: '#10b981' }} />
                )}
                <span>{sug.texto}</span>
              </div>
              <span style={B.badgeSugerencia}>{sug.tipo}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}