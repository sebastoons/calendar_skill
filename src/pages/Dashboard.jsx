import { useState } from 'react'
import { areas, unidades, ramos } from '../data/curriculum.js'
import { useStore, necesitaRespaldo, resumen, unidadesDeArea, sugerencias, continuar, areaDeRamo, ramoDe, nombreActividad } from '../store.js'
import { hoy, sumarDias, aFecha } from '../fechas.js'
import { Barra, Chip, Link, Vacio } from '../components/ui.jsx'
import { AgendarModal, SesionCard, etiquetaFecha } from '../components/sesiones.jsx'
import Icon, { Ficha } from '../components/Icon.jsx'
import AvisoInstalar from '../components/Instalar.jsx'

const tiempos = [[15, '15 min'], [30, '30 min'], [60, '1 h'], [null, 'Libre']]
const saludo = () => { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches' }

export default function Dashboard() {
  const data = useStore()
  const { progreso, sesiones } = data
  const [tiempo, setTiempo] = useState(null)
  const [agendar, setAgendar] = useState(null)
  const total = resumen(unidades, progreso)
  const sug = sugerencias(data, { tiempo })
  const cont = continuar(data)
  const refuerzo = unidades.filter((u) => ['ayuda', 'practica'].includes(progreso[u.id]?.estado))
  const deHoy = sesiones.filter((s) => s.fecha === hoy() && s.estado !== 'pospuesta')
  const atrasadas = sesiones.filter((s) => s.estado === 'planificada' && s.fecha < hoy())
  const proximas = sesiones
    .filter((s) => s.estado === 'planificada' && s.fecha > hoy() && s.fecha <= sumarDias(hoy(), 7))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
  const pendientes = [...atrasadas, ...deHoy].filter((s) => s.estado === 'planificada')
  const foco = pendientes[0] ? unidades.find((u) => u.id === pendientes[0].unidadId) : sug[0]?.u
  const focoR = foco && ramoDe(foco.id)
  const nuevo = sesiones.length === 0 && Object.keys(progreso).length === 0
  const fechaHoy = aFecha(hoy()).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <header className="titulo">
        <small className="sobre">{fechaHoy}</small>
        <h1>{saludo()}</h1>
        <p>{ramos.length} ramos · {unidades.length} unidades · {total.pct}% del plan completado</p>
      </header>

      <AvisoInstalar />
      {necesitaRespaldo(data) && (
        <a href="#/ajustes" className="aviso respaldo"><Icon n="guardar" size={18} /><span>Han pasado más de 2 semanas sin respaldo. <b>Respaldar ahora</b></span><Icon n="der" size={18} /></a>
      )}

      {nuevo && (
        <ol className="como">
          <li><span>1</span><b>Elige</b><small>la clase sugerida</small></li>
          <li><span>2</span><b>Sigue</b><small>el paso a paso</small></li>
          <li><span>3</span><b>Marca</b><small>cómo le fue</small></li>
        </ol>
      )}

      {foco ? (
        <section className="hero" style={{ '--c': areaDeRamo(focoR.id).color }}>
          <small>{pendientes[0] ? (pendientes[0].fecha < hoy() ? 'Clase pendiente' : 'Clase de hoy') : 'Te sugerimos hoy'}</small>
          <div className="hero-top">
            <Ficha x={focoR} color={areaDeRamo(focoR.id).color} />
            <div><span>{focoR.nombre} · Unidad {foco.orden}</span><h2>{foco.titulo}</h2></div>
          </div>
          <p><Icon n="reloj" size={15} /> {foco.duracion} · {foco.materiales.length} materiales</p>
          <a className="btn grande" href={`#/unidad/${foco.id}?guiado`}><Icon n="jugar" size={18} /> Empezar clase</a>
          <div className="hero-acc">
            <a href={`#/unidad/${foco.id}`}>Ver contenido</a>
            <button onClick={() => setAgendar(pendientes[0] ? 'nuevo' : foco.id)}>{pendientes[0] ? 'Agendar otra' : 'Agendar para después'}</button>
          </div>
        </section>
      ) : <Vacio icono="check">Todo al día.</Vacio>}

      {pendientes.length > 0 && (
        <section className="card">
          <div className="sec-head">
            <h2><Icon n="calendario" size={20} /> Agenda de hoy</h2>
            <button className="btn sec chico" onClick={() => setAgendar('nuevo')}><Icon n="mas" size={16} /> Agregar</button>
          </div>
          <div className="lista-ses">{[...atrasadas, ...deHoy].map((s) => <SesionCard key={s.id} s={s} />)}</div>
        </section>
      )}

      <section className="grid kpis">
        <div className="card kpi destacado">
          <small>Progreso general</small>
          <strong>{total.pct}%</strong>
          <Barra pct={total.pct} color="#fff" />
        </div>
        {[['dominado', 'Dominadas', 'check'], ['practica', 'En práctica', 'deshacer'], ['ayuda', 'Por reforzar', 'alerta']].map(([e, l, ic]) => (
          <div key={e} className={`card kpi k-${e}`}>
            <span className="kpi-ico"><Icon n={ic} size={18} /></span>
            <small>{l}</small>
            <strong>{total[e]}</strong>
          </div>
        ))}
      </section>

      {cont && (
        <section className="card continuar" style={{ '--c': areaDeRamo(cont.u.ramoId).color }}>
          <Ficha x={ramoDe(cont.u.id)} color={areaDeRamo(cont.u.ramoId).color} />
          <div className="continuar-txt">
            <small>Continuar donde quedamos</small>
            <p><b>{cont.u.titulo}</b> · {nombreActividad(cont.u, cont.ultima.actividad)} <Chip estado={cont.estado} /></p>
            {cont.ultima.nota && <p className="nota">“{cont.ultima.nota}”</p>}
          </div>
          {cont.siguiente ? (
            <div className="botones">
              <Link to={`/unidad/${cont.siguiente.id}`} className="btn sec">{cont.siguiente.id === cont.u.id ? 'Repasar' : 'Ver siguiente'}</Link>
              <button className="btn" onClick={() => setAgendar(cont.siguiente.id)}><Icon n="calendario" size={16} /> Agendar</button>
            </div>
          ) : <span className="chip" style={{ '--c': '#16a34a' }}><i />Ramo completo</span>}
        </section>
      )}

      <section>
        <div className="sec-head">
          <h2>Sugerencias</h2>
          <div className="segmentos chico" role="group" aria-label="Tiempo disponible">
            <Icon n="reloj" size={16} />
            {tiempos.map(([t, l]) => <button key={l} className={tiempo === t ? 'sel' : ''} onClick={() => setTiempo(t)}>{l}</button>)}
          </div>
        </div>
        <div className="grid sug">
          {sug.map(({ u, r, motivo }, i) => {
            const c = areaDeRamo(r.id).color
            return (
              <div key={u.id} className={`card sugerida ${i === 0 ? 'principal' : ''}`} style={{ '--c': c }}>
                <Link to={`/unidad/${u.id}`} className="sugerida-link">
                  <div className="sug-top"><Ficha x={r} color={c} size="sm" /><small>{r.nombre} · Unidad {u.orden}</small></div>
                  <h3>{u.titulo}</h3>
                  <p>{motivo}</p>
                </Link>
                <div className="sug-pie">
                  <span className="meta"><Icon n="reloj" size={14} /> {u.duracion}</span>
                  <button className="btn mini" onClick={() => setAgendar(u.id)}><Icon n="mas" size={14} /> Agendar</button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="grid dos">
        <div className="card">
          <div className="sec-head"><h2>Próximos días</h2><Link to="/calendario" className="link">Calendario <Icon n="der" size={14} /></Link></div>
          {proximas.length === 0 && <Vacio icono="calendario">Sin sesiones agendadas. Usa “Planificar semana” en el calendario.</Vacio>}
          {proximas.map((s) => (
            <div key={s.id} className="proxima">
              <span>{etiquetaFecha(s.fecha)}</span>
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
                <Ficha x={a} color={a.color} size="sm" />
                <span>{a.nombre}</span>
                <Barra pct={s.pct} color={a.color} />
                <b>{s.pct}%</b>
              </Link>
            )
          })}
          {refuerzo.length > 0 && (
            <>
              <h2 className="mt">Necesitan refuerzo</h2>
              {refuerzo.slice(0, 5).map((u) => (
                <Link key={u.id} to={`/unidad/${u.id}`} className="fila-ref">
                  <span>{u.titulo}</span>
                  <Chip estado={progreso[u.id].estado} />
                </Link>
              ))}
            </>
          )}
        </div>
      </section>

      {agendar && <AgendarModal unidadId={agendar === 'nuevo' ? undefined : agendar} onClose={() => setAgendar(null)} />}
    </>
  )
}
