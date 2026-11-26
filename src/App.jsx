import { useEffect, useState } from 'react';

function App() {
  const [serverMsg, setServerMsg] = useState('Conectando con el servidor...');
  const [connected, setConnected] = useState(null);
  const [items, setItems] = useState([
    { id: 1, title: 'Frontend desplegado en Vercel', category: 'Hosting', done: true },
    { id: 2, title: 'Backend activo en Render', category: 'API Node', done: true },
    { id: 3, title: 'Cluster0 conectado en Atlas', category: 'MongoDB', done: true },
  ]);
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Feature');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/`)
      .then((res) => res.json())
      .then((data) => {
        setServerMsg(data.mensaje);
        setConnected(true);
      })
      .catch(() => {
        setServerMsg('Servidor en reposo (Render despertando...)');
        setConnected(false);
      });
  }, []);

  const addItem = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems([{ id: Date.now(), title: text, category, done: false }, ...items]);
    setText('');
  };

  const toggleItem = (id) => {
    setItems(items.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  };

  const removeItem = (id) => {
    setItems(items.filter((it) => it.id !== id));
  };

  const completedCount = items.filter((i) => i.done).length;
  const progress = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div style={styles.container}>
      {/* Círculos decorativos de fondo */}
      <div style={styles.orbOne}></div>
      <div style={styles.orbTwo}></div>

      <div style={styles.glassWrapper}>
        {/* Header */}
        <header style={styles.header}>
          <div>
            <span style={styles.kicker}>AURA CLOUD WORKSPACE</span>
            <h1 style={styles.title}>Mi Proyecto en la Nube</h1>
          </div>
          <div
            style={{
              ...styles.statusPill,
              backgroundColor: connected ? 'rgba(52, 211, 153, 0.2)' : 'rgba(248, 113, 113, 0.2)',
              borderColor: connected ? 'rgba(52, 211, 153, 0.5)' : 'rgba(248, 113, 113, 0.5)',
              color: connected ? '#6ee7b7' : '#fca5a5',
            }}
          >
            ● {serverMsg}
          </div>
        </header>

        {/* Barra de Progreso */}
        <div style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <span>Progreso del Despliegue</span>
            <strong>{progress}% completado ({completedCount}/{items.length})</strong>
          </div>
          <div style={styles.progressTrack}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Formulario Glass */}
        <form onSubmit={addItem} style={styles.form}>
          <input
            type="text"
            placeholder="Añadir nueva meta o módulo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.input}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.select}
          >
            <option value="Feature" style={styles.opt}>Feature</option>
            <option value="API" style={styles.opt}>API</option>
            <option value="Diseño" style={styles.opt}>Diseño</option>
            <option value="Database" style={styles.opt}>Database</option>
          </select>
          <button type="submit" style={styles.addBtn}>
            + Añadir
          </button>
        </form>

        {/* Lista de Tarjetas */}
        <div style={styles.list}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                ...styles.card,
                opacity: item.done ? 0.7 : 1,
              }}
            >
              <div onClick={() => toggleItem(item.id)} style={styles.cardLeft}>
                <div
                  style={{
                    ...styles.checkbox,
                    backgroundColor: item.done ? '#34d399' : 'transparent',
                    borderColor: item.done ? '#34d399' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {item.done && '✓'}
                </div>
                <div>
                  <span style={styles.catBadge}>{item.category}</span>
                  <p
                    style={{
                      ...styles.cardTitle,
                      textDecoration: item.done ? 'line-through' : 'none',
                    }}
                  >
                    {item.title}
                  </p>
                </div>
              </div>
              <button onClick={() => removeItem(item.id)} style={styles.delBtn}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '40px 16px',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  orbOne: {
    position: 'fixed',
    top: '-80px',
    left: '-80px',
    width: '320px',
    height: '320px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(236,72,153,0.45), transparent 70%)',
    pointerEvents: 'none',
  },
  orbTwo: {
    position: 'fixed',
    bottom: '-100px',
    right: '-80px',
    width: '380px',
    height: '380px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(56,189,248,0.4), transparent 70%)',
    pointerEvents: 'none',
  },
  glassWrapper: {
    width: '100%',
    maxWidth: '760px',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
    zIndex: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '28px',
  },
  kicker: {
    fontSize: '0.75rem',
    letterSpacing: '0.14em',
    color: '#a5b4fc',
    fontWeight: '700',
  },
  title: { fontSize: '1.9rem', fontWeight: '800', marginTop: '4px' },
  statusPill: {
    padding: '8px 14px',
    borderRadius: '999px',
    border: '1px solid',
    fontSize: '0.82rem',
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderRadius: '14px',
    padding: '16px 20px',
    marginBottom: '24px',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.88rem',
    marginBottom: '10px',
    color: '#e0e7ff',
  },
  progressTrack: {
    height: '8px',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: '999px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #38bdf8, #ec4899)',
    borderRadius: '999px',
    transition: 'width 0.3s ease',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    minWidth: '200px',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
  },
  select: {
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
  },
  opt: { backgroundColor: '#1e1b4b', color: '#fff' },
  addBtn: {
    padding: '12px 22px',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(90deg, #ec4899, #8b5cf6)',
    color: '#fff',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '0.95rem',
  },
  list: { display: 'flex', flexDirection: 'column', gap: '12px' },
  card: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 18px',
    borderRadius: '14px',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
  },
  cardLeft: { display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', flex: 1 },
  checkbox: {
    width: '22px',
    height: '22px',
    borderRadius: '6px',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#0f172a',
  },
  catBadge: {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#f472b6',
    fontWeight: '700',
  },
  cardTitle: { fontSize: '0.98rem', marginTop: '2px' },
  delBtn: {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.5)',
    cursor: 'pointer',
    fontSize: '1rem',
    padding: '4px 8px',
  },
};

export default App;
