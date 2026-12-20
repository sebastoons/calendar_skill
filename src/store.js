import { useEffect, useState } from 'react'
import { areas, ramos, unidades } from './data/curriculum.js'
import { hoy, sumarDias, trimestreActual, minutos } from './fechas.js'

const KEY = 'lifeskills:v2'
const configBase = { porSemana: 3, dias: [1, 3, 5] } // días: 0=Dom … 6=Sáb
const vacio = { progreso: {}, sesiones: [], config: configBase }
// progreso[unidadId] = { estado, notas, historial: [{ fecha, estado, nota? }] }
// sesiones = [{ id, fecha, unidadId, actividad, duracion, estado: planificada|realizada|pospuesta, nota }]

function cargar() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return { ...vacio, ...d, config: { ...configBase, ...d.config } }
  } catch {
    return vacio
  }
}

let S = cargar()
const oyentes = new Set()

function guardar(cambios) {
  S = { ...S, ...cambios }
  localStorage.setItem(KEY, JSON.stringify(S))
  oyentes.forEach((fn) => fn(S))
}

export function useStore() {
  const [data, setData] = useState(S)
  useEffect(() => {
    oyentes.add(setData)
    return () => oyentes.delete(setData)
  }, [])
  return data
}

// ---- Progreso ----
export const getUnidad = (id) => S.progreso[id] ?? { estado: 'pendiente', notas: '', historial: [] }

export function setEstado(id, estado, nota = '', forzar = false) {
  const u = getUnidad(id)
  if (u.estado === estado && !forzar) return
  const historial = [...u.historial, { fecha: new Date().toISOString(), estado, ...(nota && { nota }) }]
  guardar({ progreso: { ...S.progreso, [id]: { ...u, estado, historial } } })
}

export function setNotas(id, notas) {
  guardar({ progreso: { ...S.progreso, [id]: { ...getUnidad(id), notas } } })
}

// ---- Sesiones ----
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

export function agregarSesion({ fecha, unidadId, actividad = 0, duracion }) {
  const u = unidades.find((x) => x.id === unidadId)
  const s = { id: nuevoId(), fecha, unidadId, actividad, duracion: duracion ?? minutos(u?.duracion), estado: 'planificada', nota: '' }
  guardar({ sesiones: [...S.sesiones, s] })
  return s
}

export const actualizarSesion = (id, cambios) =>
  guardar({ sesiones: S.sesiones.map((s) => (s.id === id ? { ...s, ...cambios } : s)) })

export const eliminarSesion = (id) => guardar({ sesiones: S.sesiones.filter((s) => s.id !== id) })

export function completarSesion(id, estadoUnidad, nota) {
  const s = S.sesiones.find((x) => x.id === id)
  actualizarSesion(id, { estado: 'realizada', nota })
  setEstado(s.unidadId, estadoUnidad, nota, true)
}

export const posponer = (id, fecha) => actualizarSesion(id, { fecha, estado: 'planificada' })

export const setConfig = (c) => guardar({ config: { ...S.config, ...c } })

// ---- Respaldo ----
export const exportar = () =>
  JSON.stringify({ app: 'lifeskills', version: 3, fecha: new Date().toISOString(), progreso: S.progreso, sesiones: S.sesiones, config: S.config }, null, 2)

export function importar(texto) {
  const d = JSON.parse(texto)
  if (d.app !== 'lifeskills' || typeof d.progreso !== 'object') throw new Error('Archivo no válido')
  guardar({ progreso: d.progreso, sesiones: d.sesiones ?? [], config: { ...configBase, ...d.config } })
}

export const reiniciar = () => guardar(vacio)

// ---- Cálculos ----
const peso = { pendiente: 0, ayuda: 0.25, practica: 0.5, dominado: 1 }

export function resumen(lista, progreso) {
  const c = { pendiente: 0, practica: 0, dominado: 0, ayuda: 0 }
  let puntos = 0
  for (const u of lista) {
    const e = progreso[u.id]?.estado ?? 'pendiente'
    c[e]++
    puntos += peso[e]
  }
  return { ...c, total: lista.length, pct: lista.length ? Math.round((puntos / lista.length) * 100) : 0 }
}

export const ramoDe = (unidadId) => ramos.find((r) => r.id === unidades.find((u) => u.id === unidadId)?.ramoId)
export const unidadesDeRamo = (ramoId) => unidades.filter((u) => u.ramoId === ramoId)
export const unidadesDeArea = (areaId) => unidades.filter((u) => ramos.find((r) => r.id === u.ramoId).areaId === areaId)
export const areaDeRamo = (ramoId) => areas.find((a) => a.id === ramos.find((r) => r.id === ramoId)?.areaId)
export const nombreActividad = (u, a) => (a === 'clase' ? 'Clase guiada' : u.actividades[a]?.titulo ?? 'Actividad')

// Actividad aún no realizada para una unidad (alterna entre las 2 sugeridas)
export function actividadSugerida(unidadId, sesiones) {
  const hechas = sesiones.filter((s) => s.unidadId === unidadId && s.estado === 'realizada').length
  return hechas === 0 ? 'clase' : (hechas - 1) % 2
}

/**
 * Recomendador. Reglas, en orden:
 * 1. Unidades marcadas "necesita ayuda" → refuerzo.
 * 2. Unidades "practicando" → otra práctica.
 * 3. Siguiente unidad de cada ramo (respeta la secuencia 1→4), priorizando el
 *    trimestre actual y los anteriores sin terminar.
 * Además: alterna áreas, evita lo ya agendado y, con poco tiempo, prefiere sesiones cortas.
 */
export function sugerencias({ progreso, sesiones }, { max = 3, tiempo = null, desde = hoy() } = {}) {
  const est = (u) => progreso[u.id]?.estado ?? 'pendiente'
  const agendadas = new Set(sesiones.filter((s) => s.estado === 'planificada' && s.fecha >= hoy()).map((s) => s.unidadId))
  const tri = trimestreActual(desde)
  const candidatos = []

  for (const r of ramos) {
    const u = unidadesDeRamo(r.id).find((x) => est(x) !== 'dominado')
    if (!u || agendadas.has(u.id)) continue
    const e = est(u)
    let puntaje = 0
    let motivo
    if (e === 'ayuda') { puntaje = 100; motivo = 'Necesita ayuda: conviene reforzar antes de avanzar' }
    else if (e === 'practica') { puntaje = 80; motivo = 'En práctica: una sesión más para dominarla' }
    else if (r.trimestre < tri) { puntaje = 60; motivo = `Pendiente del trimestre ${r.trimestre}` }
    else if (r.trimestre === tri) { puntaje = 50; motivo = u.orden === 1 ? `Comenzar ${r.nombre}` : `Siguiente unidad de ${r.nombre}` }
    else { puntaje = 10 - r.trimestre; motivo = `Adelantar ${r.nombre} (trimestre ${r.trimestre})` }
    if (tiempo && minutos(u.duracion) > tiempo) puntaje -= 30
    candidatos.push({ u, r, puntaje, motivo, actividad: actividadSugerida(u.id, sesiones) })
  }

  candidatos.sort((a, b) => b.puntaje - a.puntaje || a.r.trimestre - b.r.trimestre || a.u.orden - b.u.orden)
  // Alternar áreas: primero uno por área, luego el resto
  const areasUsadas = new Set()
  const primero = candidatos.filter((c) => !areasUsadas.has(c.r.areaId) && areasUsadas.add(c.r.areaId))
  const orden = [...primero, ...candidatos.filter((c) => !primero.includes(c))]
  return orden.slice(0, max)
}

// Última sesión realizada y qué hacer a continuación
export function continuar({ progreso, sesiones }) {
  const ultima = [...sesiones].filter((s) => s.estado === 'realizada').sort((a, b) => b.fecha.localeCompare(a.fecha))[0]
  if (!ultima) return null
  const u = unidades.find((x) => x.id === ultima.unidadId)
  const e = progreso[u.id]?.estado ?? 'pendiente'
  const siguiente = e === 'dominado' ? unidadesDeRamo(u.ramoId)[u.orden] : u
  return { ultima, u, estado: e, siguiente }
}

// Propuesta de semana: N sesiones en los días preferidos a partir de una fecha
export function proponerSemana(data, lunes) {
  const { porSemana, dias } = data.config
  const fechas = []
  for (let i = 0; i < 7 && fechas.length < porSemana; i++) {
    const f = sumarDias(lunes, i)
    const dow = (i + 1) % 7
    if (dias.includes(dow) && f >= hoy()) fechas.push(f)
  }
  for (let i = 0; fechas.length < porSemana && i < 7; i++) {
    const f = sumarDias(lunes, i)
    if (f >= hoy() && !fechas.includes(f)) fechas.push(f)
  }
  const sug = sugerencias(data, { max: fechas.length, desde: lunes })
  return fechas.sort().map((fecha, i) => sug[i] && { fecha, unidadId: sug[i].u.id, actividad: sug[i].actividad }).filter(Boolean)
}
