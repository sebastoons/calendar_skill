// Instalación como app y almacenamiento persistente
let evento = null
const oyentes = new Set()

export function iniciarPWA() {
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'))
  }
  // Pide al navegador no borrar los datos guardados (sobre todo en celulares)
  navigator.storage?.persist?.()
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    evento = e
    oyentes.forEach((fn) => fn(true))
  })
  window.addEventListener('appinstalled', () => { evento = null; oyentes.forEach((fn) => fn(false)) })
}

export const puedeInstalar = () => !!evento
export const alCambiarInstalable = (fn) => { oyentes.add(fn); return () => oyentes.delete(fn) }
export async function instalar() {
  if (!evento) return false
  evento.prompt()
  const { outcome } = await evento.userChoice
  evento = null
  return outcome === 'accepted'
}
export const esInstalada = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
export const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent)
