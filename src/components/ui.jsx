import { estados } from '../data/curriculum.js'

export const Barra = ({ pct, color }) => (
  <div className="barra"><div style={{ width: `${pct}%`, background: color }} /></div>
)

export const Chip = ({ estado }) => {
  const e = estados[estado]
  return <span className="chip" style={{ '--c': e.color }}>{e.emoji} {e.label}</span>
}

export const Puntos = ({ lista, progreso }) => (
  <div className="puntos">
    {lista.map((u) => (
      <span key={u.id} title={u.titulo} style={{ background: estados[progreso[u.id]?.estado ?? 'pendiente'].color }} />
    ))}
  </div>
)

export const Link = ({ to, children, className, style }) => (
  <a href={`#${to}`} className={className} style={style}>{children}</a>
)
