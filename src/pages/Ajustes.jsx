import { useRef, useState } from 'react'
import { exportar, importar, reiniciar } from '../store.js'

export default function Ajustes() {
  const input = useRef()
  const [msg, setMsg] = useState('')

  const descargar = () => {
    const url = URL.createObjectURL(new Blob([exportar()], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `lifeskills-${new Date().toISOString().slice(0, 10)}.json` })
    a.click()
    URL.revokeObjectURL(url)
    setMsg('✅ Respaldo descargado')
  }
  const cargar = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    try { importar(await f.text()); setMsg('✅ Respaldo restaurado') } catch (err) { setMsg('❌ ' + err.message) }
    e.target.value = ''
  }
  const borrar = () => {
    if (confirm('¿Borrar todo el progreso? Esta acción no se puede deshacer.')) { reiniciar(); setMsg('Progreso reiniciado') }
  }

  return (
    <>
      <header className="titulo"><h1>Ajustes</h1><p>Los datos se guardan en este navegador.</p></header>
      <div className="card">
        <h3>Respaldo</h3>
        <p>Descarga un archivo con todo el progreso para guardarlo o pasarlo a otro dispositivo.</p>
        <div className="botones">
          <button className="btn" onClick={descargar}>⬇️ Descargar respaldo</button>
          <button className="btn sec" onClick={() => input.current.click()}>⬆️ Restaurar respaldo</button>
          <input ref={input} type="file" accept="application/json" hidden onChange={cargar} />
        </div>
        {msg && <p className="msg">{msg}</p>}
      </div>
      <div className="card">
        <h3>Zona de peligro</h3>
        <button className="btn peligro" onClick={borrar}>🗑️ Reiniciar progreso</button>
      </div>
    </>
  )
}
