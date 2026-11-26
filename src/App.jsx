import { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState('INITIALIZING_LINK...');
  const [isOnline, setIsOnline] = useState(null);
  const [logs, setLogs] = useState([
    { id: 1, code: 'SYS-01', text: 'Vercel Edge Network desplegado', active: true },
    { id: 2, code: 'API-02', text: 'Render Node Server en línea', active: true },
    { id: 3, code: 'DB-03', text: 'MongoDB Atlas Cluster0 vinculado', active: true },
  ]);
  const [command, setCommand] = useState('');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/`)
      .then((res) => res.json())
      .then((data) => {
        setStatus(data.mensaje.toUpperCase());
        setIsOnline(true);
      })
      .catch(() => {
        setStatus('CONNECTION_TIMEOUT // WAKING_SERVER');
        setIsOnline(false);
      });
  }, []);

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!command.trim()) return;
    const nextNum = String(logs.length + 1).padStart(2, '0');
    setLogs([
      { id: Date.now(), code: `CMD-${nextNum}`, text: command, active: false },
      ...logs,
    ]);
    setCommand('');
  };

  const toggleLog = (id) => {
    setLogs(logs.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
  };

  const deleteLog = (id) => {
    setLogs(logs.filter((item) => item.id !== id));
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.gridOverlay}>
        {/* Top Terminal Bar */}
        <header style={styles.topBar}>
          <div style={styles.dots}>
            <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }}></span>
            <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }}></span>
            <span style={{ ...styles.dot, backgroundColor: '#27c93f' }}></span>
            <span style={styles.termTitle}>root@cloud-core:~#</span>
          </div>
          <div
            style={{
              ...styles.statusTag,
              color: isOnline ? '#00f5d4' : '#ff4d6d',
              borderColor: isOnline ? '#00f5d4' : '#ff4d6d',
            }}
          >
            [{isOnline ? 'ONLINE' : 'SYNC'}] {status}
          </div>
        </header>

        {/* Main Content */}
        <main style={styles.main}>
          <div style={styles.headerBlock}>
            <p style={styles.subPrompt}>&gt; SYSTEM_ARCHITECTURE // FULLSTACK_V2</p>
            <h1 style={styles.mainTitle}>NEXUS CLOUD TERMINAL</h1>
          </div>

          {/* Input Console */}
          <form onSubmit={handleAddLog} style={styles.consoleForm}>
            <span style={styles.promptSymbol}>$</span>
            <input
              type="text"
              placeholder="Escribe un comando o tarea para registrar..."
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              style={styles.consoleInput}
            />
            <button type="submit" style={styles.execBtn}>
              EJECUTAR
            </button>
          </form>

          {/* Nodes List */}
          <div style={styles.listHeader}>
            <span>NODOS REGISTRADOS [{logs.length}]</span>
            <span>CLICK PARA ALTERNAR ESTADO</span>
          </div>

          <div style={styles.nodesGrid}>
            {logs.map((item) => (
              <div
                key={item.id}
                style={{
                  ...styles.nodeCard,
                  borderColor: item.active ? '#00f5d4' : '#7b2cbf',
                  boxShadow: item.active
                    ? '0 0 15px rgba(0, 245, 212, 0.12)'
                    : '0 0 15px rgba(123, 44, 191, 0.15)',
                }}
              >
                <div onClick={() => toggleLog(item.id)} style={styles.nodeBody}>
                  <span
                    style={{
                      ...styles.codeBadge,
                      color: item.active ? '#00f5d4' : '#c77dff',
                    }}
                  >
                    [{item.code}]
                  </span>
                  <span
                    style={{
                      ...styles.nodeText,
                      textDecoration: item.active ? 'line-through' : 'none',
                      opacity: item.active ? 0.6 : 1,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
                <button onClick={() => deleteLog(item.id)} style={styles.delBtn}>
                  [DEL]
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    backgroundColor: '#050811',
    backgroundImage:
      'radial-gradient(circle at 15% 20%, rgba(123, 44, 191, 0.18), transparent 35%), radial-gradient(circle at 85% 80%, rgba(0, 245, 212, 0.14), transparent 35%)',
    padding: '24px 16px',
  },
  gridOverlay: {
    maxWidth: '880px',
    margin: '0 auto',
    border: '1px solid #1e293b',
    borderRadius: '12px',
    backgroundColor: 'rgba(10, 15, 29, 0.9)',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 20px',
    backgroundColor: '#0f172a',
    borderBottom: '1px solid #1e293b',
    flexWrap: 'wrap',
    gap: '10px',
  },
  dots: { display: 'flex', alignItems: 'center', gap: '8px' },
  dot: { width: '12px', height: '12px', borderRadius: '50%', display: 'inline-block' },
  termTitle: { marginLeft: '8px', fontSize: '0.85rem', color: '#94a3b8' },
  statusTag: {
    fontSize: '0.78rem',
    padding: '4px 10px',
    border: '1px solid',
    borderRadius: '4px',
    letterSpacing: '0.05em',
  },
  main: { padding: '32px 24px' },
  headerBlock: { marginBottom: '28px' },
  subPrompt: { color: '#00f5d4', fontSize: '0.82rem', marginBottom: '6px' },
  mainTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    letterSpacing: '0.08em',
    background: 'linear-gradient(90deg, #00f5d4, #c77dff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  consoleForm: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#050811',
    border: '1px solid #334155',
    borderRadius: '8px',
    padding: '6px 6px 6px 14px',
    marginBottom: '28px',
    gap: '10px',
  },
  promptSymbol: { color: '#00f5d4', fontWeight: 'bold', fontSize: '1.1rem' },
  consoleInput: {
    flex: 1,
    backgroundColor: 'transparent',
    border: 'none',
    color: '#f8fafc',
    fontSize: '0.95rem',
    outline: 'none',
    fontFamily: 'inherit',
  },
  execBtn: {
    backgroundColor: '#00f5d4',
    color: '#050811',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 18px',
    fontWeight: '800',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '0.85rem',
  },
  listHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.75rem',
    color: '#64748b',
    marginBottom: '12px',
    letterSpacing: '0.05em',
  },
  nodesGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  nodeCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    backgroundColor: '#090e1a',
    border: '1px solid',
    borderRadius: '8px',
  },
  nodeBody: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 },
  codeBadge: { fontWeight: '700', fontSize: '0.85rem' },
  nodeText: { fontSize: '0.95rem', color: '#e2e8f0' },
  delBtn: {
    background: 'none',
    border: 'none',
    color: '#ff4d6d',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
  },
};

export default App;
