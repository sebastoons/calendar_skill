import { useState } from 'react'
import { areas, trimestres, ramosOcultos } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeRamo, unidadesDeArea, ocultarRamo, restaurarRamo } from '../store.js'
import { Barra, Puntos, Link, toast, Vacio } from '../components/ui.jsx'
import Icon, { Ficha, iconoDe } from '../components/Icon.jsx'

const sinTilde = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Plan() {
  const { progreso, ocultos } = useStore()
  const [gestionar, setGestionar] = useState(false)
  const [filtro, setFiltro] = useState('todas')
  const [q, setQ] = useState('')
  const ocultosLista = ramosOcultos(ocultos)
  const busca = sinTilde(q.trim())
  const coincide = (r) => !busca || sinTilde(`${r.nombre} ${r.descripcion}`).includes(busca)
  const visibles = areas.filter((a) => filtro === 'todas' || a.id === filtro)
  const ocultar = (r) => { ocultarRamo(r.id); toast(`"${r.nombre}" oculto`, { accion: 'Deshacer', onAccion: () => restaurarRamo(r.id) }) }

  return (
    <>
      <header className="titulo cal-head">
        <div>
          <h1>Plan de estudios</h1>
          <p>Cada ramo tiene 4 unidades de dificultad creciente.</p>
        </div>
        <div className="botones">
          <Link to="/editor" className="btn"><Icon n="mas" size={18} /> Nuevo ramo</Link>
          <button className={`btn sec ${gestionar ? 'activo-btn' : ''}`} onClick={() => setGestionar(!gestionar)}>
            <Icon n={gestionar ? 'check' : 'editar'} size={16} /> {gestionar ? 'Listo' : 'Gestionar'}
          </button>
        </div>
      </header>

      <div className="filtros">
        <label className="buscar">
          <Icon n="buscar" size={18} />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar ramo…" aria-label="Buscar ramo" />
        </label>
        <div className="pildoras">
          <button className={filtro === 'todas' ? 'sel' : ''} onClick={() => setFiltro('todas')}>Todas</button>
          {areas.map((a) => (
            <button key={a.id} className={filtro === a.id ? 'sel' : ''} style={{ '--c': a.color }} onClick={() => setFiltro(a.id)}>
              <Icon n={iconoDe(a)} size={15} />
              {a.nombre.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {gestionar && <div className="aviso"><Icon n="info" size={18} /><span>Ocultar un ramo lo saca del plan, del calendario y de las sugerencias, pero conserva su progreso. Los ramos propios se editan o eliminan.</span></div>}

      {visibles.map((a) => {
        const lista = a.ramos.filter(coincide)
        if (busca && lista.length === 0) return null
        const sa = resumen(unidadesDeArea(a.id), progreso)
        return (
          <section key={a.id} className="area" style={{ '--c': a.color }}>
            <div className="area-head">
              <Ficha x={a} color={a.color} />
              <h2>{a.nombre}</h2>
              <div className="area-pct"><Barra pct={sa.pct} color={a.color} /><b>{sa.pct}%</b></div>
            </div>
            {lista.length === 0 && <Vacio>Sin ramos en esta área.</Vacio>}
            <div className="grid ramos">
              {lista.map((r) => {
                const uu = unidadesDeRamo(r.id)
                const s = resumen(uu, progreso)
                return (
                  <div key={r.id} className="ramo-wrap">
                    <Link to={`/ramo/${r.id}`} className="card ramo">
                      <div className="ramo-top">
                        <Ficha x={r} color={a.color} />
                        <span className="tri">{r.propio && 'Propio · '}T{r.trimestre} · {trimestres[r.trimestre].nombre}</span>
                      </div>
                      <h3>{r.nombre}</h3>
                      <p>{r.descripcion}</p>
                      <div className="ramo-pie"><Puntos lista={uu} progreso={progreso} /><small>{s.dominado}/{s.total}</small></div>
                    </Link>
                    {gestionar && (
                      <div className="ramo-acc">
                        {r.propio
                          ? <Link to={`/editor/${r.id}`} className="btn sec"><Icon n="editar" size={16} /> Editar</Link>
                          : <button className="btn sec" onClick={() => ocultar(r)}><Icon n="ocultar" size={16} /> Ocultar</button>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
      {busca && visibles.every((a) => !a.ramos.some(coincide)) && <Vacio icono="buscar">No hay ramos que coincidan con “{q}”.</Vacio>}

      {ocultosLista.length > 0 && (
        <section className="card">
          <h2>Ramos ocultos ({ocultosLista.length})</h2>
          {ocultosLista.map((r) => (
            <div key={r.id} className="fila-ref">
              <span>{r.nombre}</span>
              <button className="btn sec chico" onClick={() => { restaurarRamo(r.id); toast(`"${r.nombre}" restaurado`) }}><Icon n="deshacer" size={16} /> Restaurar</button>
            </div>
          ))}
        </section>
      )}
    </>
  )
}
