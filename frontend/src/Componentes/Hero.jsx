
import He from '../styles/EstilosHero';

// Icono vectorial profesional
import { FaBolt } from 'react-icons/fa';

export default function Hero({ esMovil }) {
  return (
    <section style={He.heroSection}>
      {/* Badge Superior Destacado */}
      <div style={He.badgeHero}>
        <FaBolt style={{ color: '#10b981', fontSize: '12px' }} />
        <span>Reservas en tiempo real</span>
      </div>

      {/* Título Principal */}
      <h1 style={{ 
        ...He.tituloHero, 
        fontSize: esMovil ? '26px' : '45px' 
      }}>
        Reserva tu cancha en segundos
      </h1>

      {/* Subtítulo */}
      <p style={{
        ...He.subtituloHero,
        fontSize: esMovil ? '18px' : '20px'
      }}>
        Encuentra las mejores canchas sintéticas cerca de ti, consulta horarios disponibles y salta a la cancha.
      </p>
    </section>
  );
}