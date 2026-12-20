import { useState } from 'react'
import { ramos, unidades, estados } from '../data/curriculum.js'
import { useStore, setEstado, setNotas, areaDeRamo, guardarEvaluacion, estadoDesdeCriterios } from '../store.js'
import { Chip, Link, toast, Vacio } from '../components/ui.jsx'
import Icon from '../components/Icon.jsx'
import { AgendarModal } from '../components/sesiones.jsx'

const pasos = [
  ['inicio', 'Inicio', 'Activar y motivar'],
  ['explica', 'Explicación', 'Idea clave en simple'],
  ['practica', 'Práctica guiada', 'Lo hacen juntos'],
  ['reto', 'Reto', 'Lo hace solo'],
  ['cierre', 'Cierre', 'Reflexión'],
]

export default function Unidad({ id, tabInicial = 'clase' }) {
  const { progreso } = useStore()
  const u = unidades.find((x) => x.id === id)
  const [tab, setTab] = useState(tabInicial)
  const [agendar, setAgendar] = useState(false)
  if (!u) return <p>Unidad no encontrada. <Link to="/plan">Volver</Link></p>
  const r = ramos.find((x) => x.id === u.ramoId)
  const a = areaDeRamo(u.ramoId)
  const p = progreso[id] ?? { estado: 'pendiente', notas: '', historial: [] }
  const hermanas = unidades.filter((x) => x.ramoId === u.ramoId)
  const sig = hermanas[u.orden]

  return (
    <div style={{ '--c': a.color }}>
      <Link to={`/ramo/${r.id}`} className="volver"><Icon n="izq" size={16} /> {r.nombre}</Link>
      <header className="titulo">
        <small className="sobre">Unidad {u.orden} de {hermanas.length} · {u.duracion}</small>
        <h1>{u.titulo}</h1>
        <p className="objetivo"><Icon n="objetivo" size={18} /><span>{u.objetivo}</span></p>
        <button className="btn agendar-btn" onClick={() => setAgendar(true)}><Icon n="calendario" size={16} /> Agendar esta unidad</button>
      </header>
      {agendar && <AgendarModal unidadId={id} onClose={() => setAgendar(false)} />}

      <div className="card estado-box">
        <small>Estado actual</small>
        <div className="estados">
          {Object.entries(estados).map(([k, e]) => (
            <button key={k} className={p.estado === k ? 'sel' : ''} style={{ '--c': e.color }} onClick={() => { setEstado(id, k); toast(`Marcada como “${e.label}”`) }}>
              <i className="punto" />{e.label}
            </button>
          ))}
        </div>
      </div>

      {u.seguridad && <div className="aviso"><Icon n="alerta" size={18} /><span>{u.seguridad}</span></div>}

      <div className="tabs">
        {[['clase', 'Clase', 'libro'], ['act', 'Actividades', 'jugar'], ['eval', 'Evaluar', 'evaluar'], ['notas', 'Notas', 'notas']].map(([k, l, ic]) => (
          <button key={k} className={tab === k ? 'sel' : ''} onClick={() => setTab(k)}><Icon n={ic} size={16} />{l}</button>
        ))}
      </div>

      {tab === 'clase' && (
        <div className="card">
          <h3>Materiales</h3>
          <ul className="tags">{u.materiales.map((m) => <li key={m}>{m}</li>)}</ul>
          <div className="pasos">
            {pasos.map(([k, t, s], i) => (
              <div key={k} className="paso">
                <span className="paso-n">{i + 1}</span><b>{t}</b><small>{s}</small>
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
            <h3><Icon n="idea" size={18} /> Otras ideas</h3>
            <ul className="ideas">{u.ideas.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </>
      )}

      {tab === 'eval' && <Evaluar key={id} u={u} evaluaciones={p.evaluaciones ?? []} />}

      {tab === 'notas' && (
        <div className="card">
          <h3>Observaciones</h3>
          <Notas key={id} id={id} valor={p.notas} />
          <h3>Historial</h3>
          {p.historial.length === 0 && <Vacio>Sin registros aún.</Vacio>}
          <ul className="historial">
            {[...p.historial].reverse().map((h, i) => (
              <li key={i}>{new Date(h.fecha).toLocaleDateString('es-CL')} — {estados[h.estado].label}{h.nota && <em> — {h.nota}</em>}</li>
            ))}
          </ul>
        </div>
      )}

      {sig && <Link to={`/unidad/${sig.id}`} className="card siguiente-link"><span><small>Siguiente unidad</small><b>{sig.orden}. {sig.titulo}</b></span><Icon n="der" size={20} /></Link>}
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

const niveles = [[2, 'Logrado', '#16a34a'], [1, 'Con ayuda', '#eab308'], [0, 'Aún no', '#dc2626']]

function Evaluar({ u, evaluaciones }) {
  const [criterios, setCriterios] = useState(u.evaluacion.map(() => null))
  const [nota, setNota] = useState('')
  const [obs, setObs] = useState('')
  const [ok, setOk] = useState(false)
  const completos = criterios.every((c) => c !== null)
  const sugerido = completos ? estadoDesdeCriterios(criterios) : null
  const [estado, setEstadoSel] = useState(null)
  const final = estado ?? sugerido

  const guardar = () => {
    const n = parseFloat(String(nota).replace(',', '.'))
    guardarEvaluacion(u.id, { criterios, nota: n >= 1 && n <= 7 ? n : null, obs: obs.trim(), estado: final })
    setCriterios(u.evaluacion.map(() => null)); setNota(''); setObs(''); setEstadoSel(null); setOk(true); toast('Evaluación guardada')
  }

  return (
    <>
      <div className="card">
        <h3>Evaluar según lo observado</h3>
        <p className="ayuda-txt">Marca cada criterio mientras el niño realiza el reto. El estado se sugiere solo; puedes cambiarlo.</p>
        {u.evaluacion.map((c, i) => (
          <div key={c} className="criterio">
            <span>{c}</span>
            <div className="niveles">
              {niveles.map(([v, l, c]) => (
                <button key={v} style={{ '--c': c }} className={criterios[i] === v ? 'sel' : ''} onClick={() => { setOk(false); setCriterios(criterios.map((x, j) => (j === i ? v : x))) }}>{l}</button>
              ))}
            </div>
          </div>
        ))}
        <div className="fila2">
          <div>
            <label>Nota 1,0–7,0 (opcional)</label>
            <input type="text" inputMode="decimal" className="nota-input" value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ej: 6,5" />
          </div>
          <div>
            <label>Resultado</label>
            <select value={final ?? ''} disabled={!completos} onChange={(e) => setEstadoSel(e.target.value)}>
              {!completos && <option value="">Completa los criterios</option>}
              {['dominado', 'practica', 'ayuda'].map((k) => <option key={k} value={k}>{estados[k].label}{k === sugerido ? ' (sugerido)' : ''}</option>)}
            </select>
          </div>
        </div>
        <label>Observación</label>
        <textarea rows={3} value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Ej: lo hizo solo, le costó calcular el vuelto…" />
        <button className="btn ancho" disabled={!completos} onClick={guardar}>Guardar evaluación</button>
        {ok && <p className="msg ok">Evaluación guardada y estado actualizado.</p>}
      </div>
      {evaluaciones.length > 0 && (
        <div className="card">
          <h3>Evaluaciones anteriores</h3>
          {[...evaluaciones].reverse().map((e, i) => (
            <div key={i} className="ev-prev">
              <div><small>{new Date(e.fecha).toLocaleDateString('es-CL')}</small> <Chip estado={e.estado} /> {e.nota && <b>Nota {e.nota.toFixed(1).replace('.', ',')}</b>}</div>
              <ul className="crit-res">{u.evaluacion.map((c, j) => <li key={c}><i className="punto" style={{ background: ['#dc2626', '#eab308', '#16a34a'][e.criterios[j]] }} />{c}</li>)}</ul>
              {e.obs && <small className="nota">“{e.obs}”</small>}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
