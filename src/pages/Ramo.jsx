import { useState } from 'react'
import { ramos, trimestres } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeRamo, areaDeRamo } from '../store.js'
import { Barra, Chip, Link } from '../components/ui.jsx'
import { AgendarModal } from '../components/sesiones.jsx'
import Icon, { Ficha } from '../components/Icon.jsx'

export default function Ramo({ id }) {
  const { progreso } = useStore()
  const [agendar, setAgendar] = useState(null)
  const r = ramos.find((x) => x.id === id)
  if (!r) return <p>Ramo no encontrado. <Link to="/plan">Volver</Link></p>
  const a = areaDeRamo(id)
  const lista = unidadesDeRamo(id)
  const s = resumen(lista, progreso)
  const siguiente = lista.find((u) => (progreso[u.id]?.estado ?? 'pendiente') !== 'dominado')

  return (
    <div style={{ '--c': a.color }}>
      <Link to="/plan" className="volver"><Icon n="izq" size={16} /> Plan de estudios</Link>
      <header className="titulo ramo-head">
        <Ficha x={r} color={a.color} size="lg" />
        <div>
          <small className="sobre">{a.nombre} · T{r.trimestre} {trimestres[r.trimestre].nombre}</small>
          <h1>{r.nombre}</h1>
          <p>{r.descripcion}</p>
        </div>
      </header>
      <div className="card progreso-ramo">
        <div><b>{s.pct}%</b><small>{s.dominado} de {s.total} unidades dominadas</small></div>
        <Barra pct={s.pct} color={a.color} />
        <div className="botones">
          {siguiente && <button className="btn" onClick={() => setAgendar(siguiente.id)}><Icon n="calendario" size={16} /> Agendar siguiente</button>}
          {r.propio && <Link to={`/editor/${r.id}`} className="btn sec"><Icon n="editar" size={16} /> Editar ramo</Link>}
        </div>
      </div>

      <ol className="unidades">
        {lista.map((u) => {
          const e = progreso[u.id]?.estado ?? 'pendiente'
          const sig = siguiente?.id === u.id
          return (
            <li key={u.id}>
              <Link to={`/unidad/${u.id}`} className={`card unidad ${sig ? 'siguiente' : ''} e-${e}`}>
                <span className="num">{e === 'dominado' ? <Icon n="check" size={16} /> : u.orden}</span>
                <div>
                  {sig && <span className="etiqueta">Siguiente</span>}
                  <h3>{u.titulo}</h3>
                  <p>{u.objetivo}</p>
                  <span className="meta"><Icon n="reloj" size={14} /> {u.duracion}</span>
                </div>
                <Chip estado={e} />
              </Link>
            </li>
          )
        })}
      </ol>
      {agendar && <AgendarModal unidadId={agendar} onClose={() => setAgendar(null)} />}
    </div>
  )
}
