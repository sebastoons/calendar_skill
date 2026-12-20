import { useState } from 'react'
import { areasBase, ramos, trimestres } from '../data/curriculum.js'
import { useStore, guardarRamoPropio, eliminarRamoPropio } from '../store.js'
import { generarUnidades, nuevoIdRamo, promptIA, leerUnidadesIA } from '../generador.js'
import { Link, toast } from '../components/ui.jsx'
import Icon, { iconosRamo } from '../components/Icon.jsx'
import { PASOS, normClase } from '../data/clase.js'

const lineas = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean)

export default function EditorRamo({ id }) {
  const { propios } = useStore()
  const existente = propios.find((r) => r.id === id)
  const [ramo, setRamo] = useState(() => existente ?? { id: nuevoIdRamo(), nombre: '', icono: 'estrella', areaId: 'oficios', trimestre: 2, descripcion: '', unidades: [] })
  const [temas, setTemas] = useState(['', '', '', ''])
  const [modoIA, setModoIA] = useState(false)
  const [pegado, setPegado] = useState('')
  const [msg, setMsg] = useState('')
  const [abierta, setAbierta] = useState(0)
  const [version, setVersion] = useState(0)

  const set = (k, v) => setRamo({ ...ramo, [k]: v })
  const setU = (i, cambios) => set('unidades', ramo.unidades.map((u, j) => (j === i ? { ...u, ...cambios } : u)))
  const color = areasBase.find((a) => a.id === ramo.areaId).color

  const generar = () => {
    if (!ramo.nombre.trim()) return setMsg('Escribe primero el nombre del ramo.')
    if (ramo.unidades.length && !confirm('¿Reemplazar las unidades actuales?')) return
    set('unidades', generarUnidades(ramo.id, ramo.nombre.trim(), temas)); setAbierta(0); setVersion(version + 1)
    setMsg(''); toast('4 unidades generadas: revísalas y ajústalas')
  }
  const copiarPrompt = async () => {
    const txt = promptIA({ nombre: ramo.nombre || '(nombre del ramo)', descripcion: ramo.descripcion, temas })
    try { await navigator.clipboard.writeText(txt); setMsg(''); toast('Instrucción copiada') }
    catch { setPegado(txt); setMsg('Copia la instrucción del cuadro de abajo.') }
  }
  const importarIA = () => {
    try { set('unidades', leerUnidadesIA(pegado, ramo.id)); setVersion(version + 1); setPegado(''); setModoIA(false); setMsg(''); toast('Unidades importadas: revísalas antes de guardar') }
    catch (e) { setMsg('No se pudo leer: ' + e.message) }
  }
  const guardar = () => {
    if (!ramo.nombre.trim()) return setMsg('El ramo necesita un nombre.')
    if (!ramo.unidades.length) return setMsg('Genera o importa las unidades antes de guardar.')
    if (ramos.some((r) => r.id !== ramo.id && r.nombre.toLowerCase() === ramo.nombre.trim().toLowerCase())) return setMsg('Ya existe un ramo con ese nombre.')
    guardarRamoPropio({ ...ramo, nombre: ramo.nombre.trim(), unidades: ramo.unidades.map((u, i) => ({ ...u, id: `${ramo.id}-${i + 1}` })) })
    toast('Ramo guardado'); window.location.hash = `/ramo/${ramo.id}`
  }
  const eliminar = () => {
    if (confirm(`¿Eliminar "${ramo.nombre}" con todo su progreso y sesiones? No se puede deshacer.`)) { eliminarRamoPropio(ramo.id); window.location.hash = '/plan' }
  }

  return (
    <div style={{ '--c': color }}>
      <Link to="/plan" className="volver"><Icon n="izq" size={16} /> Plan de estudios</Link>
      <header className="titulo"><h1>{existente ? 'Editar ramo' : 'Añadir ramo'}</h1><p>Crea un ramo propio; la app propone sus unidades y tú las ajustas.</p></header>

      <div className="card">
        <label>Nombre del ramo</label><input value={ramo.nombre} placeholder="Ej: Jardinería" onChange={(e) => set('nombre', e.target.value)} />
        <label>Ícono</label>
        <div className="selector-ico">
          {iconosRamo.map((n) => (
            <button key={n} type="button" className={ramo.icono === n ? 'sel' : ''} onClick={() => set('icono', n)} aria-label={n}><Icon n={n} /></button>
          ))}
        </div>
        <div className="fila2">
          <div><label>Área</label>
            <select value={ramo.areaId} onChange={(e) => set('areaId', e.target.value)}>
              {areasBase.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
            </select></div>
          <div><label>Trimestre</label>
            <select value={ramo.trimestre} onChange={(e) => set('trimestre', Number(e.target.value))}>
              {[1, 2, 3].map((t) => <option key={t} value={t}>T{t} · {trimestres[t].nombre}</option>)}
            </select></div>
        </div>
        <label>Descripción breve</label>
        <input value={ramo.descripcion} placeholder="Ej: Cultivar plantas, cuidar un huerto y entender la naturaleza" onChange={(e) => set('descripcion', e.target.value)} />
      </div>

      <div className="card">
        <h3>Unidades</h3>
        <p className="ayuda-txt">Opcional: escribe un tema por unidad para que la propuesta sea más precisa (ej. "Semillas", "Riego", "Huerto en macetero", "Mi cosecha").</p>
        <div className="temas">
          {temas.map((t, i) => <input key={i} value={t} placeholder={`Tema unidad ${i + 1}`} onChange={(e) => setTemas(temas.map((x, j) => (j === i ? e.target.value : x)))} />)}
        </div>
        <div className="botones">
          <button className="btn" onClick={generar}><Icon n="magia" size={16} /> Generar unidades</button>
          <button className="btn sec" onClick={() => setModoIA(!modoIA)}><Icon n="ia" size={16} /> Con asistente IA</button>
        </div>
        {modoIA && (
          <div className="ia-box">
            <p className="ayuda-txt">1) Copia la instrucción y pégala en tu asistente de IA (Claude, ChatGPT…). 2) Copia su respuesta y pégala aquí. Siempre revisa el contenido antes de usarlo.</p>
            <button className="btn sec" onClick={copiarPrompt}><Icon n="copiar" size={16} /> Copiar instrucción</button>
            <textarea rows={6} value={pegado} onChange={(e) => setPegado(e.target.value)} placeholder="Pega aquí la respuesta de la IA (JSON)" />
            <button className="btn" disabled={!pegado.trim()} onClick={importarIA}>Importar unidades</button>
          </div>
        )}
        {msg && <p className="msg">{msg}</p>}
      </div>

      {ramo.unidades.map((u, i) => (
        <div key={`${version}-${i}`} className="card editor-u">
          <button className="editor-u-head" onClick={() => setAbierta(abierta === i ? -1 : i)}>
            <span className="num">{i + 1}</span><b>{u.titulo || 'Sin título'}</b><Icon n={abierta === i ? 'arriba' : 'abajo'} size={18} />
          </button>
          {abierta === i && (
            <div className="editor-u-body">
              <label>Título</label><input value={u.titulo} onChange={(e) => setU(i, { titulo: e.target.value })} />
              <label>Objetivo</label><textarea rows={2} value={u.objetivo} onChange={(e) => setU(i, { objetivo: e.target.value })} />
              <div className="fila2">
                <div><label>Duración</label><input value={u.duracion} onChange={(e) => setU(i, { duracion: e.target.value })} /></div>
                <div><label>Materiales (uno por línea)</label><textarea rows={3} defaultValue={u.materiales.join('\n')} onBlur={(e) => setU(i, { materiales: lineas(e.target.value) })} /></div>
              </div>
              {u.actividades.map((a, k) => (
                <div key={k} className="sub-box">
                  <label>Actividad sugerida {k + 1}</label>
                  <input value={a.titulo} onChange={(e) => setU(i, { actividades: u.actividades.map((x, m) => (m === k ? { ...x, titulo: e.target.value } : x)) })} />
                  <textarea rows={2} value={a.desc} onChange={(e) => setU(i, { actividades: u.actividades.map((x, m) => (m === k ? { ...x, desc: e.target.value } : x)) })} />
                </div>
              ))}
              <label>Otras ideas (una por línea)</label><textarea rows={3} defaultValue={u.ideas.join('\n')} onBlur={(e) => setU(i, { ideas: lineas(e.target.value) })} />
              <div className="sub-box">
                <label>Clase guiada</label>
                <small>Antes de empezar (qué preparar)</small>
                <textarea rows={2} value={normClase(u.clase).prep} onChange={(e) => setU(i, { clase: { ...normClase(u.clase), prep: e.target.value } })} />
                {PASOS.map(([k, l]) => {
                  const c = normClase(u.clase)
                  const setP = (campo, v) => setU(i, { clase: { ...c, [k]: { ...c[k], [campo]: campo === 'min' ? (Number(v) || v) : v } } })
                  return (
                    <div key={k} className="paso-ed2">
                      <div className="paso-ed2-cab"><b>{l}</b><input className="min-input" value={c[k].min} onChange={(e) => setP('min', e.target.value)} placeholder="min" aria-label="Minutos" /></div>
                      <textarea rows={3} value={c[k].hacer} onChange={(e) => setP('hacer', e.target.value)} placeholder="Qué hacer (paso a paso)" />
                      <input value={c[k].decir} onChange={(e) => setP('decir', e.target.value)} placeholder="Qué decir al niño" />
                      <input value={c[k].espera} onChange={(e) => setP('espera', e.target.value)} placeholder="Qué observar / respuesta esperada" />
                    </div>
                  )
                })}
              </div>
              <label>Qué observar para evaluar (uno por línea)</label><textarea rows={3} defaultValue={u.evaluacion.join('\n')} onBlur={(e) => setU(i, { evaluacion: lineas(e.target.value) })} />
              <label>Nota de seguridad (opcional)</label><input value={u.seguridad ?? ''} onChange={(e) => setU(i, { seguridad: e.target.value || undefined })} />
              <div className="botones">
                {i > 0 && <button className="btn sec" onClick={() => { const n = [...ramo.unidades]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; set('unidades', n); setAbierta(i - 1); setVersion(version + 1) }}><Icon n="arriba" size={16} /> Subir</button>}
                {ramo.unidades.length > 1 && <button className="btn peligro" onClick={() => { set('unidades', ramo.unidades.filter((_, j) => j !== i)); setVersion(version + 1) }}>Quitar unidad</button>}
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="botones barra-guardar">
        <button className="btn" onClick={guardar}><Icon n="guardar" size={16} /> Guardar ramo</button>
        {existente && <button className="btn peligro" onClick={eliminar}><Icon n="basura" size={16} /> Eliminar</button>}
      </div>
    </div>
  )
}
