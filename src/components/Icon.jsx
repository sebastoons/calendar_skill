// Set de íconos lineales (24×24, trazo 2) dibujado a mano para la app.
const P = {
  inicio: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h5v-6h4v6h5V9.5" /></>,
  calendario: <><rect x="3" y="4.5" width="18" height="17" rx="2.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></>,
  libro: <><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z" /><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3" /></>,
  grafico: <><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 6-6" /></>,
  ajustes: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  mas: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
  izq: <path d="m15 6-6 6 6 6" />,
  der: <path d="m9 6 6 6-6 6" />,
  abajo: <path d="m6 9 6 6 6-6" />,
  arriba: <path d="m6 15 6-6 6 6" />,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  objetivo: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  magia: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="m6 6 2 2M16 16l2 2M6 18l2-2M16 8l2-2" /></>,
  editar: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>,
  basura: <><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>,
  ocultar: <><path d="M3 3l18 18" /><path d="M10.6 5.1A10 10 0 0 1 12 5c5 0 9 5 9 7a9 9 0 0 1-2.2 3.2M6.6 6.6C4.4 8 3 10.4 3 12c0 2 4 7 9 7a9 9 0 0 0 4.4-1.1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  deshacer: <><path d="M4 9h11a5 5 0 0 1 0 10H8" /><path d="M8 5 4 9l4 4" /></>,
  bajar: <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M4 21h16" /></>,
  subir: <><path d="M12 15V3M7 8l5-5 5 5" /><path d="M4 21h16" /></>,
  nube: <path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-1 9.5z" />,
  sinNube: <><path d="M3 3l18 18" /><path d="M8.5 6.6A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1 2.2 7.6M17 18H7a4.5 4.5 0 0 1-1.3-8.8" /></>,
  sync: <><path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></>,
  alerta: <><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17h.01" /></>,
  copiar: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  movil: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  lista: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  mapa: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  evaluar: <><rect x="5" y="4" width="14" height="18" rx="2" /><path d="M9 2.5h6v3H9z" /><path d="m9 13 2 2 4-4" /></>,
  idea: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
  notas: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></>,
  buscar: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  estrella: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />,
  ritmo: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  guardar: <><path d="M5 3h11l3 3v15H5z" /><path d="M8 3v5h7V3M8 21v-7h8v7" /></>,
  jugar: <path d="M7 4v16l13-8z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5h.01" /></>,
  ia: <><rect x="5" y="7" width="14" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15.5h5" /></>,
  salir: <><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11" /></>,
  // Áreas
  billetera: <><path d="M3 7a2 2 0 0 1 2-2h13v4" /><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M16 13.5h.01" /></>,
  escudo: <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />,
  martillo: <><path d="m14 7-9.5 9.5a1.8 1.8 0 0 0 2.5 2.5L16.5 9.5" /><path d="M13 4h4l4 4-3 3-2-2-3 1-1-1 1-3z" /></>,
  mente: <><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z" /><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  // Ramos
  monedas: <><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M15 11.2c3.1.3 6 1.5 6 2.8v4c0 1.7-2.7 3-6 3-2.3 0-4.3-.6-5.3-1.6" /></>,
  cohete: <><path d="M12 15c5-3 8-7 8-12-5 0-9 3-12 8z" /><path d="M8 11H4l2-4h5M13 16v4l4-2v-5" /><path d="M7 17c-2 0-3 1-3 3 2 0 3-1 3-3z" /></>,
  tendencia: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  balanza: <><path d="M12 3v18M7 21h10M5 7h14M12 5.5V7" /><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" /></>,
  boleta: <><path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z" /><path d="M9 7.5h6M9 11.5h6M9 15.5h3" /></>,
  puno: <><path d="M7 11V7a1.5 1.5 0 0 1 3 0v3M10 10V6a1.5 1.5 0 0 1 3 0v4M13 10V7a1.5 1.5 0 0 1 3 0v4" /><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2.5a1.5 1.5 0 0 1 2-1.4" /></>,
  ubicacion: <><path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  botiquin: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M12 10.5v6M9 13.5h6" /></>,
  candado: <><rect x="5" y="10.5" width="14" height="10.5" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2" /></>,
  carpa: <><path d="M12 3 2 21h20z" /><path d="M12 3v18M9 21l3-6 3 6" /></>,
  olla: <><path d="M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" /><path d="M2 10h20M9 6.5c0-1 1-1.5 1-2.5M14 6.5c0-1 1-1.5 1-2.5" /></>,
  manzana: <><path d="M12 7c-1.5-1-5-1.5-6.5 1.5S5 16 8 19.5c1.2 1.4 2.5 1.5 4 .7 1.5.8 2.8.7 4-.7 3-3.5 4-8 2.5-11S13.5 6 12 7z" /><path d="M12 7c0-2 1-3.5 3-4" /></>,
  llave: <><path d="M14.5 6.5a4.5 4.5 0 0 0 5.8 5.8L13 19.6a2 2 0 0 1-2.8 0l-.8-.8a2 2 0 0 1 0-2.8l7.3-7.3" /><path d="M14.5 6.5 17 4l3 3-2.5 2.5" /></>,
  tijeras: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.2 8.2 20 20M8.2 15.8 20 4" /></>,
  engranaje: <><circle cx="12" cy="12" r="3.5" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  microfono: <><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" /></>,
  apreton: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2L15 11l-3 1-2-2 3-3 3 .5L19 5l3 3-2 4" /><path d="m5 5-3 3 4 5 5 5a1.4 1.4 0 0 0 2-2" /><path d="M5 5l3 1" /></>,
  corazon: <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z" />,
  ajedrez: <><path d="M8 21h8M7 18h10l-1-4H8z" /><path d="M9 14 8 9h8l-1 5M10 9V6h4v3M12 3v3" /></>,
  lupa: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4M8.5 11h5" /></>,
  foco: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></>,
  teclado: <><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></>,
  codigo: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  documento: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h6M9 16h6" /></>,
  semilla: <><path d="M12 21v-9" /><path d="M12 12C12 7 8 4 4 4c0 5 3 8 8 8zM12 14c0-4 3-7 8-7 0 4-3 7-8 7z" /></>,
  musica: <><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></>,
  pincel: <><path d="M18.5 3.5a2 2 0 0 1 2.8 2.8L12 15.6 9.4 13z" /><path d="M9.4 13C6 13 5.5 16 5 18c-.3 1.2-1.5 2-2 2.5 3 .5 7 0 8.5-2.5.7-1.2.6-2.4.5-2.4" /></>,
  pelota: <><circle cx="12" cy="12" r="9" /><path d="M3.5 9c3 1.5 5.5 4.5 6 12M20.5 9c-5 0-9-2-11-5.5M14 20.5c0-5 2.5-9 6.5-10" /></>,
  planeta: <><circle cx="12" cy="12" r="6" /><path d="M5 15c-2.5 2-3 3.5-2.5 4.2.9 1.3 6.2-.8 11.8-4.8S23 5.9 22 4.6c-.5-.7-2-.6-4.4.7" /></>,
}

export const nombresIconos = Object.keys(P)

export default function Icon({ n, size = 20, className = '', ...rest }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {P[n] ?? P.estrella}
    </svg>
  )
}

// Ícono por área / ramo (los ramos propios guardan el nombre del ícono)
const porId = {
  dinero: 'billetera', seguridad: 'escudo', oficios: 'martillo', mente: 'mente', tecnologia: 'chip',
  fin: 'monedas', emp: 'cohete', inv: 'tendencia', ley: 'balanza', imp: 'boleta',
  def: 'puno', cal: 'ubicacion', aux: 'botiquin', cib: 'candado', ref: 'carpa',
  coc: 'olla', nut: 'manzana', her: 'llave', cos: 'tijeras', mec: 'engranaje',
  ora: 'microfono', neg: 'apreton', emo: 'corazon', est: 'ajedrez', cri: 'lupa',
  enf: 'foco', tec: 'teclado', cod: 'codigo', ofi: 'documento', ia: 'ia',
}
export const iconoDe = (x) => porId[x.id] ?? (P[x.icono] ? x.icono : 'estrella')

// Íconos que se pueden elegir para un ramo propio
export const iconosRamo = ['estrella', 'semilla', 'musica', 'pincel', 'pelota', 'planeta', 'olla', 'llave', 'tijeras', 'engranaje',
  'monedas', 'cohete', 'balanza', 'botiquin', 'candado', 'carpa', 'microfono', 'corazon', 'ajedrez', 'lupa', 'codigo', 'documento', 'libro', 'idea']

// Ficha cuadrada con color del área
export const Ficha = ({ x, color, size = 'md' }) => (
  <span className={`ficha ficha-${size}`} style={{ '--c': color }}><Icon n={iconoDe(x)} size={size === 'lg' ? 28 : size === 'sm' ? 15 : 20} /></span>
)
