import { ramos, trimestres } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeRamo, areaDeRamo } from '../store.js'
import { Barra, Chip, Link } from '../components/ui.jsx'

export default function Ramo({ id }) {
  const { progreso } = useStore()
  const r = ramos.find((x) => x.id === id)
  if (!r) return <p>Ramo no encontrado. <Link to="/plan">Volver</Link></p>
  const a = areaDeRamo(id)
  const lista = unidadesDeRamo(id)
  const s = resumen(lista, progreso)
  const siguiente = lista.find((u) => (progreso[u.id]?.estado ?? 'pendiente') !== 'dominado')

  return (
    <div style={{ '--c': a.color }}>
      <Link to="/plan" className="volver">← Plan de estudios</Link>
      <header className="titulo ramo-head">
        <span className="ico grande">{r.icono}</span>
        <div>
          <small>{a.icono} {a.nombre} · T{r.trimestre} {trimestres[r.trimestre].nombre}</small>
          <h1>{r.nombre}</h1>
          <p>{r.descripcion}</p>
          {r.propio && <Link to={`/editor/${r.id}`} className="btn sec editar-ramo">✏️ Editar ramo</Link>}
        </div>
      </header>
      <div className="card"><Barra pct={s.pct} color={a.color} /><small>{s.dominado} de {s.total} unidades dominadas · {s.pct}%</small></div>

      <ol className="unidades">
        {lista.map((u) => {
          const e = progreso[u.id]?.estado ?? 'pendiente'
          return (
            <li key={u.id}>
              <Link to={`/unidad/${u.id}`} className={`card unidad ${siguiente?.id === u.id ? 'siguiente' : ''}`}>
                <span className="num">{u.orden}</span>
                <div>
                  <h3>{u.titulo}</h3>
                  <p>{u.objetivo}</p>
                  <span className="meta">⏱ {u.duracion}{siguiente?.id === u.id && ' · ⭐ Siguiente sugerida'}</span>
                </div>
                <Chip estado={e} />
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
