import { useEffect, useRef, useState } from 'react'
import { useStore, exportar, importar, reiniciar, marcarRespaldo } from '../store.js'
import { TarjetaSync } from '../components/Sync.jsx'
import { puedeInstalar, alCambiarInstalable, instalar, esInstalada, esIOS } from '../pwa.js'

export default function Ajustes() {
  const { config } = useStore()
  const input = useRef()
  const [msg, setMsg] = useState('')
  const [instalable, setInstalable] = useState(puedeInstalar())
  useEffect(() => alCambiarInstalable(setInstalable), [])

  const descargar = () => {
    const url = URL.createObjectURL(new Blob([exportar()], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `lifeskills-${new Date().toISOString().slice(0, 10)}.json` })
    a.click()
    URL.revokeObjectURL(url)
    marcarRespaldo()
    setMsg('✅ Respaldo descargado')
  }
  const cargar = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!confirm('Restaurar reemplazará los datos actuales de este dispositivo. ¿Continuar?')) return (e.target.value = '')
    try { importar(await f.text()); setMsg('✅ Respaldo restaurado') } catch (err) { setMsg('❌ ' + err.message) }
    e.target.value = ''
  }
  const borrar = () => {
    if (confirm('¿Borrar todo el progreso, sesiones y ramos propios? Esta acción no se puede deshacer.')) { reiniciar(); setMsg('Progreso reiniciado') }
  }

  return (
    <>
      <header className="titulo"><h1>Ajustes</h1><p>Instalación, sincronización y respaldos.</p></header>

      <div className="card">
        <h3>📱 Instalar como app</h3>
        {esInstalada() ? <p>✅ Ya estás usando LifeSkills como app instalada.</p>
          : instalable ? (
            <>
              <p>Agrégala a tu pantalla de inicio: se abre como app, sin barra del navegador, y funciona sin internet.</p>
              <div className="botones"><button className="btn" onClick={instalar}>⬇️ Instalar LifeSkills</button></div>
            </>
          ) : esIOS() ? (
            <ol className="pasos-inst">
              <li>Abre esta página en <b>Safari</b>.</li>
              <li>Toca el botón <b>Compartir</b> (cuadrado con flecha ↑).</li>
              <li>Elige <b>“Agregar a pantalla de inicio”</b> y confirma.</li>
            </ol>
          ) : (
            <ol className="pasos-inst">
              <li>Abre esta página en <b>Chrome</b> en tu teléfono.</li>
              <li>Toca el menú <b>⋮</b> (arriba a la derecha).</li>
              <li>Elige <b>“Instalar app”</b> o <b>“Agregar a pantalla principal”</b>.</li>
            </ol>
          )}
      </div>

      <TarjetaSync />

      <div className="card">
        <h3>💾 Respaldo</h3>
        <p>Descarga una copia en archivo para guardarla por tu cuenta (recomendado aunque uses la sincronización).</p>
        <p className="ayuda-txt">Último respaldo: {config.ultimoRespaldo ? new Date(config.ultimoRespaldo).toLocaleDateString('es-CL') : 'nunca'}</p>
        <div className="botones">
          <button className="btn" onClick={descargar}>⬇️ Descargar respaldo</button>
          <button className="btn sec" onClick={() => input.current.click()}>⬆️ Restaurar respaldo</button>
          <input ref={input} type="file" accept="application/json,.json" hidden onChange={cargar} />
        </div>
        {msg && <p className="msg">{msg}</p>}
      </div>

      <div className="card">
        <h3>Zona de peligro</h3>
        <button className="btn peligro" onClick={borrar}>🗑️ Reiniciar todo</button>
      </div>
    </>
  )
}
