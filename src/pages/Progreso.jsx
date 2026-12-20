import { useState } from 'react'
import { areas, estados, unidades, ramos } from '../data/curriculum.js'
import {
  useStore, resumen, unidadesDeArea, unidadesDeRamo, ramoDe, areaDeRamo, serieProgreso, sesionesPorSemana,
  minutosPorArea, promedioNotas, todasEvaluaciones, evaluacionesPendientes,
} from '../store.js'
import { hoy, lunesDe, aFecha } from '../fechas.js'
import { Linea, Barras, BarrasH, Tabla } from '../components/charts.jsx'
import { Chip, Link, Vacio } from '../components/ui.jsx'
import Icon, { Ficha } from '../components/Icon.jsx'

const corta = (d) => d.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })
const horas = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + ' min' : ''}` : `${m} min`)

export default function Progreso() {
  const [tab, setTab] = useState('resumen')
  return (
    <>
      <header className="titulo"><h1>Progreso</h1><p>Estadísticas, mapa de habilidades y evaluaciones.</p></header>
      <div className="tabs" style={{ '--c': 'var(--acento)' }}>
        {[['resumen', 'Resumen', 'grafico'], ['mapa', 'Mapa', 'mapa'], ['eval', 'Evaluaciones', 'evaluar']].map(([k, l, ic]) => (
          <button key={k} className={tab === k ? 'sel' : ''} onClick={() => setTab(k)}><Icon n={ic} size={16} />{l}</button>
        ))}
      </div>
      {tab === 'resumen' && <Resumen />}
      {tab === 'mapa' && <Mapa />}
      {tab === 'eval' && <Evaluaciones />}
    </>
  )
}

function Resumen() {
  const { progreso, sesiones } = useStore()
  const total = resumen(unidades, progreso)
  const serie = serieProgreso(progreso, 12).map((p) => ({ label: corta(p.fecha), value: p.pct, tip: `Semana al ${corta(p.fecha)}` }))
  const semanas = sesionesPorSemana(sesiones, 8, lunesDe(hoy())).map((s) => ({
    label: corta(aFecha(s.ini)), value: s.n, tip: `${s.n} sesiones · ${horas(s.min)} (semana del ${corta(aFecha(s.ini))})`,
  }))
  const minutos = minutosPorArea(sesiones)
  const totalMin = minutos.reduce((a, m) => a + m.min, 0)
  const notas = promedioNotas(progreso)
  const realizadas = sesiones.filter((s) => s.estado === 'realizada').length

  return (
    <>
      <section className="grid kpis">
        <div className="card kpi"><small>Progreso general</small><strong>{total.pct}%</strong></div>
        <div className="card kpi"><small>Unidades dominadas</small><strong>{total.dominado}<span className="de"> / {total.total}</span></strong></div>
        <div className="card kpi"><small>Sesiones realizadas</small><strong>{realizadas}</strong></div>
        <div className="card kpi"><small>Tiempo invertido</small><strong>{horas(totalMin)}</strong></div>
      </section>

      <section className="grid dos">
        <div className="card">
          <h2>Evolución del progreso</h2>
          <small>% general al cierre de cada semana (últimas 12)</small>
          <Linea data={serie} color="var(--acento)" />
          <Tabla cols={['Semana', 'Progreso']} filas={serie.map((s) => [s.label, `${s.value}%`])} />
        </div>
        <div className="card">
          <h2>Sesiones por semana</h2>
          <small>Sesiones realizadas (últimas 8 semanas)</small>
          <Barras data={semanas} color="var(--acento)" />
          <Tabla cols={['Semana', 'Sesiones']} filas={semanas.map((s) => [s.label, s.value])} />
        </div>
      </section>

      <section className="grid dos">
        <div className="card">
          <h2>Avance por área</h2>
          <BarrasH max={100} filas={areas.map((a) => {
            const s = resumen(unidadesDeArea(a.id), progreso)
            return { label: a.nombre, value: s.pct, color: a.color, texto: `${s.pct}%` }
          })} />
        </div>
        <div className="card">
          <h2>Tiempo por área</h2>
          {totalMin === 0 ? <Vacio>Aún no hay sesiones realizadas.</Vacio> : (
            <BarrasH filas={minutos.map(({ area, min }) => ({ label: area.nombre, value: min, color: area.color, texto: horas(min) }))} />
          )}
          <h2 className="mt">Nota promedio</h2>
          {notas.every((n) => !n.prom) ? <Vacio>Sin notas registradas (son opcionales).</Vacio> : (
            <BarrasH max={7} filas={notas.map(({ area, prom, n }) => ({ label: area.nombre, value: prom ?? 0, color: area.color, texto: prom ? `${prom.toFixed(1).replace('.', ',')} (${n})` : '—' }))} />
          )}
        </div>
      </section>
    </>
  )
}

function Mapa() {
  const { progreso } = useStore()
  return (
    <div className="card">
      <div className="leyenda">
        {Object.entries(estados).map(([k, e]) => <span key={k}><i style={{ background: e.color }} />{e.label}</span>)}
      </div>
      {areas.map((a) => (
        <div key={a.id} className="mapa-area">
          <h3 className="mapa-tit"><Ficha x={a} color={a.color} size="sm" /> {a.nombre}</h3>
          {a.ramos.map((r) => (
            <div key={r.id} className="mapa-fila">
              <Link to={`/ramo/${r.id}`} className="mapa-ramo">{r.nombre}</Link>
              <div className="mapa-celdas">
                {unidadesDeRamo(r.id).map((u) => {
                  const e = progreso[u.id]?.estado ?? 'pendiente'
                  return (
                    <Link key={u.id} to={`/unidad/${u.id}`} className="celda" style={{ background: estados[e].color }}>
                      <span>{u.orden}</span>
                      <em className="celda-tip">{u.titulo} · {estados[e].label}</em>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function Evaluaciones() {
  const data = useStore()
  const [area, setArea] = useState('todas')
  const evs = todasEvaluaciones(data.progreso).filter((e) => area === 'todas' || areaDeRamo(ramoDe(e.unidadId).id).id === area)
  const pendientes = evaluacionesPendientes(data)

  return (
    <>
      {pendientes.length > 0 && (
        <div className="card">
          <h2>Por evaluar ({pendientes.length})</h2>
          <small>Unidades trabajadas sin evaluación formal.</small>
          {pendientes.slice(0, 10).map((u) => (
            <Link key={u.id} to={`/unidad/${u.id}?eval`} className="fila-ref">
              <span>{u.titulo}</span>
              <span className="link">Evaluar <Icon n="der" size={14} /></span>
            </Link>
          ))}
        </div>
      )}
      <div className="card">
        <div className="sec-head">
          <h2>Historial de evaluaciones</h2>
          <select className="filtro" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="todas">Todas las áreas</option>
            {areas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
          </select>
        </div>
        {evs.length === 0 && <Vacio icono="evaluar">Aún no hay evaluaciones. Se registran desde la pestaña “Evaluar” de cada unidad.</Vacio>}
        {evs.map((e, i) => {
          const u = unidades.find((x) => x.id === e.unidadId)
          const r = ramos.find((x) => x.id === u.ramoId)
          const logrados = e.criterios.filter((c) => c === 2).length
          return (
            <Link key={i} to={`/unidad/${u.id}`} className="ev-fila" style={{ '--c': areaDeRamo(r.id).color }}>
              <div>
                <small>{new Date(e.fecha).toLocaleDateString('es-CL')} · {r.nombre}</small>
                <b>{u.titulo}</b>
                {e.obs && <small className="nota">“{e.obs}”</small>}
              </div>
              <div className="ev-res">
                <Chip estado={e.estado} />
                <small>{logrados}/{e.criterios.length} logrados{e.nota ? ` · Nota ${e.nota.toFixed(1).replace('.', ',')}` : ''}</small>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
