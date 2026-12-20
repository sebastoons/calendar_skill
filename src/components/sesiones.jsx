import { useState } from 'react'
import { ramos, unidades, estados } from '../data/curriculum.js'
import { useStore, agregarSesion, completarSesion, posponer, eliminarSesion, areaDeRamo, ramoDe, nombreActividad, sugerencias, actividadSugerida } from '../store.js'
import { hoy, sumarDias, bonita, minutos } from '../fechas.js'

export function Modal({ titulo, onClose, children }) {
  return (
    <div className="modal-fondo" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h2>{titulo}</h2><button className="x" onClick={onClose}>✕</button></div>
        {children}
      </div>
    </div>
  )
}

const opcionesActividad = (u) => [['clase', '📖 Clase guiada'], ...u.actividades.map((a, i) => [i, `🎲 ${a.titulo}`])]

// Agendar una unidad. Si no se pasa unidad, permite elegir entre sugerencias o cualquier ramo/unidad.
export function AgendarModal({ unidadId: inicial, fecha: fechaIni = hoy(), onClose }) {
  const data = useStore()
  const sug = sugerencias(data, { max: 5 })
  const [unidadId, setUnidadId] = useState(inicial ?? sug[0]?.u.id ?? unidades[0].id)
  const u = unidades.find((x) => x.id === unidadId)
  const [ramoSel, setRamoSel] = useState(u.ramoId)
  const [actividad, setActividad] = useState(actividadSugerida(unidadId, data.sesiones))
  const [fecha, setFecha] = useState(fechaIni)
  const [duracion, setDuracion] = useState(minutos(u.duracion))

  const elegir = (id) => {
    const nu = unidades.find((x) => x.id === id)
    setUnidadId(id); setRamoSel(nu.ramoId)
    setActividad(actividadSugerida(id, data.sesiones)); setDuracion(minutos(nu.duracion))
  }
  const guardar = () => { agregarSesion({ fecha, unidadId, actividad, duracion: Number(duracion) }); onClose() }

  return (
    <Modal titulo="📅 Agendar sesión" onClose={onClose}>
      {!inicial && sug.length > 0 && (
        <>
          <label>Sugeridas</label>
          <div className="mini-sug">
            {sug.map(({ u: s, r }) => (
              <button key={s.id} className={s.id === unidadId ? 'sel' : ''} style={{ '--c': areaDeRamo(r.id).color }} onClick={() => elegir(s.id)}>
                {r.icono} {s.titulo}
              </button>
            ))}
          </div>
        </>
      )}
      {!inicial && (
        <div className="fila2">
          <div>
            <label>Ramo</label>
            <select value={ramoSel} onChange={(e) => { setRamoSel(e.target.value); elegir(unidades.find((x) => x.ramoId === e.target.value).id) }}>
              {ramos.map((r) => <option key={r.id} value={r.id}>{r.icono} {r.nombre}</option>)}
            </select>
          </div>
          <div>
            <label>Unidad</label>
            <select value={unidadId} onChange={(e) => elegir(e.target.value)}>
              {unidades.filter((x) => x.ramoId === ramoSel).map((x) => <option key={x.id} value={x.id}>{x.orden}. {x.titulo}</option>)}
            </select>
          </div>
        </div>
      )}
      {inicial && <p className="modal-unidad">{ramoDe(unidadId).icono} {u.titulo}</p>}
      <label>Actividad</label>
      <select value={actividad} onChange={(e) => setActividad(e.target.value === 'clase' ? 'clase' : Number(e.target.value))}>
        {opcionesActividad(u).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <div className="fila2">
        <div><label>Fecha</label><input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} /></div>
        <div><label>Minutos</label><input type="number" min="5" step="5" value={duracion} onChange={(e) => setDuracion(e.target.value)} /></div>
      </div>
      <button className="btn ancho" onClick={guardar}>Agendar</button>
    </Modal>
  )
}

// Registrar el resultado de una sesión realizada
export function ResultadoModal({ sesion, onClose }) {
  const u = unidades.find((x) => x.id === sesion.unidadId)
  const [estado, setEstado] = useState('practica')
  const [nota, setNota] = useState('')
  const guardar = () => { completarSesion(sesion.id, estado, nota.trim()); onClose() }
  return (
    <Modal titulo="✅ ¿Cómo le fue?" onClose={onClose}>
      <p className="modal-unidad">{u.titulo} · {nombreActividad(u, sesion.actividad)}</p>
      <label>Qué observar</label>
      <ul className="check compacto">{u.evaluacion.map((x) => <li key={x}>{x}</li>)}</ul>
      <label>Resultado</label>
      <div className="estados">
        {['dominado', 'practica', 'ayuda'].map((k) => (
          <button key={k} className={estado === k ? 'sel' : ''} style={{ '--c': estados[k].color }} onClick={() => setEstado(k)}>
            {estados[k].emoji} {estados[k].label}
          </button>
        ))}
      </div>
      <label>Observación (opcional)</label>
      <textarea rows={3} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Qué logró, qué le costó…" />
      <button className="btn ancho" onClick={guardar}>Guardar resultado</button>
    </Modal>
  )
}

// Tarjeta de sesión con acciones
export function SesionCard({ s, compacta }) {
  const [modal, setModal] = useState(null)
  const u = unidades.find((x) => x.id === s.unidadId)
  if (!u) return null
  const r = ramoDe(u.id)
  const a = areaDeRamo(r.id)
  const atrasada = s.estado === 'planificada' && s.fecha < hoy()
  return (
    <div className={`sesion ${s.estado} ${atrasada ? 'atrasada' : ''}`} style={{ '--c': a.color }}>
      <a href={`#/unidad/${u.id}`} className="sesion-info">
        <small>{r.icono} {r.nombre}{!compacta && ` · ${s.duracion} min`}</small>
        <b>{u.titulo}</b>
        {!compacta && <small>{nombreActividad(u, s.actividad)}</small>}
      </a>
      {s.estado === 'planificada' ? (
        <div className="sesion-acc">
          <button title="Marcar realizada" onClick={() => setModal('ok')}>✓</button>
          <button title="Pasar a mañana" onClick={() => posponer(s.id, sumarDias(s.fecha < hoy() ? hoy() : s.fecha, 1))}>↷</button>
          <button title="Quitar" onClick={() => confirm('¿Quitar esta sesión?') && eliminarSesion(s.id)}>✕</button>
        </div>
      ) : (
        <span className="hecha">✓</span>
      )}
      {modal === 'ok' && <ResultadoModal sesion={s} onClose={() => setModal(null)} />}
    </div>
  )
}

export const etiquetaFecha = (f) => (f === hoy() ? 'Hoy' : f === sumarDias(hoy(), 1) ? 'Mañana' : bonita(f))
