import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { toast } from './ui.jsx'
import { estadoSync, alCambiarSync, codigoActual, generarCodigo, normalizar, conectar, desconectar, sincronizar } from '../sync.js'

export function useSync() {
  const [e, setE] = useState(estadoSync())
  useEffect(() => alCambiarSync(setE), [])
  return e
}

const textos = { off: 'Desactivada', sincronizando: 'Sincronizando…', ok: 'Al día', error: 'Error', offline: 'Sin conexión (se sincroniza al volver)' }
const iconos = { off: 'nube', sincronizando: 'sync', ok: 'nube', error: 'alerta', offline: 'sinNube' }

export const IndicadorSync = ({ conTexto }) => {
  const e = useSync()
  if (e.fase === 'off') return conTexto ? <a href="#/ajustes" className="sync-ind off"><Icon n="sinNube" size={16} /><span>Sin sincronizar</span></a> : null
  return (
    <a href="#/ajustes" className={`sync-ind ${e.fase}`} title={`Sincronización: ${textos[e.fase]}`}>
      <Icon n={iconos[e.fase]} size={16} />{conTexto && <span>{e.fase === 'offline' ? 'Sin conexión' : textos[e.fase]}</span>}
    </a>
  )
}

export function TarjetaSync() {
  const e = useSync()
  const [modo, setModo] = useState(null) // 'nuevo' | 'unir'
  const [codigo, setCodigo] = useState('')
  const [ver, setVer] = useState(false)
  const [msg, setMsg] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const actual = codigoActual()

  const activar = async (c) => {
    setOcupado(true); setMsg('')
    try { await conectar(c); setModo(null); toast('Sincronización activada') }
    catch (err) { setMsg('No se pudo conectar: ' + err.message) }
    setOcupado(false)
  }
  const copiar = async () => { try { await navigator.clipboard.writeText(actual); toast('Código copiado') } catch { setVer(true) } }

  return (
    <div className="card">
      <div className="card-tit"><span className="ficha" style={{ '--c': '#2563eb' }}><Icon n="nube" /></span><div><h3>Sincronizar dispositivos</h3><small>Teléfono y computador siempre al día</small></div></div>
      {!actual ? (
        <>
          <p>Guarda una copia en la nube y mantén todos tus dispositivos al día automáticamente. Usa un código secreto: ingrésalo una vez en cada dispositivo.</p>
          {!modo && (
            <div className="botones">
              <button className="btn" onClick={() => { setCodigo(generarCodigo()); setModo('nuevo') }}>Activar en este dispositivo</button>
              <button className="btn sec" onClick={() => { setCodigo(''); setModo('unir') }}>Ya tengo un código</button>
            </div>
          )}
          {modo === 'nuevo' && (
            <div className="sync-box">
              <p><b>Tu código secreto:</b></p>
              <code className="codigo">{codigo}</code>
              <p className="ayuda-txt">Guárdalo en un lugar seguro (por ejemplo, en tus notas). Lo necesitarás en el otro dispositivo. Quien tenga este código puede ver y modificar los datos.</p>
              <div className="botones">
                <button className="btn" disabled={ocupado} onClick={() => activar(codigo)}>{ocupado ? 'Activando…' : 'Lo guardé, activar'}</button>
                <button className="btn sec" onClick={() => setModo(null)}>Cancelar</button>
              </div>
            </div>
          )}
          {modo === 'unir' && (
            <div className="sync-box">
              <label>Código secreto</label>
              <input value={codigo} placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" onChange={(ev) => setCodigo(ev.target.value)} autoCapitalize="characters" />
              <p className="ayuda-txt">Los datos de este dispositivo se combinarán con los de la nube; no se pierde nada.</p>
              <div className="botones">
                <button className="btn" disabled={ocupado || normalizar(codigo).length < 29} onClick={() => activar(normalizar(codigo))}>{ocupado ? 'Conectando…' : 'Conectar'}</button>
                <button className="btn sec" onClick={() => setModo(null)}>Cancelar</button>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <p className="estado-sync"><span className={`sync-ind ${e.fase}`}><Icon n={iconos[e.fase]} size={16} /></span> <b>{textos[e.fase]}</b>{e.ultima && <small> · última vez {new Date(e.ultima).toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' })}</small>}</p>
          {e.error && <p className="msg error">{e.error}</p>}
          <p className="ayuda-txt">Código: <code>{ver ? actual : actual.slice(0, 4) + '-••••-••••-••••-••••-' + actual.slice(-4)}</code> <button className="link" onClick={() => setVer(!ver)}>{ver ? 'ocultar' : 'mostrar'}</button></p>
          <div className="botones">
            <button className="btn" onClick={sincronizar} disabled={e.fase === 'sincronizando'}><Icon n="sync" size={16} /> Sincronizar ahora</button>
            <button className="btn sec" onClick={copiar}><Icon n="copiar" size={16} /> Copiar código</button>
            <button className="btn sec" onClick={() => confirm('Este dispositivo dejará de sincronizar (sus datos se quedan aquí). ¿Continuar?') && desconectar()}>Desconectar</button>
          </div>
        </>
      )}
      {msg && <p className="msg">{msg}</p>}
    </div>
  )
}
