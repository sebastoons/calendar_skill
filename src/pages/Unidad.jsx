import { useState } from 'react'
import { ramos, unidades, estados } from '../data/curriculum.js'
import { useStore, setEstado, setNotas, areaDeRamo } from '../store.js'
import { Link } from '../components/ui.jsx'
import { AgendarModal } from '../components/sesiones.jsx'

const pasos = [
  ['inicio', '1. Inicio', 'Activar y motivar'],
  ['explica', '2. Explicación', 'Idea clave en simple'],
  ['practica', '3. Práctica guiada', 'Lo hacen juntos'],
  ['reto', '4. Reto', 'Lo hace solo'],
  ['cierre', '5. Cierre', 'Reflexión'],
]

export default function Unidad({ id }) {
  const { progreso } = useStore()
  const u = unidades.find((x) => x.id === id)
  const [tab, setTab] = useState('clase')
  const [agendar, setAgendar] = useState(false)
  if (!u) return <p>Unidad no encontrada. <Link to="/plan">Volver</Link></p>
  const r = ramos.find((x) => x.id === u.ramoId)
  const a = areaDeRamo(u.ramoId)
  const p = progreso[id] ?? { estado: 'pendiente', notas: '', historial: [] }
  const hermanas = unidades.filter((x) => x.ramoId === u.ramoId)
  const sig = hermanas[u.orden]

  return (
    <div style={{ '--c': a.color }}>
      <Link to={`/ramo/${r.id}`} className="volver">← {r.icono} {r.nombre}</Link>
      <header className="titulo">
        <small>Unidad {u.orden} de {hermanas.length} · ⏱ {u.duracion}</small>
        <h1>{u.titulo}</h1>
        <p className="objetivo">🎯 {u.objetivo}</p>
        <button className="btn agendar-btn" onClick={() => setAgendar(true)}>📅 Agendar esta unidad</button>
      </header>
      {agendar && <AgendarModal unidadId={id} onClose={() => setAgendar(false)} />}

      <div className="card estado-box">
        <small>Resultado de la observación</small>
        <div className="estados">
          {Object.entries(estados).map(([k, e]) => (
            <button key={k} className={p.estado === k ? 'sel' : ''} style={{ '--c': e.color }} onClick={() => setEstado(id, k)}>
              {e.emoji} {e.label}
            </button>
          ))}
        </div>
      </div>

      {u.seguridad && <div className="aviso">⚠️ {u.seguridad}</div>}

      <div className="tabs">
        {[['clase', '📖 Clase guiada'], ['act', '🎲 Actividades'], ['eval', '✅ Evaluación'], ['notas', '📝 Notas']].map(([k, l]) => (
          <button key={k} className={tab === k ? 'sel' : ''} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === 'clase' && (
        <div className="card">
          <h3>Materiales</h3>
          <ul className="tags">{u.materiales.map((m) => <li key={m}>{m}</li>)}</ul>
          <div className="pasos">
            {pasos.map(([k, t, s]) => (
              <div key={k} className="paso">
                <b>{t}</b><small>{s}</small>
                <p>{u.clase[k]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'act' && (
        <>
          <div className="grid dos">
            {u.actividades.map((x, i) => (
              <div key={x.titulo} className="card actividad">
                <small>Actividad sugerida {i + 1}</small>
                <h3>{x.titulo}</h3>
                <p>{x.desc}</p>
              </div>
            ))}
          </div>
          <div className="card">
            <h3>💡 Otras ideas</h3>
            <ul className="ideas">{u.ideas.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </>
      )}

      {tab === 'eval' && (
        <div className="card">
          <h3>Qué observar</h3>
          <ul className="check">{u.evaluacion.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="ayuda-txt">🟢 Dominado: lo hace solo · 🟡 Practicando: con ayuda · 🔴 Necesita ayuda: aún no lo logra</p>
        </div>
      )}

      {tab === 'notas' && (
        <div className="card">
          <h3>Observaciones</h3>
          <Notas key={id} id={id} valor={p.notas} />
          <h3>Historial</h3>
          {p.historial.length === 0 && <p className="vacio">Sin registros aún.</p>}
          <ul className="historial">
            {[...p.historial].reverse().map((h, i) => (
              <li key={i}>{new Date(h.fecha).toLocaleDateString('es-CL')} — {estados[h.estado].emoji} {estados[h.estado].label}{h.nota && <em> — {h.nota}</em>}</li>
            ))}
          </ul>
        </div>
      )}

      {sig && <Link to={`/unidad/${sig.id}`} className="card siguiente-link">Siguiente: Unidad {sig.orden} · {sig.titulo} →</Link>}
    </div>
  )
}

function Notas({ id, valor }) {
  const [txt, setTxt] = useState(valor)
  return (
    <textarea rows={5} value={txt} placeholder="Qué logró, qué le costó, qué repetir…"
      onChange={(e) => setTxt(e.target.value)} onBlur={() => setNotas(id, txt)} />
  )
}
