import { areas, ramos, unidades } from '../src/data/curriculum.js'

const req = ['id', 'titulo', 'objetivo', 'duracion', 'materiales', 'actividades', 'ideas', 'clase', 'evaluacion']
const pasos = ['inicio', 'explica', 'practica', 'reto', 'cierre']
const errores = []
const ids = new Set()
let detalladas = 0

for (const u of unidades) {
  if (ids.has(u.id)) errores.push(`ID repetido: ${u.id}`)
  ids.add(u.id)
  for (const k of req) if (!u[k] || (Array.isArray(u[k]) && !u[k].length)) errores.push(`${u.id}: falta ${k}`)
  if (u.actividades?.length !== 2) errores.push(`${u.id}: debe tener 2 actividades`)
  if ((u.ideas?.length ?? 0) < 3) errores.push(`${u.id}: menos de 3 ideas`)
  for (const p of pasos) {
    const x = u.clase?.[p]
    if (!x || (typeof x === 'object' && !x.hacer)) errores.push(`${u.id}: clase sin ${p}`)
  }
  if (typeof u.clase?.inicio === 'object') { detalladas++; if (!u.clase.prep) errores.push(`${u.id}: clase sin prep`) }
  if (!u.id.startsWith(u.ramoId + '-')) errores.push(`${u.id}: id no calza con ramo ${u.ramoId}`)
}
for (const r of ramos) if (r.unidades.length !== 4) errores.push(`${r.id}: no tiene 4 unidades`)

console.log(`Áreas: ${areas.length} | Ramos: ${ramos.length} | Unidades: ${unidades.length}`)
for (const t of [1, 2, 3]) console.log(`Trimestre ${t}: ${ramos.filter((r) => r.trimestre === t).map((r) => r.nombre).join(', ')}`)
if (errores.length) { console.error('ERRORES:\n' + errores.join('\n')); process.exit(1) }
console.log(`Clases detalladas: ${detalladas}/${unidades.length}`)
console.log('✅ Currículo válido')
