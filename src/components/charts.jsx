import { useState } from 'react'

const W = 600
const H = 200
const M = { t: 16, r: 44, b: 26, l: 34 }

// Tabla accesible para cada gráfico
export const Tabla = ({ cols, filas }) => (
  <details className="tabla-datos">
    <summary>Ver tabla</summary>
    <table>
      <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{filas.map((f, i) => <tr key={i}>{f.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody>
    </table>
  </details>
)

const Tip = ({ x, y, children }) => (
  <div className="tip" style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>{children}</div>
)

function ejes(max, pasos = 4) {
  return Array.from({ length: pasos + 1 }, (_, i) => (max / pasos) * i)
}

// Línea de una sola serie con crosshair y tooltip
export function Linea({ data, color, max = 100, sufijo = '%' }) {
  const [hover, setHover] = useState(null)
  const iw = W - M.l - M.r
  const ih = H - M.t - M.b
  const x = (i) => M.l + (data.length === 1 ? iw / 2 : (iw * i) / (data.length - 1))
  const y = (v) => M.t + ih - (v / max) * ih
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.value)}`).join(' ')
  const ult = data.length - 1
  const h = hover ?? null
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} onMouseLeave={() => setHover(null)}>
        {ejes(max).map((v) => (
          <g key={v}>
            <line x1={M.l} x2={W - M.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={M.l - 6} y={y(v) + 4} className="eje" textAnchor="end">{Math.round(v)}</text>
          </g>
        ))}
        {data.map((d, i) => (i % 2 === ult % 2 || data.length < 8) && (
          <text key={i} x={x(i)} y={H - 6} className="eje" textAnchor="middle">{d.label}</text>
        ))}
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {h !== null && <line x1={x(h)} x2={x(h)} y1={M.t} y2={M.t + ih} className="cross" />}
        <circle cx={x(ult)} cy={y(data[ult].value)} r="4" fill={color} stroke="#fff" strokeWidth="2" />
        <text x={x(ult) + 8} y={y(data[ult].value) + 4} className="valor">{data[ult].value.toLocaleString("es-CL")}{sufijo}</text>
        {h !== null && <circle cx={x(h)} cy={y(data[h].value)} r="5" fill={color} stroke="#fff" strokeWidth="2" />}
        {data.map((d, i) => (
          <rect key={i} x={x(i) - iw / data.length / 2} y={M.t} width={iw / data.length} height={ih} fill="transparent"
            onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)} />
        ))}
      </svg>
      {h !== null && <Tip x={x(h)} y={y(data[h].value)}><b>{data[h].value.toLocaleString("es-CL")}{sufijo}</b><span>{data[h].tip ?? data[h].label}</span></Tip>}
    </div>
  )
}

// Barras verticales de una sola serie con tooltip por barra
export function Barras({ data, color }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(4, ...data.map((d) => d.value))
  const iw = W - M.l - M.r
  const ih = H - M.t - M.b
  const bw = iw / data.length
  const ancho = Math.min(36, bw - 2)
  const y = (v) => M.t + ih - (v / max) * ih
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} onMouseLeave={() => setHover(null)}>
        {ejes(max, Math.min(4, max)).map((v) => (
          <g key={v}>
            <line x1={M.l} x2={W - M.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={M.l - 6} y={y(v) + 4} className="eje" textAnchor="end">{Math.round(v)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = M.l + bw * i + bw / 2
          const alto = Math.max(0, M.t + ih - y(d.value))
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)}>
              <rect x={M.l + bw * i} y={M.t} width={bw} height={ih} fill="transparent" />
              {alto > 0 && (
                <path d={`M${cx - ancho / 2},${M.t + ih} V${y(d.value) + 4} q0,-4 4,-4 H${cx + ancho / 2 - 4} q4,0 4,4 V${M.t + ih} Z`}
                  fill={color} opacity={hover === null || hover === i ? 1 : 0.55} />
              )}
              <text x={cx} y={H - 6} className="eje" textAnchor="middle">{d.label}</text>
            </g>
          )
        })}
      </svg>
      {hover !== null && <Tip x={M.l + bw * hover + bw / 2} y={y(data[hover].value)}><b>{data[hover].value}</b><span>{data[hover].tip}</span></Tip>}
    </div>
  )
}

// Barras horizontales rotuladas (una fila por categoría, identidad por texto + ícono)
export const BarrasH = ({ filas, max }) => {
  const m = max ?? Math.max(1, ...filas.map((f) => f.value))
  return (
    <div className="barras-h">
      {filas.map((f) => (
        <div key={f.label} className="bh-fila" title={`${f.label}: ${f.texto}`}>
          <span>{f.label}</span>
          <div className="bh-pista"><div style={{ width: `${(f.value / m) * 100}%`, background: f.color }} /></div>
          <b>{f.texto}</b>
        </div>
      ))}
    </div>
  )
}
