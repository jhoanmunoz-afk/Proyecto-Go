
import EP from '../styles/EstilosPanel.jsx';
import { useLogicaConfirmarClave } from '../Logica/LogicaConfirmarClave';

import { FaLock, FaTimes, FaShieldAlt, FaKey, FaSpinner } from 'react-icons/fa';

export default function ModalConfirmarClave({ visible, cedulaUsuario, onCerrar, onClaveCorrecta }) {
  const { contrasena, setContrasena, error, cargando, handleSubmit } = 
    useLogicaConfirmarClave(cedulaUsuario, onClaveCorrecta);

  if (!visible) return null;

  return (
    <div style={EP.overlay}>
      <div style={EP.modal}>
        {/* Botón Cerrar */}
        <button onClick={onCerrar} style={EP.btnCerrar}>
          <FaTimes />
        </button>

        {/* Encabezado */}
        <div style={EP.headerBox}>
          <div style={EP.iconoShieldBox}>
            <FaShieldAlt />
          </div>
          <h3 style={EP.tituloHeader}>Confirmar Identidad</h3>
          <p style={EP.subtituloHeader}>
            Ingresa tu contraseña para acceder al panel privado.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          {error && <div style={EP.errorBox}>{error}</div>}

          <div style={EP.fieldGroup}>
            <label style={EP.label}>Contraseña:</label>
            <div style={EP.inputIconoBox}>
              <FaKey style={EP.iconoInput} />
              <input
                type="password"
                required
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="Escribe tu contraseña..."
                style={EP.input}
              />
            </div>
          </div>

          <button type="submit" disabled={cargando} style={EP.btnSubmit(cargando)}>
            {cargando ? <FaSpinner style={{ animation: 'spin 1s linear infinite' }} /> : <FaLock />}
            <span>{cargando ? 'Verificando...' : 'Ingresar al Panel'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}