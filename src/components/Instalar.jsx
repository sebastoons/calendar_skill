import { useEffect, useState } from 'react'
import { puedeInstalar, alCambiarInstalable, instalar, esInstalada, esIOS } from '../pwa.js'
import Icon from './Icon.jsx'

const CLAVE = 'lifeskills:instalar-oculto'
const esMovil = () => window.matchMedia('(max-width: 760px)').matches || /android|iphone|ipad/i.test(navigator.userAgent)

// Aviso en Inicio para instalar la app en el teléfono (Android: botón directo; iPhone: instrucciones)
export default function AvisoInstalar() {
  const [instalable, setInstalable] = useState(puedeInstalar())
  const [oculto, setOculto] = useState(() => localStorage.getItem(CLAVE) === '1')
  const [verIOS, setVerIOS] = useState(false)
  useEffect(() => alCambiarInstalable(setInstalable), [])

  if (oculto || esInstalada() || !esMovil()) return null
  const ios = esIOS()
  if (!instalable && !ios) return null

  const cerrar = () => { localStorage.setItem(CLAVE, '1'); setOculto(true) }

  return (
    <div className="aviso-inst">
      <img src="/icons/icon-192.png" alt="" width="44" height="44" />
      <div className="aviso-inst-txt">
        <b>Instala LifeSkills</b>
        <span>Ábrela como app desde tu pantalla de inicio, sin internet.</span>
        {verIOS && (
          <ol>
            <li>Toca <b>Compartir</b> <Icon n="subir" size={14} /> en Safari.</li>
            <li>Elige <b>“Agregar a pantalla de inicio”</b>.</li>
            <li>Toca <b>Agregar</b>.</li>
          </ol>
        )}
      </div>
      <div className="aviso-inst-acc">
        {ios
          ? !verIOS && <button className="btn chico" onClick={() => setVerIOS(true)}>Cómo</button>
          : <button className="btn chico" onClick={async () => { if (await instalar()) cerrar() }}><Icon n="bajar" size={16} /> Instalar</button>}
        <button className="aviso-inst-x" aria-label="Ocultar" onClick={cerrar}><Icon n="x" size={18} /></button>
      </div>
    </div>
  )
}
