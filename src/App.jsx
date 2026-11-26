import { useEffect, useState } from 'react';

function App() {
  const [estadoChakra, setEstadoChakra] = useState('Sincronizando con Konoha...');
  const [conectado, setConectado] = useState(null);
  const [misiones, setMisiones] = useState([
    {
      id: 1,
      titulo: 'Desplegar Frontend en Vercel',
      rango: 'Rango S',
      aldea: 'Konoha',
      completada: true,
    },
    {
      id: 2,
      titulo: 'Invocar Servidor Node en Render',
      rango: 'Rango A',
      aldea: 'Konoha',
      completada: true,
    },
    {
      id: 3,
      titulo: 'Sellar Datos en MongoDB Atlas',
      rango: 'Rango S',
      aldea: 'Nube',
      completada: true,
    },
  ]);
  const [nuevaMision, setNuevaMision] = useState('');
  const [rango, setRango] = useState('Rango B');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/`)
      .then((res) => res.json())
      .then((data) => {
        setEstadoChakra(data.mensaje);
        setConectado(true);
      })
      .catch(() => {
        setEstadoChakra('Chakra interrumpido (Render iniciando...)');
        setConectado(false);
      });
  }, []);

  const agregarMision = (e) => {
    e.preventDefault();
    if (!nuevaMision.trim()) return;
    setMisiones([
      {
        id: Date.now(),
        titulo: nuevaMision,
        rango,
        aldea: 'Konoha',
        completada: false,
      },
      ...misiones,
    ]);
    setNuevaMision('');
  };

  const toggleMision = (id) => {
    setMisiones(
      misiones.map((m) => (m.id === id ? { ...m, completada: !m.completada } : m))
    );
  };

  const eliminarMision = (id) => {
    setMisiones(misiones.filter((m) => m.id !== id));
  };

  const badgeColor = (r) => {
    if (r === 'Rango S') return '#ef4444';
    if (r === 'Rango A') return '#f97316';
    if (r === 'Rango B') return '#eab308';
    return '#22c55e';
  };

  return (
    <div style={styles.page}>
      {/* Bandana / Header Ninja */}
      <header style={styles.navbar}>
        <div style={styles.brand}>
          <div style={styles.uzumakiIcon}>🍥</div>
          <div>
            <h1 style={styles.logoTitle}>KONOHA CLOUD</h1>
            <span style={styles.logoSub}>SISTEMA NINJA FULL-STACK</span>
          </div>
        </div>

        <div
          style={{
            ...styles.chakraBadge,
            borderColor: conectado ? '#f97316' : '#ef4444',
            backgroundColor: conectado ? 'rgba(249, 115, 22, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            color: conectado ? '#fb923c' : '#f87171',
          }}
        >
          🔥 {estadoChakra}
        </div>
      </header>

      {/* Contenedor Principal */}
      <main style={styles.container}>
        {/* Banner Hero */}
        <section style={styles.hero}>
          <span style={styles.clanTag}>CLAN UZUMAKI • MODO SABIO EN LA NUBE</span>
          <h2 style={styles.heroHeading}>Tablón de Misiones Shinobi</h2>
          <p style={styles.heroDesc}>
            Administra tus misiones ninja conectado en vivo con Vercel, Render y MongoDB Atlas.
          </p>
        </section>

        {/* Tarjetas de Estadísticas Ninja */}
        <section style={styles.statsRow}>
          <div style={styles.statBox}>
            <span style={styles.statIcon}>⚡</span>
            <div>
              <p style={styles.statLabel}>RANGO ACTUAL</p>
              <h3 style={styles.statVal}>Hokage Cloud</h3>
            </div>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statIcon}>📜</span>
            <div>
              <p style={styles.statLabel}>MISIONES ACTIVAS</p>
              <h3 style={styles.statVal}>{misiones.length} Pergaminos</h3>
            </div>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statIcon}>👁️</span>
            <div>
              <p style={styles.statLabel}>BASE DE DATOS</p>
              <h3 style={styles.statVal}>Atlas Activo</h3>
            </div>
          </div>
        </section>

        {/* Formulario + Pergaminos */}
        <div style={styles.mainGrid}>
          {/* Formulario de Nueva Misión */}
          <form onSubmit={agregarMision} style={styles.panel}>
            <h3 style={styles.panelTitle}>✍️ Asignar Nueva Misión</h3>
            <label style={styles.label}>Descripción del Pergamino</label>
            <input
              type="text"
              placeholder="Ej. Dominar el Rasengan en React..."
              value={nuevaMision}
              onChange={(e) => setNuevaMision(e.target.value)}
              style={styles.input}
            />

            <label style={styles.label}>Nivel de Peligro</label>
            <select
              value={rango}
              onChange={(e) => setRango(e.target.value)}
              style={styles.select}
            >
              <option value="Rango D">Rango D (Básico)</option>
              <option value="Rango C">Rango C (Intermedio)</option>
              <option value="Rango B">Rango B (Avanzado)</option>
              <option value="Rango A">Rango A (Elite)</option>
              <option value="Rango S">Rango S (Nivel Hokage)</option>
            </select>

            <button type="submit" style={styles.btnNinja}>
              🔥 Invocar Misión
            </button>
          </form>

          {/* Lista de Pergaminos */}
          <div style={styles.panel}>
            <h3 style={styles.panelTitle}>📜 Pergaminos Registrados</h3>
            <div style={styles.missionList}>
              {misiones.map((m) => (
                <div
                  key={m.id}
                  style={{
                    ...styles.missionCard,
                    opacity: m.completada ? 0.65 : 1,
                    borderLeft: `4px solid ${badgeColor(m.rango)}`,
                  }}
                >
                  <div
                    onClick={() => toggleMision(m.id)}
                    style={{ cursor: 'pointer', flex: 1 }}
                  >
                    <div style={styles.missionTop}>
                      <span
                        style={{
                          ...styles.rankTag,
                          backgroundColor: badgeColor(m.rango),
                        }}
                      >
                        {m.rango}
                      </span>
                      <span style={styles.villageTag}>🍃 {m.aldea}</span>
                    </div>
                    <h4
                      style={{
                        ...styles.missionTitle,
                        textDecoration: m.completada ? 'line-through' : 'none',
                      }}
                    >
                      {m.completada ? '✅ ' : '⏳ '}
                      {m.titulo}
                    </h4>
                  </div>

                  <button
                    onClick={() => eliminarMision(m.id)}
                    style={styles.deleteBtn}
                    title="Eliminar pergamino"
                  >
                    ✖
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at top, #1f1209 0%, #0b0b0f 65%)',
    color: '#f4f4f5',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#121218',
    borderBottom: '2px solid #f97316',
    flexWrap: 'wrap',
    gap: '12px',
  },
  brand: { display: 'flex', alignItems: 'center', gap: '12px' },
  uzumakiIcon: {
    fontSize: '1.8rem',
    backgroundColor: '#f97316',
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 15px rgba(249, 115, 22, 0.5)',
  },
  logoTitle: { fontSize: '1.25rem', fontWeight: '800', letterSpacing: '0.06em', color: '#fff' },
  logoSub: { fontSize: '0.7rem', color: '#fb923c', letterSpacing: '0.12em', fontWeight: '600' },
  chakraBadge: {
    padding: '8px 16px',
    borderRadius: '999px',
    border: '1px solid',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  container: { maxWidth: '1020px', margin: '0 auto', padding: '36px 20px' },
  hero: {
    textAlign: 'center',
    marginBottom: '32px',
    padding: '28px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(220,38,38,0.08))',
    border: '1px solid rgba(249, 115, 22, 0.3)',
  },
  clanTag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: '#fb923c',
    letterSpacing: '0.12em',
  },
  heroHeading: {
    fontSize: '2.2rem',
    fontWeight: '800',
    margin: '8px 0',
    color: '#ffffff',
  },
  heroDesc: { color: '#a1a1aa', fontSize: '0.98rem' },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginBottom: '28px',
  },
  statBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    backgroundColor: '#14141c',
    border: '1px solid #27272a',
    borderRadius: '12px',
    padding: '18px',
  },
  statIcon: { fontSize: '1.8rem' },
  statLabel: { fontSize: '0.72rem', color: '#a1a1aa', letterSpacing: '0.08em' },
  statVal: { fontSize: '1.15rem', color: '#f97316', fontWeight: '700' },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
    gap: '24px',
  },
  panel: {
    backgroundColor: '#14141c',
    border: '1px solid #27272a',
    borderRadius: '14px',
    padding: '24px',
  },
  panelTitle: {
    fontSize: '1.15rem',
    marginBottom: '18px',
    color: '#fb923c',
    borderBottom: '1px solid #27272a',
Usa el código con precaución.
paddingBottom: '10px',
},
label: { display: 'block', fontSize: '0.82rem', color: '#a1a1aa', marginBottom: '6px' },
input: {
width: '100%',
padding: '12px',
marginBottom: '16px',
borderRadius: '8px',
border: '1px solid #3f3f46',
backgroundColor: '#09090b',
color: '#fff',
fontSize: '0.95rem',
},
select: {
width: '100%',
padding: '12px',
marginBottom: '18px',
borderRadius: '8px',
border: '1px solid #3f3f46',
backgroundColor: '#09090b',
color: '#fff',
fontSize: '0.95rem',
},
btnNinja: {
width: '100%',
padding: '13px',
borderRadius: '8px',
border: 'none',
background: 'linear-gradient(90deg, #ea580c, #dc2626)',
color: '#fff',
fontWeight: '700',
fontSize: '1rem',
cursor: 'pointer',
boxShadow: '0 4px 14px rgba(234, 88, 12, 0.4)',
},
missionList: { display: 'flex', flexDirection: 'column', gap: '12px' },
missionCard: {
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
backgroundColor: '#09090b',
border: '1px solid #27272a',
borderRadius: '10px',
padding: '14px',
},
missionTop: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' },
rankTag: {
fontSize: '0.7rem',
fontWeight: '800',
color: '#fff',
padding: '2px 8px',
borderRadius: '4px',
},
villageTag: { fontSize: '0.75rem', color: '#a1a1aa' },
missionTitle: { fontSize: '0.98rem', color: '#f4f4f5' },
deleteBtn: {
background: 'none',
border: 'none',
color: '#71717a',
cursor: 'pointer',
fontSize: '1rem',
padding: '6px',
},
};
export default App;
