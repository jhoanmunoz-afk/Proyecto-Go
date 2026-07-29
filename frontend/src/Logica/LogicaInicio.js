// Petición al Backend en Go (con timestamp para romper caché de peticiones)
export const obtenerCanchasDisponibles = async () => {
  try {
    const respuesta = await fetch(`http://localhost:5000/api/canchas?t=${Date.now()}`);
    if (!respuesta.ok) {
      throw new Error('Error al obtener canchas desde el servidor.');
    }
    const data = await respuesta.json();
    return { exito: true, canchas: data || [] };
  } catch (error) {
    console.error('Error al conectar con el backend:', error);
    return { exito: false, canchas: [] };
  }
};

// Función auxiliar para las sugerencias del buscador
export const obtenerSugerencias = (busqueda, canchas) => {
  if (!busqueda || busqueda.trim() === '' || !Array.isArray(canchas)) return [];
  const termino = busqueda.toLowerCase().trim();

  const resultados = new Set();
  canchas.forEach((c) => {
    if (c?.nombre && c.nombre.toLowerCase().includes(termino)) {
      resultados.add(JSON.stringify({ texto: c.nombre, tipo: 'Cancha' }));
    }
    if (c?.ciudad && c.ciudad.toLowerCase().includes(termino)) {
      resultados.add(JSON.stringify({ texto: c.ciudad, tipo: 'Ciudad' }));
    }
    if (c?.tipo && c.tipo.toLowerCase().includes(termino)) {
      resultados.add(JSON.stringify({ texto: c.tipo, tipo: 'Tipo' }));
    }
  });

  return Array.from(resultados).map((item) => JSON.parse(item)).slice(0, 5);
};