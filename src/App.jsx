import { useEffect, useState } from 'react';

function App() {
  const [estado, setEstado] = useState('Verificando conexión...');
  const [conectado, setConectado] = useState(null);
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Desplegar Frontend en Vercel', lista: true },
    { id: 2, texto: 'Desplegar Backend en Render', lista: true },
    { id: 3, texto: 'Conectar Base de Datos MongoDB Atlas', lista: true },
  ]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/`)
      .then((res) => res.json())
      .then((data) => {
        setEstado(data.mensaje);
        setConectado(true);
      })
      .catch(() => {
        setEstado('No se pudo conectar con el servidor (Render puede estar despertando)');
        setConectado(false);
      });
  }, []);

  const agregarTarea = (e) => {
    e.preventDefault();
    if (!nuevaTarea.trim()) return;
    setTareas([...tareas, { id: Date.now(), texto: nuevaTarea, lista: false }]);
    setNuevaTarea('');
  };

  const alternarTarea = (id) => {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, lista: !t.lista } : t)));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <header style={styles.header}>
          <span style={styles.badge}>Full-Stack Cloud App</span>
          <h1 style={styles.title}>Panel de Control en la Nube</h1>
          <p style={styles.subtitle}>React + Vite • Node.js • MongoDB Atlas</p>
        </header>

        <div
          style={{
            ...styles.statusBox,
            backgroundColor: conectado === null ? '#f3f4f6' : conectado ? '#dcfce7' : '#fee2e2',
            color: conectado === null ? '#374151' : conectado ? '#166534' : '#991b1b',
            borderColor: conectado === null ? '#d1d5db' : conectado ? '#86efac' : '#fca5a5',
          }}
        >
          <strong>Estado del Servidor:</strong> {estado}
        </div>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Lista de Tareas del Proyecto</h2>
          <form onSubmit={agregarTarea} style={styles.form}>
            <input
              type="text"
              placeholder="Escribe una nueva tarea..."
              value={nuevaTarea}
              onChange={(e) => setNuevaTarea(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>
              Agregar
            </button>
          </form>

          <ul style={styles.list}>
            {tareas.map((tarea) => (
              <li
                key={tarea.id}
                onClick={() => alternarTarea(tarea.id)}
                style={{
                  ...styles.listItem,
                  textDecoration: tarea.lista ? 'line-through' : 'none',
                  opacity: tarea.lista ? 0.65 : 1,
                }}
              >
                <span>{tarea.lista ? '✅' : '⬜'} {tarea.texto}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    maxWidth: '540px',
    width: '100%',
    padding: '32px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
  },
  header: { textAlign: 'center', marginBottom: '24px' },
  badge: {
    backgroundColor: '#e0e7ff',
    color: '#3730a3',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  title: { margin: '12px 0 4px', fontSize: '1.75rem', color: '#0f172a' },
  subtitle: { margin: 0, color: '#64748b', fontSize: '0.95rem' },
  statusBox: {
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid',
    fontSize: '0.95rem',
    marginBottom: '24px',
    textAlign: 'center',
  },
  sectionTitle: { fontSize: '1.1rem', color: '#1e293b', marginBottom: '12px' },
  form: { display: 'flex', gap: '8px', marginBottom: '16px' },
  input: {
    flex: 1,
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    outline: 'none',
  },
  button: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 18px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  listItem: {
    padding: '12px 14px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    marginBottom: '8px',
    cursor: 'pointer',
    border: '1px solid #e2e8f0',
    color: '#0f172a',
    fontSize: '0.95rem',
  },
};

export default App;
