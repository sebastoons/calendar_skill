import { useState } from 'react'
import { areas, estados, unidades, ramos } from '../data/curriculum.js'
import { useStore, necesitaRespaldo, resumen, unidadesDeArea, sugerencias, continuar, areaDeRamo, ramoDe, nombreActividad } from '../store.js'
import { hoy, sumarDias } from '../fechas.js'
import { Barra, Chip, Link } from '../components/ui.jsx'
import { AgendarModal, SesionCard, etiquetaFecha } from '../components/sesiones.jsx'

const tiempos = [[15, '15 min'], [30, '30 min'], [60, '1 hora'], [null, 'Sin límite']]

export default function Dashboard() {
  const data = useStore()
  const { progreso, sesiones } = data
  const [tiempo, setTiempo] = useState(null)
  const [agendar, setAgendar] = useState(null)
  const total = resumen(unidades, progreso)
  const sug = sugerencias(data, { tiempo })
  const cont = continuar(data)
  const refuerzo = unidades.filter((u) => ['ayuda', 'practica'].includes(progreso[u.id]?.estado))
  const proximas = sesiones
    .filter((s) => s.estado === 'planificada' && s.fecha <= sumarDias(hoy(), 7))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))

  return (
    <>
      <header className="titulo">
        <h1>Panel de aprendizaje</h1>
        <p>3.º básico · {ramos.length} ramos · {unidades.length} unidades</p>
      </header>

      {necesitaRespaldo(data) && (
        <div className="aviso respaldo">💾 Han pasado más de 2 semanas sin respaldo. <a href="#/ajustes">Descargar respaldo →</a></div>
      )}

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

      {cont && (
        <section className="card continuar" style={{ '--c': areaDeRamo(cont.u.ramoId).color }}>
          <small>↩️ Continuar donde quedamos</small>
          <p>Última sesión: <b>{cont.u.titulo}</b> ({nombreActividad(cont.u, cont.ultima.actividad)}) — <Chip estado={cont.estado} /></p>
          {cont.ultima.nota && <p className="nota">“{cont.ultima.nota}”</p>}
          {cont.siguiente ? (
            <div className="botones">
              <Link to={`/unidad/${cont.siguiente.id}`} className="btn sec">{cont.siguiente.id === cont.u.id ? 'Repasar esta unidad' : `Siguiente: ${cont.siguiente.titulo}`}</Link>
              <button className="btn" onClick={() => setAgendar(cont.siguiente.id)}>📅 Agendar</button>
            </div>
          ) : <p>🎉 ¡Ramo completo!</p>}
        </section>
      )}

      <section>
        <div className="sec-head">
          <h2>Siguiente lección sugerida</h2>
          <div className="toggle chico">
            <span>Tiempo disponible:</span>
            {tiempos.map(([t, l]) => <button key={l} className={tiempo === t ? 'sel' : ''} onClick={() => setTiempo(t)}>{l}</button>)}
          </div>
        </div>
        <div className="grid sug">
          {sug.map(({ u, r, motivo }, i) => (
            <div key={u.id} className={`card sugerida ${i === 0 ? 'principal' : ''}`} style={{ '--c': areaDeRamo(r.id).color }}>
              <Link to={`/unidad/${u.id}`}>
                <small>{r.icono} {r.nombre} · Unidad {u.orden}</small>
                <h3>{u.titulo}</h3>
                <p>{motivo}</p>
                <span className="meta">⏱ {u.duracion}</span>
              </Link>
              <button className="btn mini" onClick={() => setAgendar(u.id)}>📅 Agendar</button>
            </div>
          ))}
        </div>
      </section>

      <section className="grid dos">
        <div className="card">
          <div className="sec-head"><h2>Próximos 7 días</h2><Link to="/calendario" className="link">Ver calendario →</Link></div>
          {proximas.length === 0 && <p className="vacio">Sin sesiones agendadas. Usa “Planificar semana” en el calendario.</p>}
          {proximas.map((s) => (
            <div key={s.id} className="proxima">
              <span className={s.fecha < hoy() ? 'tarde' : ''}>{s.fecha < hoy() ? 'Pendiente' : etiquetaFecha(s.fecha)}</span>
              <SesionCard s={s} compacta />
            </div>
          ))}
        </div>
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
          <h2 style={{ marginTop: 18 }}>Necesitan refuerzo</h2>
          {refuerzo.length === 0 && <p className="vacio">Nada pendiente de refuerzo. 👌</p>}
          {refuerzo.slice(0, 6).map((u) => (
            <Link key={u.id} to={`/unidad/${u.id}`} className="fila-ref">
              <span>{ramoDe(u.id).icono} {u.titulo}</span>
              <Chip estado={progreso[u.id].estado} />
            </Link>
          ))}
        </div>
      </section>

      {agendar && <AgendarModal unidadId={agendar} onClose={() => setAgendar(null)} />}
    </>
  )
}
