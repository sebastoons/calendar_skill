import { useEffect, useState } from 'react'
import { ramos, unidades, estados } from '../data/curriculum.js'
import { useStore, agregarSesion, completarSesion, posponer, eliminarSesion, areaDeRamo, ramoDe, nombreActividad, sugerencias, actividadSugerida } from '../store.js'
import { hoy, sumarDias, bonita, minutos } from '../fechas.js'
import Icon, { Ficha } from './Icon.jsx'
import { toast } from './ui.jsx'

export function Modal({ titulo, icono, onClose, children }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.classList.add('sin-scroll')
    return () => { document.removeEventListener('keydown', esc); document.body.classList.remove('sin-scroll') }
  }, [onClose])
  return (
    <div className="modal-fondo" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-asa" />
        <div className="modal-head">
          <h2>{icono && <Icon n={icono} size={20} />}{titulo}</h2>
          <button className="x" onClick={onClose} aria-label="Cerrar"><Icon n="x" size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

const opcionesActividad = (u) => [['clase', 'Clase guiada'], ...u.actividades.map((a, i) => [i, a.titulo])]

// Agendar una unidad. Si no se pasa unidad, permite elegir entre sugerencias o cualquier ramo/unidad.
export function AgendarModal({ unidadId: inicial, fecha: fechaIni = hoy(), onClose }) {
  const data = useStore()
  const sug = sugerencias(data, { max: 4 })
  const [unidadId, setUnidadId] = useState(inicial ?? sug[0]?.u.id ?? unidades[0].id)
  const u = unidades.find((x) => x.id === unidadId)
  const [ramoSel, setRamoSel] = useState(u.ramoId)
  const [otra, setOtra] = useState(false)
  const [actividad, setActividad] = useState(actividadSugerida(unidadId, data.sesiones))
  const [fecha, setFecha] = useState(fechaIni)
  const [duracion, setDuracion] = useState(minutos(u.duracion))
  const r = ramoDe(unidadId)

  const elegir = (id) => {
    const nu = unidades.find((x) => x.id === id)
    setUnidadId(id); setRamoSel(nu.ramoId)
    setActividad(actividadSugerida(id, data.sesiones)); setDuracion(minutos(nu.duracion))
  }
  const guardar = () => {
    agregarSesion({ fecha, unidadId, actividad, duracion: Number(duracion) })
    toast(`Agendada para ${etiquetaFecha(fecha).toLowerCase()}`); onClose()
  }
  const rapidas = [[hoy(), 'Hoy'], [sumarDias(hoy(), 1), 'Mañana'], [sumarDias(hoy(), 2), bonita(sumarDias(hoy(), 2))]]

  return (
    <Modal titulo="Agendar sesión" icono="calendario" onClose={onClose}>
      {!inicial && !otra && sug.length > 0 && (
        <>
          <label>¿Qué trabajamos?</label>
          <div className="mini-sug">
            {sug.map(({ u: s, r: rr }) => (
              <button key={s.id} className={s.id === unidadId ? 'sel' : ''} style={{ '--c': areaDeRamo(rr.id).color }} onClick={() => elegir(s.id)}>
                <Ficha x={rr} color={areaDeRamo(rr.id).color} size="sm" />
                <span><small>{rr.nombre} · U{s.orden}</small><b>{s.titulo}</b></span>
                {s.id === unidadId && <Icon n="check" size={18} className="ok-ico" />}
              </button>
            ))}
          </div>
          <button className="link" onClick={() => setOtra(true)}>Elegir otra unidad</button>
        </>
      )}
      {!inicial && (otra || sug.length === 0) && (
        <div className="fila2">
          <div>
            <label>Ramo</label>
            <select value={ramoSel} onChange={(e) => { setRamoSel(e.target.value); elegir(unidades.find((x) => x.ramoId === e.target.value).id) }}>
              {ramos.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}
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
      {inicial && (
        <div className="modal-unidad" style={{ '--c': areaDeRamo(r.id).color }}>
          <Ficha x={r} color={areaDeRamo(r.id).color} size="sm" /><span><small>{r.nombre}</small><b>{u.titulo}</b></span>
        </div>
      )}
      <label>Actividad</label>
      <div className="segmentos">
        {opcionesActividad(u).map(([v, l]) => (
          <button key={v} className={actividad === v ? 'sel' : ''} onClick={() => setActividad(v)}>{l}</button>
        ))}
      </div>
      <label>Día</label>
      <div className="segmentos">
        {rapidas.map(([f, l]) => <button key={f} className={fecha === f ? 'sel' : ''} onClick={() => setFecha(f)}>{l}</button>)}
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} aria-label="Otra fecha" />
      </div>
      <label>Duración</label>
      <div className="segmentos">
        {[15, 20, 30, 45, 60].map((m) => <button key={m} className={Number(duracion) === m ? 'sel' : ''} onClick={() => setDuracion(m)}>{m} min</button>)}
      </div>
      <button className="btn ancho" onClick={guardar}><Icon n="check" size={18} /> Agendar</button>
    </Modal>
  )
}

const opcionesResultado = [
  ['dominado', 'check', 'Lo logró solo'],
  ['practica', 'deshacer', 'Necesita más práctica'],
  ['ayuda', 'alerta', 'Le costó, reforzar'],
]

// Registrar el resultado de una sesión realizada
export function ResultadoModal({ sesion, onClose }) {
  const u = unidades.find((x) => x.id === sesion.unidadId)
  const [estado, setEstado] = useState('practica')
  const [nota, setNota] = useState('')
  const guardar = () => { completarSesion(sesion.id, estado, nota.trim()); toast('Sesión registrada'); onClose() }
  return (
    <Modal titulo="¿Cómo le fue?" icono="evaluar" onClose={onClose}>
      <p className="modal-sub">{u.titulo} · {nombreActividad(u, sesion.actividad)}</p>
      <div className="resultado">
        {opcionesResultado.map(([k, ic, txt]) => (
          <button key={k} className={estado === k ? 'sel' : ''} style={{ '--c': estados[k].color }} onClick={() => setEstado(k)}>
            <Icon n={ic} size={22} /><b>{estados[k].label}</b><small>{txt}</small>
          </button>
        ))}
      </div>
      <details className="observar">
        <summary>Qué observar</summary>
        <ul className="check compacto">{u.evaluacion.map((x) => <li key={x}>{x}</li>)}</ul>
      </details>
      <label>Observación (opcional)</label>
      <textarea rows={2} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Qué logró, qué le costó…" />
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
  const quitar = () => {
    eliminarSesion(s.id)
    toast('Sesión quitada', { accion: 'Deshacer', onAccion: () => agregarSesion(s) })
  }
  const mover = () => {
    const nueva = sumarDias(s.fecha < hoy() ? hoy() : s.fecha, 1)
    posponer(s.id, nueva)
    toast(`Movida a ${etiquetaFecha(nueva).toLowerCase()}`)
  }
  return (
    <div className={`sesion ${s.estado} ${atrasada ? 'atrasada' : ''}`} style={{ '--c': a.color }}>
      <a href={`#/unidad/${u.id}`} className="sesion-info">
        <small>{r.nombre}{!compacta && ` · ${s.duracion} min`}</small>
        <b>{u.titulo}</b>
        {!compacta && <small>{nombreActividad(u, s.actividad)}</small>}
      </a>
      {s.estado === 'planificada' ? (
        <div className="sesion-acc">
          <button className="ok" title="Marcar realizada" aria-label="Marcar realizada" onClick={() => setModal('ok')}><Icon n="check" size={16} /></button>
          <button title="Pasar al día siguiente" aria-label="Pasar al día siguiente" onClick={mover}><Icon n="flecha" size={16} /></button>
          <button title="Quitar" aria-label="Quitar" onClick={quitar}><Icon n="x" size={16} /></button>
        </div>
      ) : (
        <span className="hecha" title="Realizada"><Icon n="check" size={16} /></span>
      )}
      {modal === 'ok' && <ResultadoModal sesion={s} onClose={() => setModal(null)} />}
    </div>
  )
}

export const etiquetaFecha = (f) => (f === hoy() ? 'Hoy' : f === sumarDias(hoy(), 1) ? 'Mañana' : bonita(f))
