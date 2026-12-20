import { useEffect, useState } from 'react'
import { areas, ramos, unidades } from './data/curriculum.js'

const KEY = 'lifeskills:v2'
const vacio = { progreso: {} } // progreso[unidadId] = { estado, notas, historial: [{ fecha, estado }] }

function cargar() {
  try {
    return { ...vacio, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return vacio
  }
}

let estadoGlobal = cargar()
const oyentes = new Set()

function guardar(nuevo) {
  estadoGlobal = nuevo
  localStorage.setItem(KEY, JSON.stringify(nuevo))
  oyentes.forEach((fn) => fn(nuevo))
}

export function useStore() {
  const [data, setData] = useState(estadoGlobal)
  useEffect(() => {
    oyentes.add(setData)
    return () => oyentes.delete(setData)
  }, [])
  return data
}

export const getUnidad = (id) => estadoGlobal.progreso[id] ?? { estado: 'pendiente', notas: '', historial: [] }

export function setEstado(id, estado) {
  const u = getUnidad(id)
  if (u.estado === estado) return
  const historial = [...u.historial, { fecha: new Date().toISOString(), estado }]
  guardar({ ...estadoGlobal, progreso: { ...estadoGlobal.progreso, [id]: { ...u, estado, historial } } })
}

export function setNotas(id, notas) {
  const u = getUnidad(id)
  guardar({ ...estadoGlobal, progreso: { ...estadoGlobal.progreso, [id]: { ...u, notas } } })
}

export function exportar() {
  return JSON.stringify({ app: 'lifeskills', version: 2, fecha: new Date().toISOString(), ...estadoGlobal }, null, 2)
}

export function importar(texto) {
  const d = JSON.parse(texto)
  if (d.app !== 'lifeskills' || typeof d.progreso !== 'object') throw new Error('Archivo no válido')
  guardar({ progreso: d.progreso })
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

export const unidadesDeRamo = (ramoId) => unidades.filter((u) => u.ramoId === ramoId)
export const unidadesDeArea = (areaId) => unidades.filter((u) => ramos.find((r) => r.id === u.ramoId).areaId === areaId)
export const areaDeRamo = (ramoId) => areas.find((a) => a.id === ramos.find((r) => r.id === ramoId)?.areaId)

// Sugerencias simples (Etapa 3 las amplía): primero refuerzos, luego la siguiente unidad
// de cada ramo del trimestre más bajo con trabajo pendiente, alternando áreas.
export function sugerencias(progreso, max = 3) {
  const est = (u) => progreso[u.id]?.estado ?? 'pendiente'
  const refuerzo = unidades.filter((u) => est(u) === 'ayuda').map((u) => ({ u, motivo: 'Necesita ayuda: conviene reforzar antes de avanzar' }))
  const siguientes = []
  for (const r of [...ramos].sort((a, b) => a.trimestre - b.trimestre)) {
    const u = unidadesDeRamo(r.id).find((x) => est(x) !== 'dominado')
    if (u && est(u) !== 'ayuda') siguientes.push({ u, r, motivo: est(u) === 'practica' ? 'En práctica: una sesión más para dominarla' : `Siguiente unidad de ${r.nombre}` })
  }
  // alternar áreas
  const vistos = new Set()
  const variados = [...siguientes.filter((s) => !vistos.has(s.r.areaId) && vistos.add(s.r.areaId)), ...siguientes]
  const out = []
  for (const s of [...refuerzo, ...variados]) {
    if (!out.some((o) => o.u.id === s.u.id)) out.push(s)
    if (out.length >= max) break
  }
  return out
}
