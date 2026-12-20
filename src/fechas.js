// Fechas locales en formato YYYY-MM-DD
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const hoy = () => iso(new Date())
export const aFecha = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const sumarDias = (s, n) => { const d = aFecha(s); d.setDate(d.getDate() + n); return iso(d) }
export const lunesDe = (s) => { const d = aFecha(s); const dia = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dia); return iso(d) }
export const diasCortos = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
export const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
export const bonita = (s) => aFecha(s).toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' })
// Trimestre del plan según el mes (ene–feb cuenta como preparación del T1)
export const trimestreActual = (s = hoy()) => { const m = aFecha(s).getMonth() + 1; return m === 12 ? 4 : m >= 9 ? 3 : m >= 6 ? 2 : 1 }
export const minutos = (dur) => parseInt(dur, 10) || 30
