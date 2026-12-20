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

const nav = [
  { to: '/', label: 'Inicio', icono: '🏠' },
  { to: '/calendario', label: 'Calendario', icono: '📅' },
  { to: '/plan', label: 'Plan de estudios', icono: '📚' },
  { to: '/progreso', label: 'Progreso', icono: '📈' },
  { to: '/ajustes', label: 'Ajustes', icono: '⚙️' },
]

const ruta = () => window.location.hash.slice(1) || '/'

export default function App() {
  const [path, setPath] = useState(ruta())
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
  else if (seccion === 'unidad') pagina = <Unidad key={id} id={id} tabInicial={query === 'eval' ? 'eval' : 'clase'} />
  else if (seccion === 'calendario') pagina = <Calendario />
  else if (seccion === 'editor') pagina = <EditorRamo key={id ?? 'nuevo'} id={id} />
  else if (seccion === 'progreso') pagina = <Progreso />
  else if (seccion === 'ajustes') pagina = <Ajustes />
  else pagina = <Dashboard />

  const activo = (to) => (to === '/' ? !seccion : ['ramo', 'unidad', 'editor'].includes(seccion) ? to === '/plan' : path.startsWith(to))

  return (
    <div className="app">
      <nav className="nav">
        <div className="logo">🎓 <span>LifeSkills</span> <IndicadorSync /></div>
        {nav.map((n) => (
          <a key={n.to} href={`#${n.to}`} className={activo(n.to) ? 'activo' : ''}>
            <i>{n.icono}</i><span>{n.label}</span>
          </a>
        ))}
      </nav>
      <main className="main"><div className="sync-movil"><IndicadorSync /></div>{pagina}</main>
    </div>
  )
}
