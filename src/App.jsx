import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard.jsx'
import Plan from './pages/Plan.jsx'
import Ramo from './pages/Ramo.jsx'
import Unidad from './pages/Unidad.jsx'
import Ajustes from './pages/Ajustes.jsx'
import Calendario from './pages/Calendario.jsx'
import Progreso from './pages/Progreso.jsx'
import EditorRamo from './pages/EditorRamo.jsx'
import { IndicadorSync } from './components/Sync.jsx'
import { Toasts } from './components/ui.jsx'
import { AgendarModal } from './components/sesiones.jsx'
import Icon from './components/Icon.jsx'

const nav = [
  { to: '/', label: 'Inicio', icono: 'inicio' },
  { to: '/calendario', label: 'Calendario', icono: 'calendario' },
  { to: '/plan', label: 'Plan', largo: 'Plan de estudios', icono: 'libro' },
  { to: '/progreso', label: 'Progreso', icono: 'grafico' },
  { to: '/ajustes', label: 'Ajustes', icono: 'ajustes' },
]

const ruta = () => window.location.hash.slice(1) || '/'

export default function App() {
  const [path, setPath] = useState(ruta())
  const [agendar, setAgendar] = useState(false)
  useEffect(() => {
    const fn = () => { setPath(ruta()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', fn)
    return () => window.removeEventListener('hashchange', fn)
  }, [])

  const [ruta0, query = ''] = path.split('?')
  const [, seccion, id] = ruta0.split('/')
  let pagina
  if (seccion === 'plan') pagina = <Plan />
  else if (seccion === 'ramo') pagina = <Ramo id={id} />
  else if (seccion === 'unidad') pagina = <Unidad key={id} id={id} tabInicial={query === 'eval' ? 'eval' : 'clase'} guiadoInicial={query === 'guiado'} />
  else if (seccion === 'calendario') pagina = <Calendario />
  else if (seccion === 'editor') pagina = <EditorRamo key={id ?? 'nuevo'} id={id} />
  else if (seccion === 'progreso') pagina = <Progreso />
  else if (seccion === 'ajustes') pagina = <Ajustes />
  else pagina = <Dashboard />

  const activo = (to) => (to === '/' ? !seccion : ['ramo', 'unidad', 'editor'].includes(seccion) ? to === '/plan' : path.startsWith(to))
  const conFab = !seccion || seccion === 'calendario' || seccion === 'plan'

  return (
    <div className="app">
      <nav className="nav">
        <a href="#/" className="logo">
          <span className="logo-marca">LS</span>
          <span className="logo-txt"><b>LifeSkills</b><small>Panel del tutor</small></span>
        </a>
        {nav.map((n) => (
          <a key={n.to} href={`#${n.to}`} className={`nav-item ${activo(n.to) ? 'activo' : ''}`}>
            <Icon n={n.icono} size={22} /><span className="corto">{n.label}</span><span className="largo">{n.largo ?? n.label}</span>
          </a>
        ))}
        <div className="nav-pie"><IndicadorSync conTexto /></div>
      </nav>
      <header className="top-movil">
        <a href="#/" className="logo"><span className="logo-marca">LS</span><b>LifeSkills</b></a>
        <IndicadorSync />
      </header>
      <main className="main"><div key={ruta0} className="pagina">{pagina}</div></main>
      {conFab && (
        <button className="fab" onClick={() => setAgendar(true)} aria-label="Agendar sesión">
          <Icon n="mas" size={24} /><span>Agendar</span>
        </button>
      )}
      {agendar && <AgendarModal onClose={() => setAgendar(false)} />}
      <Toasts />
    </div>
  )
}
