import { areas, estados, unidades, ramos } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeArea, sugerencias, areaDeRamo } from '../store.js'
import { Barra, Chip, Link } from '../components/ui.jsx'

export default function Dashboard() {
  const { progreso } = useStore()
  const total = resumen(unidades, progreso)
  const sug = sugerencias(progreso)
  const refuerzo = unidades.filter((u) => ['ayuda', 'practica'].includes(progreso[u.id]?.estado))

  return (
    <>
      <header className="titulo">
        <h1>Panel de aprendizaje</h1>
        <p>3.º básico · {ramos.length} ramos · {unidades.length} unidades</p>
      </header>

      <section className="grid kpis">
        <div className="card kpi">
          <small>Progreso general</small>
          <strong>{total.pct}%</strong>
          <Barra pct={total.pct} color="var(--acento)" />
        </div>
        {['dominado', 'practica', 'ayuda'].map((e) => (
          <div key={e} className="card kpi">
            <small>{estados[e].emoji} {estados[e].label}</small>
            <strong>{total[e]}</strong>
          </div>
        ))}
      </section>

      <section>
        <h2>Siguiente lección sugerida</h2>
        <div className="grid sug">
          {sug.map(({ u, motivo }, i) => {
            const a = areaDeRamo(u.ramoId)
            const r = ramos.find((x) => x.id === u.ramoId)
            return (
              <Link key={u.id} to={`/unidad/${u.id}`} className={`card sugerida ${i === 0 ? 'principal' : ''}`} style={{ '--c': a.color }}>
                <small>{r.icono} {r.nombre} · Unidad {u.orden}</small>
                <h3>{u.titulo}</h3>
                <p>{motivo}</p>
                <span className="meta">⏱ {u.duracion}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="grid dos">
        <div className="card">
          <h2>Avance por área</h2>
          {areas.map((a) => {
            const s = resumen(unidadesDeArea(a.id), progreso)
            return (
              <Link key={a.id} to="/plan" className="fila-area">
                <span>{a.icono} {a.nombre}</span>
                <Barra pct={s.pct} color={a.color} />
                <b>{s.pct}%</b>
              </Link>
            )
          })}
        </div>
        <div className="card">
          <h2>Necesitan refuerzo</h2>
          {refuerzo.length === 0 && <p className="vacio">Nada pendiente de refuerzo. 👌</p>}
          {refuerzo.slice(0, 8).map((u) => (
            <Link key={u.id} to={`/unidad/${u.id}`} className="fila-ref">
              <span>{u.titulo}</span>
              <Chip estado={progreso[u.id].estado} />
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
