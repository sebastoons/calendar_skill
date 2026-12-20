import { areas, trimestres } from '../data/curriculum.js'
import { useStore, resumen, unidadesDeRamo, unidadesDeArea } from '../store.js'
import { Barra, Puntos, Link } from '../components/ui.jsx'

export default function Plan() {
  const { progreso } = useStore()
  return (
    <>
      <header className="titulo">
        <h1>Plan de estudios</h1>
        <p>5 áreas · cada ramo con 4 unidades de dificultad creciente</p>
      </header>
      {areas.map((a) => {
        const sa = resumen(unidadesDeArea(a.id), progreso)
        return (
          <section key={a.id} className="area" style={{ '--c': a.color }}>
            <div className="area-head">
              <h2>{a.icono} {a.nombre}</h2>
              <span>{sa.pct}%</span>
            </div>
            <div className="grid ramos">
              {a.ramos.map((r) => {
                const lista = unidadesDeRamo(r.id)
                const s = resumen(lista, progreso)
                return (
                  <Link key={r.id} to={`/ramo/${r.id}`} className="card ramo">
                    <div className="ramo-top">
                      <span className="ico">{r.icono}</span>
                      <span className="tri">T{r.trimestre} · {trimestres[r.trimestre].nombre}</span>
                    </div>
                    <h3>{r.nombre}</h3>
                    <p>{r.descripcion}</p>
                    <Puntos lista={lista} progreso={progreso} />
                    <Barra pct={s.pct} color={a.color} />
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}
    </>
  )
}
