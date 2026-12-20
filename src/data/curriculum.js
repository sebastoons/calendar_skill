// Currículo LifeSkills — 3.º básico
import dinero from './areas/dinero.js'
import seguridad from './areas/seguridad.js'
import oficios from './areas/oficios.js'
import mente from './areas/mente.js'
import tecnologia from './areas/tecnologia.js'

export const areas = [dinero, seguridad, oficios, mente, tecnologia]

export const estados = {
  pendiente: { label: 'No iniciado', color: '#9ca3af', emoji: '⚪' },
  practica: { label: 'Practicando', color: '#eab308', emoji: '🟡' },
  dominado: { label: 'Dominado', color: '#16a34a', emoji: '🟢' },
  ayuda: { label: 'Necesita ayuda', color: '#dc2626', emoji: '🔴' },
}

export const trimestres = {
  1: { nombre: 'Fundamentos', meses: 'Mar–May' },
  2: { nombre: 'Autonomía', meses: 'Jun–Ago' },
  3: { nombre: 'Aplicación', meses: 'Sep–Nov' },
  4: { nombre: 'Desafío final', meses: 'Dic' },
}

export const ramos = areas.flatMap((a) => a.ramos.map((r) => ({ ...r, areaId: a.id })))
export const unidades = ramos.flatMap((r) => r.unidades.map((u, i) => ({ ...u, ramoId: r.id, orden: i + 1 })))
