// Currículo LifeSkills — 3.º básico
import dinero from './areas/dinero.js'
import seguridad from './areas/seguridad.js'
import oficios from './areas/oficios.js'
import mente from './areas/mente.js'
import tecnologia from './areas/tecnologia.js'
import clases from './clases/index.js'

export const areasBase = [dinero, seguridad, oficios, mente, tecnologia]
for (const a of areasBase) for (const r of a.ramos) for (const u of r.unidades) if (clases[u.id]) u.clase = clases[u.id]

// Listas vivas: se reconstruyen en el lugar con los ramos propios y los ocultos (Etapa 5)
export const areas = []
export const ramos = []
export const unidades = []
export const todasLasUnidades = [] // incluye ocultas, para no romper historiales

export const estados = {
  pendiente: { label: 'No iniciado', color: '#8b8d98', emoji: '⚪' },
  practica: { label: 'Practicando', color: '#ab6400', emoji: '🟡' },
  dominado: { label: 'Dominado', color: '#2a7e3b', emoji: '🟢' },
  ayuda: { label: 'Necesita ayuda', color: '#ce2c31', emoji: '🔴' },
}

export const trimestres = {
  1: { nombre: 'Fundamentos', meses: 'Mar–May' },
  2: { nombre: 'Autonomía', meses: 'Jun–Ago' },
  3: { nombre: 'Aplicación', meses: 'Sep–Nov' },
  4: { nombre: 'Desafío final', meses: 'Dic' },
}

function reemplazar(arr, nuevos) {
  arr.splice(0, arr.length, ...nuevos)
}

export function reconstruir(propios = [], ocultos = []) {
  const nuevasAreas = areasBase.map((a) => ({
    ...a,
    ramos: [...a.ramos.map((r) => ({ ...r, propio: false })), ...propios.filter((r) => r.areaId === a.id).map((r) => ({ ...r, propio: true }))],
  }))
  const todos = nuevasAreas.flatMap((a) => a.ramos.map((r) => ({ ...r, areaId: a.id })))
  const conOrden = (r) => r.unidades.map((u, i) => ({ ...u, ramoId: r.id, orden: i + 1 }))
  reemplazar(todasLasUnidades, todos.flatMap(conOrden))
  const visibles = todos.filter((r) => !ocultos.includes(r.id))
  reemplazar(areas, nuevasAreas.map((a) => ({ ...a, ramos: a.ramos.filter((r) => !ocultos.includes(r.id)) })))
  reemplazar(ramos, visibles)
  reemplazar(unidades, visibles.flatMap(conOrden))
}

export const ramosOcultos = (ocultos) =>
  areasBase.flatMap((a) => a.ramos.filter((r) => ocultos.includes(r.id)).map((r) => ({ ...r, areaId: a.id })))

reconstruir()
