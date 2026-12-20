import dinero from './dinero.js'
import seguridad from './seguridad.js'
import oficios from './oficios.js'
import mente from './mente.js'
import tecnologia from './tecnologia.js'

// Clases detalladas por id de unidad (reemplazan la versión resumida del currículo)
export default { ...dinero, ...seguridad, ...oficios, ...mente, ...tecnologia }
