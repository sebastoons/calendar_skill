import { useEffect, useState } from 'react'
import { estados } from '../data/curriculum.js'
import Icon from './Icon.jsx'

export const Barra = ({ pct, color }) => (
  <div className="barra"><div style={{ width: `${pct}%`, background: color }} /></div>
)

export const Chip = ({ estado }) => {
  const e = estados[estado]
  return <span className="chip" style={{ '--c': e.color }}><i />{e.label}</span>
}

export const Puntos = ({ lista, progreso }) => (
  <div className="puntos">
    {lista.map((u) => (
      <span key={u.id} title={u.titulo} style={{ background: estados[progreso[u.id]?.estado ?? 'pendiente'].color }} />
    ))}
  </div>
)

export const Link = ({ to, children, className, style, ...rest }) => (
  <a href={`#${to}`} className={className} style={style} {...rest}>{children}</a>
)

export const Vacio = ({ icono = 'info', children }) => (
  <div className="vacio"><Icon n={icono} size={18} /><span>{children}</span></div>
)

// ---- Avisos flotantes (toast) con acción opcional, p. ej. "Deshacer" ----
let oyentes = []
let seq = 0
export function toast(texto, { tipo = 'ok', accion, onAccion, ms = 4000 } = {}) {
  const t = { id: ++seq, texto, tipo, accion, onAccion }
  oyentes.forEach((f) => f((l) => [...l, t]))
  setTimeout(() => oyentes.forEach((f) => f((l) => l.filter((x) => x.id !== t.id))), ms)
}

export function Toasts() {
  const [lista, setLista] = useState([])
  useEffect(() => { oyentes.push(setLista); return () => { oyentes = oyentes.filter((f) => f !== setLista) } }, [])
  const cerrar = (id) => setLista((l) => l.filter((x) => x.id !== id))
  return (
    <div className="toasts" role="status" aria-live="polite">
      {lista.map((t) => (
        <div key={t.id} className={`toast ${t.tipo}`}>
          <Icon n={t.tipo === 'error' ? 'alerta' : 'check'} size={18} />
          <span>{t.texto}</span>
          {t.accion && <button onClick={() => { t.onAccion(); cerrar(t.id) }}>{t.accion}</button>}
        </div>
      ))}
    </div>
  )
}
