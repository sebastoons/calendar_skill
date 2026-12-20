// Genera una secuencia progresiva de 4 unidades para un ramo nuevo.
// Es una plantilla didáctica (conocer → practicar → aplicar → proyecto) que luego se puede editar.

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
      inicio: `Pregunta: ¿dónde has visto ${t}? ¿Para qué crees que sirve?`,
      explica: `Explica en 3 ideas simples de qué se trata ${t} y muestra un ejemplo concreto.`,
      practica: 'Exploradores: buscan ejemplos juntos.',
      reto: 'Mi mapa de ideas.',
      cierre: '¿Qué fue lo más interesante que descubriste?',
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
      inicio: 'Repasa lo descubierto en la unidad anterior.',
      explica: `Demuestra lentamente los pasos básicos de ${t} y por qué se hacen así.`,
      practica: 'Mira, copia, hazlo.',
      reto: 'Estaciones de práctica sin ayuda.',
      cierre: '¿Qué paso te costó más? ¿Cómo lo mejorarías?',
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
    clase: () => ({
      inicio: '¿Cuándo podrías usar lo aprendido fuera de la clase?',
      explica: 'Presenta la misión o el caso y lo que se espera lograr.',
      practica: 'Resuelve el caso con apoyo.',
      reto: 'Misión en casa de forma autónoma.',
      cierre: '¿Funcionó tu solución? ¿Qué harías distinto?',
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
    clase: () => ({
      inicio: 'Repasan todo lo aprendido en el ramo.',
      explica: 'Explica qué debe tener el proyecto y cómo se presentará.',
      practica: 'Planifica el proyecto contigo.',
      reto: 'Crea el proyecto y lo presenta.',
      cierre: 'Celebración y reflexión: ¿qué aprendiste en este ramo?',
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

Crea exactamente 4 unidades de dificultad creciente (conocer → practicar → aplicar → proyecto), muy prácticas y ligadas a la vida diaria, con seguridad adecuada a la edad.
Responde SOLO con un arreglo JSON válido, sin texto adicional, con este formato por unidad:
{
  "titulo": "…",
  "objetivo": "…",
  "duracion": "30 min",
  "materiales": ["…"],
  "actividades": [{ "titulo": "…", "desc": "…" }, { "titulo": "…", "desc": "…" }],
  "ideas": ["…", "…", "…"],
  "clase": { "inicio": "…", "explica": "…", "practica": "…", "reto": "…", "cierre": "…" },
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
    const c = u.clase ?? {}
    return {
      id: `${ramoId}-${i + 1}`,
      titulo: String(u.titulo),
      objetivo: String(u.objetivo ?? ''),
      duracion: String(u.duracion ?? '30 min'),
      materiales: arr(u.materiales),
      actividades: acts,
      ideas: arr(u.ideas),
      clase: { inicio: c.inicio ?? '', explica: c.explica ?? '', practica: c.practica ?? '', reto: c.reto ?? '', cierre: c.cierre ?? '' },
      evaluacion: arr(u.evaluacion),
      ...(u.seguridad && { seguridad: String(u.seguridad) }),
    }
  })
}
