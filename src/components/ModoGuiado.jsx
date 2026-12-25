import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import confetti from 'canvas-confetti'
import { estados } from '../data/curriculum.js'
import { useStore, setEstado, completarSesion } from '../store.js'
import { PASOS, normClase } from '../data/clase.js'
import { hoy } from '../fechas.js'
import { toast } from './ui.jsx'
import Icon from './Icon.jsx'

const resultados = [
  ['dominado', 'check', 'Lo logró solo'],
  ['practica', 'deshacer', 'Necesita más práctica'],
  ['ayuda', 'alerta', 'Le costó, hay que reforzar'],
]
const mmss = (v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`

// Clase a pantalla completa: preparar → 5 pasos (con cronómetro) → cómo le fue
export default function ModoGuiado({ u, onClose }) {
  const { sesiones } = useStore()
  const c = normClase(u.clase)
  const fin = PASOS.length + 1
  const [i, setI] = useState(0)
  const [listos, setListos] = useState({})
  const [seg, setSeg] = useState(null)
  const [corre, setCorre] = useState(false)
  const [nota, setNota] = useState('')
  const toque = useRef(null)
  const paso = i > 0 && i < fin ? PASOS[i - 1] : null
  const x = paso ? c[paso[0]] : null

  const ir = (n) => {
    const m = Math.min(fin, Math.max(0, n))
    const min = m > 0 && m < fin ? c[PASOS[m - 1][0]].min : null
    setI(m); setCorre(false); setSeg(typeof min === 'number' ? min * 60 : null)
  }

  useEffect(() => {
    if (!corre) return
    const id = setInterval(() => setSeg((v) => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [corre])
  useEffect(() => { if (corre && seg === 0) { setCorre(false); navigator.vibrate?.([200, 100, 200]) } }, [seg, corre])

  // Sin scroll de fondo y con la pantalla encendida durante la clase
  useEffect(() => {
    document.body.classList.add('sin-scroll')
    let lock
    const pedir = () => navigator.wakeLock?.request('screen').then((l) => { lock = l }).catch(() => {})
    pedir()
    document.addEventListener('visibilitychange', pedir)
    return () => { document.body.classList.remove('sin-scroll'); document.removeEventListener('visibilitychange', pedir); lock?.release() }
  }, [])

  const terminar = (estado) => {
    const s = sesiones.find((s) => s.unidadId === u.id && s.estado === 'planificada' && s.fecha <= hoy())
    if (s) completarSesion(s.id, estado, nota.trim())
    else setEstado(u.id, estado, nota.trim(), true)
    if (estado === 'dominado') confetti({ particleCount: 140, spread: 90, origin: { y: 0.7 }, zIndex: 999, disableForReducedMotion: true })
    toast(`Guardado: ${estados[estado].label}`)
    onClose()
  }

  const inicioToque = (e) => { toque.current = [e.touches[0].clientX, e.touches[0].clientY] }
  const finToque = (e) => {
    if (!toque.current) return
    const dx = e.changedTouches[0].clientX - toque.current[0]
    const dy = e.changedTouches[0].clientY - toque.current[1]
    toque.current = null
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) ir(i + (dx < 0 ? 1 : -1))
  }

  return createPortal(
    <div className="guiado" style={{ '--c': 'var(--acento)' }} role="dialog" aria-label={`Clase: ${u.titulo}`}>
      <div className="guiado-top">
        <button className="x" onClick={onClose} aria-label="Cerrar"><Icon n="x" size={18} /></button>
        <small>{u.titulo}</small>
        <span className="guiado-n">{paso ? `${i}/${PASOS.length}` : ''}</span>
      </div>
      <div className="guiado-barra">
        {PASOS.map(([k], j) => <button key={k} aria-label={`Ir al paso ${j + 1}`} className={j < i ? 'on' : ''} onClick={() => ir(j + 1)} />)}
      </div>

      <div key={i} className="guiado-cuerpo" onTouchStart={inicioToque} onTouchEnd={finToque}>
        {i === 0 && (
          <>
            <small className="sobre">Antes de empezar</small>
            <h2>Prepara todo</h2>
            {c.prep && <p className="guiado-prep">{c.prep}</p>}
            {u.seguridad && <div className="aviso"><Icon n="alerta" size={18} /><span>{u.seguridad}</span></div>}
            <span className="paso-et">Toca lo que ya tienes</span>
            <ul className="listos">
              {u.materiales.map((m) => (
                <li key={m}>
                  <button className={listos[m] ? 'on' : ''} aria-pressed={!!listos[m]} onClick={() => setListos({ ...listos, [m]: !listos[m] })}>
                    <span>{listos[m] && <Icon n="check" size={14} />}</span>{m}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {paso && (
          <>
            <small className="sobre">{paso[2]}</small>
            <h2>{paso[1]}</h2>
            {seg !== null && (
              <button className={`crono ${seg === 0 ? 'fin' : ''}`} onClick={() => (seg === 0 ? ir(i) : setCorre(!corre))}>
                <Icon n={corre ? 'reloj' : 'jugar'} size={16} /> {mmss(seg)} {seg === 0 ? '· ¡tiempo!' : corre ? '· pausar' : '· iniciar'}
              </button>
            )}
            {x.decir && <div className="paso-decir"><span className="paso-et">Dile</span><p>“{x.decir}”</p></div>}
            {x.hacer && <div className="paso-bloque"><span className="paso-et">Qué hacer</span><p>{x.hacer}</p></div>}
            {x.espera && <div className="paso-espera"><Icon n="objetivo" size={16} /><p><b>Fíjate en: </b>{x.espera}</p></div>}
          </>
        )}

        {i === fin && (
          <>
            <small className="sobre">Clase terminada</small>
            <h2>¿Cómo le fue?</h2>
            <label>Observación (opcional)</label>
            <textarea rows={2} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Qué logró, qué le costó…" />
            <div className="fin-op">
              {resultados.map(([k, ic, t]) => (
                <button key={k} style={{ '--c': estados[k].color }} onClick={() => terminar(k)}>
                  <Icon n={ic} size={22} /><span><b>{estados[k].label}</b><small>{t}</small></span>
                </button>
              ))}
            </div>
            <span className="paso-et">Para decidir, observa</span>
            <ul className="check compacto">{u.evaluacion.map((e) => <li key={e}>{e}</li>)}</ul>
          </>
        )}
      </div>

      <div className="guiado-pie">
        <button className="btn sec" disabled={i === 0} onClick={() => ir(i - 1)}><Icon n="izq" size={18} /> Atrás</button>
        {i < fin
          ? <button className="btn" onClick={() => ir(i + 1)}>{i === 0 ? 'Comenzar' : i === PASOS.length ? 'Terminar' : 'Siguiente'} <Icon n="der" size={18} /></button>
          : <button className="btn sec" onClick={onClose}>Salir sin guardar</button>}
      </div>
    </div>,
    document.body,
  )
}
