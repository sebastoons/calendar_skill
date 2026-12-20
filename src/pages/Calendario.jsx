import { useState } from 'react'
import { useStore, proponerSemana, agregarSesion, posponer, setConfig, ramoDe, areaDeRamo } from '../store.js'
import { hoy, sumarDias, lunesDe, aFecha, iso, diasCortos, meses, bonita } from '../fechas.js'
import { AgendarModal, SesionCard, Modal } from '../components/sesiones.jsx'
import { unidades } from '../data/curriculum.js'

export default function Calendario() {
  const data = useStore()
  const { sesiones, config } = data
  const [vista, setVista] = useState('semana')
  const [lunes, setLunes] = useState(lunesDe(hoy()))
  const [mes, setMes] = useState(hoy().slice(0, 7))
  const [agendar, setAgendar] = useState(null)
  const [propuesta, setPropuesta] = useState(null)
  const [ajustes, setAjustes] = useState(false)

  const deDia = (f) => sesiones.filter((s) => s.fecha === f && s.estado !== 'pospuesta')
  const atrasadas = sesiones.filter((s) => s.estado === 'planificada' && s.fecha < hoy())
  const semana = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i))
  const enSemana = sesiones.filter((s) => s.fecha >= lunes && s.fecha <= semana[6])
  const hechas = enSemana.filter((s) => s.estado === 'realizada').length

  return (
    <>
      <header className="titulo cal-head">
        <div>
          <h1>Calendario</h1>
          <p>Flexible: si no alcanzas, la sesión se mueve. El avance se mide por lo aprendido, no por cumplir fechas.</p>
        </div>
        <div className="toggle">
          <button className={vista === 'semana' ? 'sel' : ''} onClick={() => setVista('semana')}>Semana</button>
          <button className={vista === 'mes' ? 'sel' : ''} onClick={() => setVista('mes')}>Mes</button>
        </div>
      </header>

      {atrasadas.length > 0 && (
        <div className="card pendientes">
          <div>
            <b>⏳ {atrasadas.length} {atrasadas.length === 1 ? 'sesión quedó' : 'sesiones quedaron'} pendiente{atrasadas.length > 1 && 's'}</b>
            <small>No pasa nada: reprográmalas cuando puedas.</small>
          </div>
          <button className="btn sec" onClick={() => atrasadas.forEach((s) => posponer(s.id, hoy()))}>Mover a hoy</button>
        </div>
      )}

      {vista === 'semana' ? (
        <>
          <div className="cal-nav">
            <button onClick={() => setLunes(sumarDias(lunes, -7))}>‹</button>
            <b>{bonita(lunes)} – {bonita(semana[6])}</b>
            <button onClick={() => setLunes(sumarDias(lunes, 7))}>›</button>
            {lunes !== lunesDe(hoy()) && <button className="link" onClick={() => setLunes(lunesDe(hoy()))}>Hoy</button>}
          </div>
          <div className="semana-acc">
            <small>{hechas} de {enSemana.length} sesiones realizadas esta semana · meta flexible: {config.porSemana}</small>
            <div className="botones">
              <button className="btn" onClick={() => setPropuesta(proponerSemana(data, lunes))}>✨ Planificar semana</button>
              <button className="btn sec" onClick={() => setAjustes(true)}>⚙️</button>
            </div>
          </div>
          <div className="semana">
            {semana.map((f, i) => (
              <div key={f} className={`dia ${f === hoy() ? 'hoy' : ''} ${f < hoy() ? 'pasado' : ''}`}>
                <div className="dia-head"><span>{diasCortos[i]}</span><b>{aFecha(f).getDate()}</b></div>
                {deDia(f).map((s) => <SesionCard key={s.id} s={s} />)}
                <button className="agregar" onClick={() => setAgendar(f)}>+ Agregar</button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <Mes mes={mes} setMes={setMes} sesiones={sesiones} onDia={(f) => { setLunes(lunesDe(f)); setVista('semana') }} />
      )}

      {agendar && <AgendarModal fecha={agendar} onClose={() => setAgendar(null)} />}
      {propuesta && <Propuesta items={propuesta} onClose={() => setPropuesta(null)} />}
      {ajustes && <AjustesSemana config={config} onClose={() => setAjustes(false)} />}
    </>
  )
}

function Mes({ mes, setMes, sesiones, onDia }) {
  const [y, m] = mes.split('-').map(Number)
  const primero = iso(new Date(y, m - 1, 1))
  const inicio = lunesDe(primero)
  const dias = Array.from({ length: 42 }, (_, i) => sumarDias(inicio, i))
  const mover = (n) => { const d = new Date(y, m - 1 + n, 1); setMes(iso(d).slice(0, 7)) }
  return (
    <>
      <div className="cal-nav">
        <button onClick={() => mover(-1)}>‹</button>
        <b>{meses[m - 1]} {y}</b>
        <button onClick={() => mover(1)}>›</button>
      </div>
      <div className="mes">
        {diasCortos.map((d) => <div key={d} className="mes-dow">{d}</div>)}
        {dias.map((f) => {
          const ses = sesiones.filter((s) => s.fecha === f && s.estado !== 'pospuesta')
          return (
            <button key={f} className={`mes-dia ${f.slice(0, 7) !== mes ? 'fuera' : ''} ${f === hoy() ? 'hoy' : ''}`} onClick={() => onDia(f)}>
              <span>{aFecha(f).getDate()}</span>
              <div className="mes-ses">
                {ses.slice(0, 3).map((s) => {
                  const r = ramoDe(s.unidadId)
                  return <i key={s.id} className={s.estado} style={{ '--c': areaDeRamo(r.id).color }}>{r.icono}<em>{r.nombre}</em></i>
                })}
                {ses.length > 3 && <small>+{ses.length - 3}</small>}
              </div>
            </button>
          )
        })}
      </div>
    </>
  )
}

function Propuesta({ items, onClose }) {
  const [sel, setSel] = useState(items.map(() => true))
  const confirmar = () => { items.forEach((it, i) => sel[i] && agregarSesion(it)); onClose() }
  return (
    <Modal titulo="✨ Propuesta para la semana" onClose={onClose}>
      {items.length === 0 ? <p>No quedan días disponibles esta semana. Prueba con la siguiente.</p> : (
        <>
          <p className="ayuda-txt">Basada en el progreso: refuerzos primero, luego la siguiente unidad de cada ramo, alternando áreas. Desmarca lo que no quieras.</p>
          {items.map((it, i) => {
            const u = unidades.find((x) => x.id === it.unidadId)
            const r = ramoDe(u.id)
            return (
              <label key={i} className="prop-item" style={{ '--c': areaDeRamo(r.id).color }}>
                <input type="checkbox" checked={sel[i]} onChange={() => setSel(sel.map((v, j) => (j === i ? !v : v)))} />
                <span><small>{bonita(it.fecha)} · {r.icono} {r.nombre}</small><b>{u.titulo}</b></span>
              </label>
            )
          })}
          <button className="btn ancho" onClick={confirmar}>Agregar al calendario</button>
        </>
      )}
    </Modal>
  )
}

const nombresDias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

function AjustesSemana({ config, onClose }) {
  const toggle = (d) => setConfig({ dias: config.dias.includes(d) ? config.dias.filter((x) => x !== d) : [...config.dias, d] })
  return (
    <Modal titulo="⚙️ Mi ritmo" onClose={onClose}>
      <label>Sesiones por semana (meta flexible)</label>
      <div className="estados">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} className={config.porSemana === n ? 'sel' : ''} style={{ '--c': '#4f46e5' }} onClick={() => setConfig({ porSemana: n })}>{n}</button>
        ))}
      </div>
      <label>Días preferidos</label>
      <div className="estados">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <button key={d} className={config.dias.includes(d) ? 'sel' : ''} style={{ '--c': '#4f46e5' }} onClick={() => toggle(d)}>{nombresDias[d]}</button>
        ))}
      </div>
      <button className="btn ancho" onClick={onClose}>Listo</button>
    </Modal>
  )
}
