import { useState } from 'react'
import { areas, trimestres, ramosOcultos } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeRamo, unidadesDeArea, ocultarRamo, restaurarRamo } from '../store.js'
import { Barra, Puntos, Link } from '../components/ui.jsx'

export default function Plan() {
  const { progreso, ocultos } = useStore()
  const [gestionar, setGestionar] = useState(false)
  const ocultosLista = ramosOcultos(ocultos)

  return (
    <>
      <header className="titulo cal-head">
        <div>
          <h1>Plan de estudios</h1>
          <p>Cada ramo con 4 unidades de dificultad creciente.</p>
        </div>
        <div className="botones">
          <Link to="/editor" className="btn">➕ Añadir ramo</Link>
          <button className={`btn sec ${gestionar ? 'activo-btn' : ''}`} onClick={() => setGestionar(!gestionar)}>{gestionar ? '✓ Listo' : '⚙️ Gestionar'}</button>
        </div>
      </header>
      {gestionar && <div className="aviso">Ocultar un ramo lo saca del plan, del calendario y de las sugerencias, pero conserva su progreso por si lo restauras. Los ramos propios se editan o eliminan.</div>}

      {areas.map((a) => {
        const sa = resumen(unidadesDeArea(a.id), progreso)
        return (
          <section key={a.id} className="area" style={{ '--c': a.color }}>
            <div className="area-head">
              <h2>{a.icono} {a.nombre}</h2>
              <span>{sa.pct}%</span>
            </div>
            {a.ramos.length === 0 && <p className="vacio">Sin ramos en esta área.</p>}
            <div className="grid ramos">
              {a.ramos.map((r) => {
                const lista = unidadesDeRamo(r.id)
                const s = resumen(lista, progreso)
                return (
                  <div key={r.id} className="ramo-wrap">
                    <Link to={`/ramo/${r.id}`} className="card ramo">
                      <div className="ramo-top">
                        <span className="ico">{r.icono}</span>
                        <span className="tri">{r.propio && '✨ Propio · '}T{r.trimestre} · {trimestres[r.trimestre].nombre}</span>
                      </div>
                      <h3>{r.nombre}</h3>
                      <p>{r.descripcion}</p>
                      <Puntos lista={lista} progreso={progreso} />
                      <Barra pct={s.pct} color={a.color} />
                    </Link>
                    {gestionar && (
                      <div className="ramo-acc">
                        {r.propio
                          ? <Link to={`/editor/${r.id}`} className="btn sec">✏️ Editar</Link>
                          : <button className="btn sec" onClick={() => ocultarRamo(r.id)}>🙈 Ocultar</button>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}

      {ocultosLista.length > 0 && (
        <section className="card">
          <h2>Ramos ocultos ({ocultosLista.length})</h2>
          {ocultosLista.map((r) => (
            <div key={r.id} className="fila-ref">
              <span>{r.icono} {r.nombre}</span>
              <button className="btn sec" onClick={() => restaurarRamo(r.id)}>↩️ Restaurar</button>
            </div>
          ))}
        </section>
      )}
    </>
  )
}
