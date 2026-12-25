import { useState } from 'react'
import { motion } from 'motion/react'
import { areas, unidades, estados } from '../data/curriculum.js'
import { useStore, necesitaRespaldo, resumen, unidadesDeRamo, sugerencias, areaDeRamo, ramoDe } from '../store.js'
import { hoy, sumarDias, aFecha } from '../fechas.js'
import { Link, Vacio } from '../components/ui.jsx'
import { AgendarModal, SesionCard, etiquetaFecha } from '../components/sesiones.jsx'
import Icon, { iconoDe } from '../components/Icon.jsx'
import AvisoInstalar from '../components/Instalar.jsx'

const saludo = () => { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches' }

export default function Dashboard() {
  const data = useStore()
  const { progreso, sesiones } = data
  const [agendar, setAgendar] = useState(null)
  const total = resumen(unidades, progreso)
  const sug = sugerencias(data)
  const deHoy = sesiones.filter((s) => s.fecha === hoy() && s.estado !== 'pospuesta')
  const atrasadas = sesiones.filter((s) => s.estado === 'planificada' && s.fecha < hoy())
  const proximas = sesiones
    .filter((s) => s.estado === 'planificada' && s.fecha > hoy() && s.fecha <= sumarDias(hoy(), 7))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
  const pendientes = [...atrasadas, ...deHoy].filter((s) => s.estado === 'planificada')
  const foco = pendientes[0] ? unidades.find((u) => u.id === pendientes[0].unidadId) : sug[0]?.u
  const focoR = foco && ramoDe(foco.id)
  const fechaHoy = aFecha(hoy()).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <header className="titulo">
        <small className="sobre">{fechaHoy}</small>
        <h1>{saludo()}</h1>
        <p>Llevan {total.dominado} de {unidades.length} unidades dominadas.</p>
      </header>

      <AvisoInstalar />
      {necesitaRespaldo(data) && (
        <a href="#/ajustes" className="aviso respaldo"><Icon n="guardar" size={18} /><span>Han pasado más de 2 semanas sin respaldo. <b>Respaldar ahora</b></span><Icon n="der" size={18} /></a>
      )}

      {foco ? (
        <motion.section key={foco.id} className="hoy-bloque" style={{ '--c': areaDeRamo(focoR.id).color }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', bounce: 0.4 }}>
          <span>{pendientes[0] ? (pendientes[0].fecha < hoy() ? 'Clase pendiente' : 'Clase de hoy') : 'Te sugerimos hoy'} · {focoR.nombre}</span>
          <h2>{foco.titulo}</h2>
          <p>{foco.duracion} · {foco.materiales.length} materiales</p>
          <a className="btn grande" href={`#/unidad/${foco.id}?guiado`}><Icon n="jugar" size={18} /> Empezar clase</a>
          <div className="hero-acc">
            <a href={`#/unidad/${foco.id}`}>Ver contenido</a>
            <button onClick={() => setAgendar(pendientes[0] ? 'nuevo' : foco.id)}>{pendientes[0] ? 'Agendar otra' : 'Agendar para después'}</button>
          </div>
        </motion.section>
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

      <Ruta key={focoR?.id} inicial={focoR} progreso={progreso} />

      <section className="card">
        <div className="sec-head"><h2>Próximos días</h2><Link to="/calendario" className="link">Calendario <Icon n="der" size={14} /></Link></div>
        {proximas.length === 0 && <Vacio icono="calendario">Nada agendado todavía.</Vacio>}
        {proximas.map((s) => (
          <div key={s.id} className="proxima">
            <span>{etiquetaFecha(s.fecha)}</span>
            <SesionCard s={s} compacta />
          </div>
        ))}
      </section>

      {agendar && <AgendarModal unidadId={agendar === 'nuevo' ? undefined : agendar} onClose={() => setAgendar(null)} />}
    </>
  )
}

// Camino de las 4 unidades de cada ramo, por área
function Ruta({ inicial, progreso }) {
  const [areaId, setArea] = useState(inicial?.areaId ?? areas[0].id)
  const [ramoId, setRamo] = useState(inicial?.id)
  const a = areas.find((x) => x.id === areaId)
  const r = a.ramos.find((x) => x.id === ramoId) ?? a.ramos[0]
  if (!r) return null
  const lista = unidadesDeRamo(r.id)
  const actual = lista.find((u) => progreso[u.id]?.estado !== 'dominado')
  return (
    <section style={{ '--c': a.color }}>
      <h2>Tu ruta</h2>
      <div className="ruta-areas">
        {areas.map((x) => (
          <button key={x.id} style={{ '--c': x.color }} className={x.id === a.id ? 'sel' : ''} aria-label={x.nombre} title={x.nombre} onClick={() => setArea(x.id)}>
            <Icon n={iconoDe(x)} size={24} />
          </button>
        ))}
      </div>
      <div className="ruta-ramos">
        {a.ramos.map((x) => <button key={x.id} className={x.id === r.id ? 'sel' : ''} onClick={() => setRamo(x.id)}>{x.nombre}</button>)}
      </div>
      <ol className="ruta" key={r.id}>
        {lista.map((u, i) => {
          const e = progreso[u.id]?.estado ?? 'pendiente'
          return (
            <motion.li key={u.id} className={e === 'dominado' ? 'hecha' : actual?.id === u.id ? 'actual' : ''}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07, type: 'spring', bounce: 0.35 }}>
              <Link to={`/unidad/${u.id}`}>
                <span className="nodo">{e === 'dominado' ? <Icon n="check" size={26} /> : u.orden}</span>
                <span><b>{u.titulo}</b><small>{e === 'pendiente' ? u.duracion : estados[e].label}</small></span>
              </Link>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
