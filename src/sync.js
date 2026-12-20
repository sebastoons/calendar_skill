// Sincronización entre dispositivos con Supabase usando un código secreto.
// La base solo guarda el hash del código; quien tenga el código puede leer y escribir.
import { datosParaNube, aplicarDesdeNube, escucharCambios } from './store.js'

const URL_SB = 'https://wiozpaknjjoqezybfsdc.supabase.co'
const CLAVE = 'sb_publishable_f7fBesLoM2BtVc5ARm_LRg_IEvg0HZh' // clave pública (publishable)
const META = 'lifeskills:sync'

let meta = (() => { try { return JSON.parse(localStorage.getItem(META)) ?? {} } catch { return {} } })()
// meta = { codigo, version, pendiente, ultima }
let estado = { fase: meta.codigo ? 'ok' : 'off', error: '', ultima: meta.ultima ?? null }
const oyentes = new Set()
const guardarMeta = (m) => { meta = { ...meta, ...m }; localStorage.setItem(META, JSON.stringify(meta)) }
const setEstado = (e) => { estado = { ...estado, ...e }; oyentes.forEach((fn) => fn(estado)) }

export const estadoSync = () => estado
export const alCambiarSync = (fn) => { oyentes.add(fn); return () => oyentes.delete(fn) }
export const codigoActual = () => meta.codigo ?? null

async function rpc(nombre, args) {
  const r = await fetch(`${URL_SB}/rest/v1/rpc/${nombre}`, {
    method: 'POST',
    headers: { apikey: CLAVE, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  if (!r.ok) throw new Error(`Servidor respondió ${r.status}`)
  return r.json()
}

export function generarCodigo() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // sin letras confusas (0/O, 1/I)
  const bytes = crypto.getRandomValues(new Uint8Array(24))
  const s = Array.from(bytes, (b) => abc[b % abc.length]).join('')
  return s.match(/.{4}/g).join('-') // 6 grupos de 4 ≈ 120 bits
}
export const normalizar = (c) => c.toUpperCase().replace(/[^A-Z0-9]/g, '').match(/.{1,4}/g)?.join('-') ?? ''

// ---- Fusión: evita perder datos si ambos dispositivos cambiaron sin conexión ----
const ultimaFecha = (p) => p?.historial?.at(-1)?.fecha ?? ''
function unirPor(a = [], b = [], clave) {
  const m = new Map(b.map((x) => [clave(x), x]))
  a.forEach((x) => m.set(clave(x), x))
  return [...m.values()]
}
export function fusionar(local, remoto) {
  const progreso = { ...remoto.progreso }
  for (const [id, l] of Object.entries(local.progreso ?? {})) {
    const r = progreso[id]
    if (!r) { progreso[id] = l; continue }
    const historial = unirPor(l.historial, r.historial, (h) => h.fecha + h.estado).sort((x, y) => x.fecha.localeCompare(y.fecha))
    const evaluaciones = unirPor(l.evaluaciones, r.evaluaciones, (e) => e.fecha).sort((x, y) => x.fecha.localeCompare(y.fecha))
    const base = ultimaFecha(l) >= ultimaFecha(r) ? l : r
    progreso[id] = { ...base, historial, evaluaciones, estado: historial.at(-1)?.estado ?? base.estado }
  }
  const sesiones = [...new Map([...(remoto.sesiones ?? []), ...(local.sesiones ?? [])].map((s) => [s.id, s])).values()].map((s) => {
    const r = remoto.sesiones?.find((x) => x.id === s.id)
    return r?.estado === 'realizada' && s.estado !== 'realizada' ? r : s
  })
  const masNuevo = (local.actualizado ?? '') >= (remoto.actualizado ?? '') ? local : remoto
  return {
    progreso,
    sesiones,
    propios: unirPor(local.propios, remoto.propios, (r) => r.id),
    config: masNuevo.config,
    ocultos: masNuevo.ocultos ?? [],
    actualizado: new Date().toISOString(),
  }
}

// ---- Ciclo de sincronización ----
let enCurso = null
export function sincronizar() {
  if (!meta.codigo) return Promise.resolve()
  if (enCurso) return enCurso
  enCurso = (async () => {
    if (!navigator.onLine) return setEstado({ fase: 'offline' })
    setEstado({ fase: 'sincronizando', error: '' })
    try {
      for (let intento = 0; intento < 3; intento++) {
        const [remoto] = await rpc('ls_obtener', { p_codigo: meta.codigo })
        let datos = datosParaNube()
        let version = remoto?.version ?? 0
        if (remoto && remoto.version !== meta.version) {
          // Hubo cambios en otro dispositivo
          datos = meta.pendiente ? fusionar(datos, remoto.data) : remoto.data
          aplicarDesdeNube(datos)
          if (!meta.pendiente) { guardarMeta({ version: remoto.version }); break }
        } else if (remoto && !meta.pendiente) {
          break // nada que hacer
        }
        const nueva = await rpc('ls_guardar', { p_codigo: meta.codigo, p_data: datos, p_version: version })
        if (nueva === -1) continue // otro dispositivo guardó justo antes: reintentar
        guardarMeta({ version: nueva, pendiente: false })
        break
      }
      const ultima = new Date().toISOString()
      guardarMeta({ ultima })
      setEstado({ fase: 'ok', ultima })
    } catch (e) {
      setEstado({ fase: 'error', error: e.message })
    }
  })().finally(() => { enCurso = null })
  return enCurso
}

let temporizador
function programar() {
  clearTimeout(temporizador)
  temporizador = setTimeout(sincronizar, 2500)
}

export function iniciarSync() {
  escucharCambios(() => { if (meta.codigo) { guardarMeta({ pendiente: true }); programar() } })
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && sincronizar())
  window.addEventListener('online', sincronizar)
  setInterval(() => document.visibilityState === 'visible' && sincronizar(), 60000)
  sincronizar()
}

// Activa la sincronización en este dispositivo (nuevo código o uno existente)
export async function conectar(codigo) {
  guardarMeta({ codigo, version: 0, pendiente: true })
  setEstado({ fase: 'sincronizando' })
  await sincronizar()
  if (estado.fase === 'error') { const err = estado.error; desconectar(); throw new Error(err) }
}

export function desconectar() {
  localStorage.removeItem(META)
  meta = {}
  setEstado({ fase: 'off', error: '', ultima: null })
}
