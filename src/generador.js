// Genera una secuencia progresiva de 4 unidades para un ramo nuevo.
// Es una plantilla didáctica (conocer → practicar → aplicar → proyecto) que luego se puede editar.

import { normClase } from './data/clase.js'

const p = (min, hacer, decir, espera) => ({ min, hacer, decir, espera })

const niveles = [
  {
    titulo: (t) => `Descubriendo ${t}`,
    objetivo: (t) => `Reconoce de qué se trata ${t}, para qué sirve en la vida diaria y usa sus palabras clave.`,
    duracion: '30 min',
    materiales: ['Hojas y lápices de colores', 'Ejemplos reales o imágenes', 'Celular o libro para investigar (con adulto)'],
    actividades: (t) => [
      { titulo: 'Exploradores', desc: `Busquen juntos 5 ejemplos de ${t} en la casa, el barrio o un video corto. Para cada uno, el niño explica qué es y para qué sirve.` },
      { titulo: 'Mi mapa de ideas', desc: `Dibuja un mapa con lo que ya sabe de ${t} y 3 preguntas que le gustaría responder.` },
    ],
    ideas: (t) => [`Entrevistar a alguien que sepa de ${t}`, 'Juego de preguntas rápidas', 'Fotografiar ejemplos durante la semana', 'Buscar un libro o video para niños sobre el tema'],
    clase: (t) => ({
      prep: `Busca 3 o 4 ejemplos reales o imágenes de ${t} y ten hojas y lápices de colores a mano.`,
      inicio: p(5, `Muéstrale un ejemplo real de ${t} sin decirle qué es y deja que lo observe y lo toque si se puede.`, `¿Qué crees que es esto? ¿Dónde has visto ${t}? ¿Para qué crees que sirve?`, 'Que comparta lo que ya sabe; no importa si se equivoca.'),
      explica: p(7, `Explica de qué se trata ${t} en 3 ideas simples, cada una con un ejemplo concreto. Escríbelas en una hoja con dibujos.`, `Hoy vamos a descubrir ${t}. Son 3 ideas: …`, 'Que repita las 3 ideas con sus palabras.'),
      practica: p(10, 'Actividad "Exploradores": busquen juntos 5 ejemplos en la casa, el barrio o un video corto. Por cada uno, él explica qué es y para qué sirve; tú completas si falta algo.', '¿Para qué sirve este? ¿Se parece al anterior?', 'Que reconozca ejemplos con tu apoyo.'),
      reto: p(8, `Actividad "Mi mapa de ideas": dibuja solo un mapa con todo lo que ya sabe de ${t} y escribe 3 preguntas que le gustaría responder.`, 'Ahora hazlo tú solo. ¿Qué quieres aprender después?', 'Que el mapa tenga al menos 4 ideas y 3 preguntas propias.'),
      cierre: p(2, 'Revisen el mapa juntos y elijan una pregunta para investigar la próxima vez.', '¿Qué fue lo más interesante que descubriste hoy?', 'Que nombre algo nuevo que aprendió.'),
    }),
    evaluacion: (t) => [`Explica con sus palabras de qué se trata ${t}`, 'Da 3 ejemplos reales', 'Formula preguntas propias'],
  },
  {
    titulo: (t) => `${t}: primeros pasos`,
    objetivo: (t) => `Realiza los pasos básicos de ${t} con guía y de forma segura.`,
    duracion: '35 min',
    materiales: ['Materiales propios del tema', 'Tarjetas con los pasos', 'Cronómetro'],
    actividades: (t) => [
      { titulo: 'Mira, copia, hazlo', desc: `El adulto muestra 3 pasos básicos de ${t}; el niño los repite uno a uno y luego los hace seguidos.` },
      { titulo: 'Estaciones de práctica', desc: `Arma 3 estaciones cortas, cada una con una habilidad básica de ${t}. Rotan cada 5 minutos.` },
    ],
    ideas: (t) => ['Ordenar tarjetas con los pasos', 'Practicar contra el reloj', `Hacer una lista de reglas de seguridad para ${t}`, 'Grabar un video corto practicando'],
    clase: (t) => ({
      prep: `Prepara los materiales para practicar ${t}, escribe 3 pasos básicos en tarjetas y arma 3 estaciones de práctica.`,
      inicio: p(5, 'Repasen el mapa de ideas de la unidad anterior y muestra los materiales de hoy.', '¿Te acuerdas de lo que descubrimos? Hoy lo vamos a hacer de verdad.', 'Que recuerde al menos 2 ideas anteriores.'),
      explica: p(7, `Demuestra lentamente los 3 pasos básicos de ${t}, diciendo en voz alta qué haces y por qué. Repite la demostración una segunda vez.`, 'Mira con atención: primero…, después…, al final… Lo hacemos así porque…', 'Que ordene las tarjetas de pasos sin ayuda.'),
      practica: p(10, 'Actividad "Mira, copia, hazlo": haz un paso, él lo copia; luego el siguiente. Al final hace los 3 seguidos mientras tú lo guías con palabras, sin tocar.', 'Ahora tú. ¿Qué viene después?', 'Que siga el orden; corrige con preguntas, no haciéndolo por él.'),
      reto: p(10, 'Actividad "Estaciones de práctica": rota solo por las 3 estaciones, 3 minutos en cada una. Tú solo observas y anotas qué paso le cuesta más.', 'Ahora lo haces tú solo. Yo solo miro.', 'Que complete las estaciones con poca ayuda y respetando la seguridad.'),
      cierre: p(3, 'Comenten lo que anotaste y celebren un logro concreto.', '¿Qué paso te costó más? ¿Cómo lo podrías mejorar?', 'Que identifique su propia dificultad.'),
    }),
    evaluacion: () => ['Sigue los pasos en orden', 'Lo realiza con poca ayuda', 'Respeta las reglas de seguridad'],
  },
  {
    titulo: (t) => `${t} en la vida diaria`,
    objetivo: (t) => `Usa ${t} para resolver una situación real de la casa o la comunidad.`,
    duracion: '40 min',
    materiales: ['Situación real preparada', 'Materiales del tema', 'Hoja de registro'],
    actividades: (t) => [
      { titulo: 'Misión en casa', desc: `Recibe una misión real donde debe aplicar ${t} (por ejemplo, ayudar en una tarea familiar) y la cumple de principio a fin.` },
      { titulo: 'Resuelve el caso', desc: `Le presentas un problema cotidiano relacionado con ${t}; propone 2 soluciones y prueba la mejor.` },
    ],
    ideas: (t) => ['Llevar un diario de uso durante una semana', 'Combinar con otro ramo (Finanzas, Oratoria…)', 'Inventar un nuevo problema para resolver', `Ayudar a otra persona usando ${t}`],
    clase: (t) => ({
      prep: `Piensa en una situación real de la casa donde se use ${t} (la misión) y en un problema corto para resolver (el caso). Escríbelos en una hoja.`,
      inicio: p(5, 'Conversen sobre dónde se usa lo aprendido fuera de la clase.', `¿Cuándo podrías usar ${t} en la casa o en el barrio?`, 'Que proponga al menos 2 situaciones reales.'),
      explica: p(5, 'Lee la misión en voz alta y explica qué se espera al terminar y cómo sabrán que salió bien.', 'Tu misión es… Va a estar lista cuando…', 'Que repita con sus palabras qué tiene que lograr.'),
      practica: p(12, 'Actividad "Resuelve el caso": presenta el problema. Él propone 2 soluciones, conversan ventajas y desventajas, y prueban juntos la mejor.', '¿Qué otra forma se te ocurre? ¿Cuál crees que funciona mejor y por qué?', 'Que proponga más de una solución.'),
      reto: p(15, 'Actividad "Misión en casa": cumple la misión de principio a fin de forma autónoma. Tú solo intervienes si hay riesgo.', 'Esta misión es tuya. Avísame cuando termines.', 'Que termine la misión con autonomía.'),
      cierre: p(3, 'Revisen juntos el resultado de la misión.', '¿Funcionó tu solución? ¿Qué harías distinto la próxima vez?', 'Que evalúe su trabajo con honestidad.'),
    }),
    evaluacion: () => ['Aplica lo aprendido en una situación real', 'Propone más de una solución', 'Trabaja de forma autónoma'],
  },
  {
    titulo: (t) => `Proyecto: ${t}`,
    objetivo: (t) => `Crea y presenta un proyecto propio que demuestre lo que aprendió de ${t}.`,
    duracion: '2 sesiones',
    materiales: ['Materiales para el proyecto', 'Cartulina o celular para presentar'],
    actividades: (t) => [
      { titulo: 'Mi proyecto', desc: `Planifica (qué haré, con qué, en cuántos pasos), crea y termina un producto o demostración sobre ${t}.` },
      { titulo: 'Muestra y enseña', desc: `Presenta su proyecto a la familia y le enseña a alguien una habilidad de ${t}.` },
    ],
    ideas: () => ['Grabar un tutorial', 'Hacer una mini feria familiar', 'Escribir qué aprendió y qué quiere aprender después', 'Entregar un certificado de logro'],
    clase: (t) => ({
      prep: 'Reúne materiales variados para el proyecto, una hoja de planificación (qué haré, con qué, pasos) y avisa a la familia del día de presentación.',
      inicio: p(5, 'Repasen todo lo aprendido en el ramo mirando lo que hizo en las unidades anteriores.', `¿Qué es lo que más te gustó aprender de ${t}?`, 'Que recuerde lo aprendido en las 3 unidades.'),
      explica: p(5, 'Explica que creará un proyecto propio: qué debe tener (un producto o demostración, 3 pasos claros) y cómo lo presentará.', 'Vas a crear algo tuyo para mostrar lo que aprendiste. Tú decides qué.', 'Que entienda qué tiene que entregar.'),
      practica: p(10, 'Planifiquen juntos en la hoja: qué hará, qué materiales necesita y en cuántos pasos. Ayúdalo a que sea realista para el tiempo disponible.', '¿Qué necesitas? ¿Cuál es el primer paso?', 'Que tenga un plan escrito con pasos.'),
      reto: p('1–2 sesiones', 'Actividad "Mi proyecto": crea el proyecto siguiendo su plan. Luego "Muestra y enseña": lo presenta a la familia y le enseña una habilidad a alguien.', 'El proyecto es tuyo; yo solo ayudo si me lo pides.', 'Que termine el producto y lo presente con claridad.'),
      cierre: p(5, 'Celebren con un certificado o aplauso y conversen sobre lo aprendido.', '¿Qué aprendiste en este ramo? ¿Qué te gustaría aprender ahora?', 'Que reflexione sobre su avance.'),
    }),
    evaluacion: () => ['Planifica su proyecto', 'Termina el producto', 'Lo presenta con claridad', 'Puede enseñarlo a otro'],
  },
]

export function generarUnidades(ramoId, nombre, temas = []) {
  return niveles.map((n, i) => {
    const t = (temas[i] || '').trim() || nombre
    // En medio de una frase va en minúscula (salvo siglas como "IA")
    const tm = /^[A-ZÁÉÍÓÚÑ]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1)
    return {
      id: `${ramoId}-${i + 1}`,
      titulo: n.titulo(t),
      objetivo: n.objetivo(tm),
      duracion: n.duracion,
      materiales: [...n.materiales],
      actividades: n.actividades(tm),
      ideas: n.ideas(tm),
      clase: n.clase(tm),
      evaluacion: n.evaluacion(tm),
    }
  })
}

export const nuevoIdRamo = () => 'p' + Date.now().toString(36)

// Prompt para pedirle las unidades a un asistente de IA y pegarlas de vuelta
export function promptIA({ nombre, descripcion, temas }) {
  return `Diseña un ramo de "Habilidades para la vida" para un niño de 3.º básico (8–9 años), en Chile.
Ramo: ${nombre}${descripcion ? `\nDescripción: ${descripcion}` : ''}${temas.some(Boolean) ? `\nTemas sugeridos: ${temas.filter(Boolean).join(', ')}` : ''}

La clase guiada debe ser detallada: que un adulto sin experiencia pueda seguirla paso a paso sin preparar nada más.
Crea exactamente 4 unidades de dificultad creciente (conocer → practicar → aplicar → proyecto), muy prácticas y ligadas a la vida diaria, con seguridad adecuada a la edad.
Responde SOLO con un arreglo JSON válido, sin texto adicional, con este formato por unidad:
{
  "titulo": "…",
  "objetivo": "…",
  "duracion": "30 min",
  "materiales": ["…"],
  "actividades": [{ "titulo": "…", "desc": "…" }, { "titulo": "…", "desc": "…" }],
  "ideas": ["…", "…", "…"],
  "clase": {
    "prep": "qué preparar antes de la clase",
    "inicio":   { "min": 5,  "hacer": "qué hace el adulto, paso a paso", "decir": "frase o pregunta para decirle al niño", "espera": "respuesta esperada o qué observar" },
    "explica":  { "min": 7,  "hacer": "…", "decir": "…", "espera": "…" },
    "practica": { "min": 10, "hacer": "…", "decir": "…", "espera": "…" },
    "reto":     { "min": 10, "hacer": "…", "decir": "…", "espera": "…" },
    "cierre":   { "min": 3,  "hacer": "…", "decir": "…", "espera": "…" }
  },
  "evaluacion": ["…", "…", "…"],
  "seguridad": "(opcional)"
}`
}

// Valida y normaliza unidades pegadas desde una IA
export function leerUnidadesIA(texto, ramoId) {
  const limpio = texto.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim()
  const lista = JSON.parse(limpio)
  if (!Array.isArray(lista) || lista.length === 0) throw new Error('Se esperaba un arreglo de unidades')
  const arr = (x) => (Array.isArray(x) ? x.map(String).filter(Boolean) : [])
  return lista.slice(0, 8).map((u, i) => {
    if (!u.titulo) throw new Error(`La unidad ${i + 1} no tiene título`)
    const acts = Array.isArray(u.actividades) ? u.actividades.slice(0, 2).map((a) => ({ titulo: String(a.titulo ?? ''), desc: String(a.desc ?? a.descripcion ?? '') })) : []
    while (acts.length < 2) acts.push({ titulo: 'Actividad', desc: '' })
    return {
      id: `${ramoId}-${i + 1}`,
      titulo: String(u.titulo),
      objetivo: String(u.objetivo ?? ''),
      duracion: String(u.duracion ?? '30 min'),
      materiales: arr(u.materiales),
      actividades: acts,
      ideas: arr(u.ideas),
      clase: normClase(u.clase ?? {}),
      evaluacion: arr(u.evaluacion),
      ...(u.seguridad && { seguridad: String(u.seguridad) }),
    }
  })
}
