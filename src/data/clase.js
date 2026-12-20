// Formato de la clase guiada: cada paso es { min, hacer, decir, espera } y la clase tiene "prep" (preparación).
// Acepta también el formato antiguo (texto simple) para no romper ramos propios guardados.
export const PASOS = [
  ['inicio', 'Inicio', 'Activar y motivar'],
  ['explica', 'Explicación', 'Idea clave en simple'],
  ['practica', 'Práctica guiada', 'Lo hacen juntos'],
  ['reto', 'Reto', 'Lo hace solo'],
  ['cierre', 'Cierre', 'Reflexión'],
]
export const normPaso = (x) => (typeof x === 'string'
  ? { min: '', hacer: x, decir: '', espera: '' }
  : { min: x?.min ?? '', hacer: x?.hacer ?? '', decir: x?.decir ?? '', espera: x?.espera ?? '' })
export const normClase = (c = {}) => ({ prep: c.prep ?? '', ...Object.fromEntries(PASOS.map(([k]) => [k, normPaso(c[k])])) })
export const minTexto = (m) => (m === '' || m == null ? '' : typeof m === 'number' ? `${m} min` : String(m))
