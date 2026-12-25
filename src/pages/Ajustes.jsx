import { useEffect, useRef, useState } from 'react'
import { useStore, exportar, importar, reiniciar, marcarRespaldo } from '../store.js'
import { TarjetaSync } from '../components/Sync.jsx'
import { toast } from '../components/ui.jsx'
import Icon from '../components/Icon.jsx'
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
    toast('Respaldo descargado')
  }
  const cargar = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!confirm('Restaurar reemplazará los datos actuales de este dispositivo. ¿Continuar?')) return (e.target.value = '')
    try { importar(await f.text()); toast('Respaldo restaurado') } catch (err) { setMsg(err.message); toast('No se pudo restaurar', { tipo: 'error' }) }
    e.target.value = ''
  }
  const borrar = () => {
    if (confirm('¿Borrar todo el progreso, sesiones y ramos propios? Esta acción no se puede deshacer.')) { reiniciar(); toast('Progreso reiniciado') }
  }

  return (
    <>
      <header className="titulo"><h1>Ajustes</h1><p>Instalación, sincronización y respaldos.</p></header>

      <div className="card">
        <Tit icono="movil" color="#953ea3" t="Instalar como app" s="Ábrela desde la pantalla de inicio" />
        {esInstalada() ? <p className="msg ok">Ya estás usando LifeSkills como app instalada.</p>
          : instalable ? (
            <>
              <p>Agrégala a tu pantalla de inicio: se abre como app, sin barra del navegador, y funciona sin internet.</p>
              <div className="botones"><button className="btn" onClick={instalar}><Icon n="bajar" size={16} /> Instalar LifeSkills</button></div>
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
        <Tit icono="guardar" color="#0d9488" t="Respaldo en archivo" s="Una copia que guardas tú" />
        <p>Descarga una copia en archivo para guardarla por tu cuenta (recomendado aunque uses la sincronización).</p>
        <p className="ayuda-txt">Último respaldo: {config.ultimoRespaldo ? new Date(config.ultimoRespaldo).toLocaleDateString('es-CL') : 'nunca'}</p>
        <div className="botones">
          <button className="btn" onClick={descargar}><Icon n="bajar" size={16} /> Descargar</button>
          <button className="btn sec" onClick={() => input.current.click()}><Icon n="subir" size={16} /> Restaurar</button>
          <input ref={input} type="file" accept="application/json,.json" hidden onChange={cargar} />
        </div>
        {msg && <p className="msg error">{msg}</p>}
      </div>

      <div className="card">
        <Tit icono="alerta" color="#dc2626" t="Zona de peligro" s="Borra progreso, sesiones y ramos propios" />
        <button className="btn peligro" onClick={borrar}><Icon n="basura" size={16} /> Reiniciar todo</button>
      </div>
    </>
  )
}

const Tit = ({ icono, color, t, s }) => (
  <div className="card-tit"><span className="ficha" style={{ '--c': color }}><Icon n={icono} /></span><div><h3>{t}</h3><small>{s}</small></div></div>
)
