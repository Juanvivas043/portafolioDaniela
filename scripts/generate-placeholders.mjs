#!/usr/bin/env node
/**
 * Genera los marcadores de posicion del portafolio y los iconos de marca.
 *
 * No hay fotografia real todavia. En lugar de rectangulos planos, cada archivo
 * se compone como un SVG editorial (degradado de paleta, trama de grano, una
 * figura geometrica y la etiqueta del proyecto) y se rasteriza con sharp.
 *
 * Es determinista: la semilla sale del nombre del archivo, asi que dos
 * ejecuciones producen el mismo resultado y el diff del repositorio queda
 * limpio. Cuando lleguen las fotos reales basta con dejarlas en `assets/raw/`
 * y correr `npm run media`; este script solo cubre el hueco mientras tanto.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES = path.join(ROOT, 'public', 'images')
const PROJECTS = path.join(IMAGES, 'proyectos')

/* -------------------------------------------------------------------------- */
/* Paleta                                                                      */
/* -------------------------------------------------------------------------- */

const C = {
  // Toda la rampa vive dentro del vino, de mas profundo a mas abierto. El crema
  // y el rosa palo entran solo como reflejo y como trazo, nunca como masa: si
  // dominan, la imagen deja de leerse como vinotinto.
  paper: '#e6d4ac', // crema, solo trazo
  blush: '#d0b597', // crema sombreado, solo reflejo
  void: '#26030e', // vino casi negro
  carbon: '#340414',
  plumDeep: '#43041a',
  plum: '#50051e', // el vino de marca
  mauve: '#63182c',
  mauveSoft: '#7a2c3c',
  rose: '#93404f', // el vino mas abierto
}

/**
 * Rampas de tres paradas. El indice sale de la semilla del archivo.
 *
 * `tone` no es decorativo: reparte la coleccion en tres niveles de luminosidad
 * para que la maqueta no acabe siendo veintidos variaciones del mismo malva.
 * `mid` desplaza la parada central, que es la que domina el area visible.
 */
const RAMPS = [
  { tone: 'oscuro', mid: 0.62, stops: [C.void, C.carbon, C.plum] },
  { tone: 'oscuro', mid: 0.55, stops: [C.void, C.plumDeep, C.mauve] },
  { tone: 'oscuro', mid: 0.7, stops: [C.carbon, C.plum, C.mauveSoft] },
  { tone: 'oscuro', mid: 0.48, stops: [C.void, C.plumDeep, C.plum] },
  { tone: 'medio', mid: 0.45, stops: [C.plumDeep, C.plum, C.mauveSoft] },
  { tone: 'medio', mid: 0.5, stops: [C.carbon, C.plum, C.rose] },
  { tone: 'medio', mid: 0.4, stops: [C.plum, C.mauve, C.rose] },
  { tone: 'medio', mid: 0.38, stops: [C.plumDeep, C.mauveSoft, C.rose] },
  { tone: 'medio', mid: 0.42, stops: [C.carbon, C.mauve, C.mauveSoft] },
]

const SERIF = "Georgia, 'Times New Roman', 'Liberation Serif', serif"

/* -------------------------------------------------------------------------- */
/* Aleatoriedad con semilla                                                    */
/* -------------------------------------------------------------------------- */

function fnv1a(text) {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

/** PRNG de 32 bits. Sustituye a Math.random para que la salida sea estable. */
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const pick = (rand, list) => list[Math.floor(rand() * list.length) % list.length]
const between = (rand, min, max) => min + rand() * (max - min)
const round = (n) => Math.round(n * 100) / 100

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/* -------------------------------------------------------------------------- */
/* Piezas del SVG                                                              */
/* -------------------------------------------------------------------------- */

/** Convierte un angulo en las coordenadas x1/y1/x2/y2 de un linearGradient. */
function gradientVector(angleDeg) {
  const a = (angleDeg * Math.PI) / 180
  const dx = Math.cos(a) / 2
  const dy = Math.sin(a) / 2
  return {
    x1: round(0.5 - dx),
    y1: round(0.5 - dy),
    x2: round(0.5 + dx),
    y2: round(0.5 + dy),
  }
}

/**
 * Figura de composicion. Cambia por archivo para que la coleccion no se lea
 * como una plantilla repetida.
 */
function geometry(variant, w, h, rand, stroke, k) {
  const s = Math.min(w, h)
  const thin = Math.max(1, round(s * 0.0026))
  /* El trazo se sube en las rampas oscuras y se baja en las claras: la misma
     opacidad no se lee igual sobre void que sobre blush. */
  const op = (value) => round(Math.min(0.92, value * k))
  const parts = []

  if (variant === 'arcos') {
    const cx = round(w * between(rand, 0.55, 1.05))
    const cy = round(h * between(rand, -0.05, 0.45))
    const count = 5 + Math.floor(rand() * 4)
    const step = s * between(rand, 0.09, 0.14)
    for (let i = 0; i < count; i += 1) {
      const r = round(s * 0.18 + step * i)
      parts.push(
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.5 - i * 0.04)}"/>`,
      )
    }
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${round(s * 0.11)}" fill="${stroke}" opacity="${op(0.2)}"/>`)
  } else if (variant === 'circunferencias') {
    const count = 3 + Math.floor(rand() * 3)
    for (let i = 0; i < count; i += 1) {
      const r = round(s * between(rand, 0.16, 0.36))
      const cx = round(between(rand, w * 0.18, w * 0.86))
      const cy = round(between(rand, h * 0.16, h * 0.84))
      parts.push(
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.48)}"/>`,
      )
    }
  } else if (variant === 'diagonales') {
    const angle = pick(rand, [-62, -38, 38, 62])
    const gap = round(s * between(rand, 0.045, 0.075))
    const span = Math.ceil((w + h * 2) / gap)
    const lines = []
    for (let i = 0; i < span; i += 1) {
      const x = round(-h + i * gap)
      lines.push(
        `<line x1="${x}" y1="${-h}" x2="${x}" y2="${round(h * 2)}" stroke="${stroke}" stroke-width="${thin}" opacity="${i % 4 === 0 ? op(0.55) : op(0.22)}"/>`,
      )
    }
    parts.push(`<g transform="rotate(${angle} ${round(w / 2)} ${round(h / 2)})">${lines.join('')}</g>`)
  } else if (variant === 'reticula') {
    const cols = 3 + Math.floor(rand() * 3)
    const rows = 4 + Math.floor(rand() * 3)
    const x0 = round(w * 0.12)
    const y0 = round(h * 0.16)
    const gw = round(w * 0.76)
    const gh = round(h * 0.68)
    for (let i = 0; i <= cols; i += 1) {
      const x = round(x0 + (gw / cols) * i)
      parts.push(
        `<line x1="${x}" y1="${y0}" x2="${x}" y2="${round(y0 + gh)}" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.36)}"/>`,
      )
    }
    for (let i = 0; i <= rows; i += 1) {
      const y = round(y0 + (gh / rows) * i)
      parts.push(
        `<line x1="${x0}" y1="${y}" x2="${round(x0 + gw)}" y2="${y}" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.36)}"/>`,
      )
    }
    parts.push(
      `<rect x="${round(x0 + (gw / cols) * Math.floor(rand() * cols))}" y="${round(y0 + (gh / rows) * Math.floor(rand() * rows))}" width="${round(gw / cols)}" height="${round(gh / rows)}" fill="${stroke}" opacity="${op(0.24)}"/>`,
    )
  } else {
    /* 'eclipse': un disco solido y un anillo desplazado. */
    const r = round(s * between(rand, 0.24, 0.34))
    const cx = round(between(rand, w * 0.3, w * 0.72))
    const cy = round(between(rand, h * 0.32, h * 0.66))
    const off = round(r * between(rand, 0.22, 0.42))
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${stroke}" opacity="${op(0.18)}"/>`)
    parts.push(
      `<circle cx="${round(cx + off)}" cy="${round(cy - off)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.58)}"/>`,
    )
    parts.push(
      `<line x1="${round(cx - r * 1.6)}" y1="${cy}" x2="${round(cx + r * 1.6)}" y2="${cy}" stroke="${stroke}" stroke-width="${thin}" opacity="${op(0.42)}"/>`,
    )
  }

  return parts.join('')
}

/** Silueta humana abstracta: ovalo + torso. Nunca pretende ser una foto. */
function figure(w, h, rand, light) {
  const line = light ? C.plum : C.blush
  const fill = light ? C.plum : C.paper
  const cx = round(w * between(rand, 0.42, 0.56))
  const headR = round(w * 0.155)
  const headCy = round(h * 0.315)
  const top = round(headCy + headR * 1.5)
  const bw = round(w * 0.31)
  const torso =
    `M ${round(cx - bw)} ${h} ` +
    `C ${round(cx - bw)} ${round(top + bw * 0.2)}, ${round(cx - bw * 0.6)} ${top}, ${cx} ${top} ` +
    `C ${round(cx + bw * 0.6)} ${top}, ${round(cx + bw)} ${round(top + bw * 0.2)}, ${round(cx + bw)} ${h} Z`
  const thin = Math.max(1, round(Math.min(w, h) * 0.0026))

  return [
    /* Bloque de color que corta la figura por la cintura: collage, no retrato. */
    `<rect x="0" y="${round(h * 0.63)}" width="${w}" height="${round(h * 0.14)}" fill="${light ? C.plumDeep : C.rose}" opacity="0.22"/>`,
    `<path d="${torso}" fill="${fill}" opacity="0.12"/>`,
    `<path d="${torso}" fill="none" stroke="${line}" stroke-width="${thin}" opacity="0.6"/>`,
    `<ellipse cx="${cx}" cy="${headCy}" rx="${headR}" ry="${round(headR * 1.18)}" fill="${fill}" opacity="0.12"/>`,
    `<ellipse cx="${cx}" cy="${headCy}" rx="${headR}" ry="${round(headR * 1.18)}" fill="none" stroke="${line}" stroke-width="${thin}" opacity="0.65"/>`,
    `<circle cx="${cx}" cy="${headCy}" r="${round(headR * 1.9)}" fill="none" stroke="${line}" stroke-width="${thin}" opacity="0.28"/>`,
  ].join('')
}

/* -------------------------------------------------------------------------- */
/* Composicion completa                                                        */
/* -------------------------------------------------------------------------- */

function compose({ w, h, kind, label, tag, seedKey }) {
  const seed = fnv1a(seedKey)
  const rand = mulberry32(seed)
  const ramp = RAMPS[seed % RAMPS.length]
  const angle = round(between(rand, 0, 360))
  const g = gradientVector(angle)
  const s = Math.min(w, h)
  const margin = round(s * 0.055)
  const base = Math.max(10, round(s * 0.019))
  const variant = pick(rand, ['arcos', 'circunferencias', 'diagonales', 'reticula', 'eclipse'])
  const turbSeed = seed % 9999
  const thin = Math.max(1, round(s * 0.0022))

  /* Cada tono necesita su propio tratamiento de halo, vineta y trazo, o el
     ajuste que salva a las rampas oscuras arrasa a las claras. */
  /* Ya no hay rampas claras: todas son vino, asi que el halo y el trazo van
     siempre en los tonos abiertos, que es lo unico que se lee encima. */
  const dark = ramp.tone === 'oscuro'
  const glowColor = C.blush
  const glowAlpha = dark ? 0.26 : 0.2
  const vignetteAlpha = dark ? 0.34 : 0.44
  const strokeColor = pick(rand, [C.blush, C.paper])
  const strokeK = dark ? 1.35 : 1.1

  const glowCx = round(between(rand, 0.15, 0.85) * 100)
  const glowCy = round(between(rand, 0.15, 0.85) * 100)

  const layers = [
    `<rect width="${w}" height="${h}" fill="${C.void}"/>`,
    `<rect width="${w}" height="${h}" fill="url(#ramp)"/>`,
    `<rect width="${w}" height="${h}" fill="url(#glow)"/>`,
  ]

  // Sin rampas claras, la silueta se dibuja siempre en los tonos abiertos.
  if (kind === 'portrait') layers.push(figure(w, h, rand, false))
  layers.push(geometry(variant, w, h, rand, strokeColor, strokeK))

  /* Bandas de oscurecimiento: garantizan contraste del texto sobre cualquier
     rampa, incluidas las que terminan en blush, y de paso encuadran la imagen
     como una pagina de revista. */
  layers.push(
    `<rect width="${w}" height="${round(h * 0.26)}" fill="url(#scrimTop)"/>`,
    `<rect y="${round(h * 0.62)}" width="${w}" height="${round(h * 0.38)}" fill="url(#scrimBottom)"/>`,
    `<rect width="${round(w * 0.16)}" height="${h}" fill="url(#scrimLeft)"/>`,
    `<rect x="${margin}" y="${margin}" width="${round(w - margin * 2)}" height="${round(h - margin * 2)}" fill="none" stroke="${C.blush}" stroke-width="${thin}" opacity="0.28"/>`,
  )

  if (kind === 'og') {
    const nameSize = round(h * 0.155)
    const roleSize = round(h * 0.038)
    layers.push(
      `<line x1="${margin}" y1="${round(h * 0.34)}" x2="${round(w * 0.32)}" y2="${round(h * 0.34)}" stroke="${C.rose}" stroke-width="${round(thin * 1.6)}" opacity="0.9"/>`,
      `<text x="${margin}" y="${round(h * 0.3)}" font-family="${SERIF}" font-size="${roleSize}" letter-spacing="${round(roleSize * 0.34)}" fill="${C.rose}">PORTAFOLIO</text>`,
      `<text x="${margin}" y="${round(h * 0.58)}" font-family="${SERIF}" font-size="${nameSize}" fill="${C.paper}">Daniela Jim&#233;nez</text>`,
      `<text x="${margin}" y="${round(h * 0.72)}" font-family="${SERIF}" font-size="${roleSize}" letter-spacing="${round(roleSize * 0.3)}" fill="${C.blush}">CREADORA DE CONTENIDO</text>`,
      `<text x="${round(w - margin)}" y="${round(h - margin * 0.9)}" text-anchor="end" font-family="${SERIF}" font-size="${round(roleSize * 0.8)}" letter-spacing="${round(roleSize * 0.22)}" fill="${C.blush}" opacity="0.7">${w} &#215; ${h}</text>`,
    )
  } else {
    layers.push(
      `<line x1="${margin}" y1="${round(h - margin * 2.1)}" x2="${round(w - margin)}" y2="${round(h - margin * 2.1)}" stroke="${C.blush}" stroke-width="${thin}" opacity="0.45"/>`,
      `<text x="${margin}" y="${round(h - margin * 1.15)}" font-family="${SERIF}" font-size="${base}" letter-spacing="${round(base * 0.3)}" fill="${C.blush}">${escapeXml(label)}</text>`,
      `<text x="${round(w - margin)}" y="${round(h - margin * 1.15)}" text-anchor="end" font-family="${SERIF}" font-size="${base}" letter-spacing="${round(base * 0.18)}" fill="${C.blush}" opacity="0.75">${w} &#215; ${h}</text>`,
      `<text x="${margin}" y="${round(margin * 1.9)}" font-family="${SERIF}" font-size="${base}" letter-spacing="${round(base * 0.3)}" fill="${C.rose}">${escapeXml(tag)}</text>`,
      /* Etiqueta rotada en el margen: recurso editorial, y deja claro que la
         imagen es provisional sin tener que abrirla a tamano completo. */
      `<text transform="translate(${round(margin * 0.95)} ${round(h * 0.72)}) rotate(-90)" font-family="${SERIF}" font-size="${round(base * 0.85)}" letter-spacing="${round(base * 0.42)}" fill="${C.paper}" opacity="0.62">MARCADOR DE POSICI&#211;N</text>`,
    )
  }

  layers.push(
    `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.11"/>`,
    `<rect width="${w}" height="${h}" fill="url(#vignette)"/>`,
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<linearGradient id="ramp" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">
<stop offset="0" stop-color="${ramp.stops[0]}"/>
<stop offset="${ramp.mid}" stop-color="${ramp.stops[1]}"/>
<stop offset="1" stop-color="${ramp.stops[2]}"/>
</linearGradient>
<radialGradient id="glow" cx="${glowCx}%" cy="${glowCy}%" r="62%">
<stop offset="0" stop-color="${glowColor}" stop-opacity="${glowAlpha}"/>
<stop offset="1" stop-color="${glowColor}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="scrimTop" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${C.void}" stop-opacity="0.62"/>
<stop offset="1" stop-color="${C.void}" stop-opacity="0"/>
</linearGradient>
<linearGradient id="scrimBottom" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${C.void}" stop-opacity="0"/>
<stop offset="1" stop-color="${C.void}" stop-opacity="0.78"/>
</linearGradient>
<linearGradient id="scrimLeft" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="${C.void}" stop-opacity="0.62"/>
<stop offset="1" stop-color="${C.void}" stop-opacity="0"/>
</linearGradient>
<radialGradient id="vignette" cx="50%" cy="48%" r="76%">
<stop offset="0.55" stop-color="${C.void}" stop-opacity="0"/>
<stop offset="1" stop-color="${C.void}" stop-opacity="${vignetteAlpha}"/>
</radialGradient>
<filter id="grain" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${turbSeed}" stitchTiles="stitch"/>
<feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.7 0.7 0.7 0 -0.42"/>
</filter>
</defs>
${layers.join('\n')}
</svg>`
}

/* -------------------------------------------------------------------------- */
/* Inventario                                                                  */
/* -------------------------------------------------------------------------- */

const PROJECT_LIST = [
  { slug: 'lanzamiento-lumina', client: 'LUMINA SKINCARE', title: 'LANZAMIENTO' },
  { slug: 'serie-ritual-diario', client: 'LUMINA SKINCARE', title: 'RITUAL DIARIO' },
  { slug: 'voz-de-marca-nordo', client: 'NORDO CAFÉ', title: 'VOZ DE MARCA' },
  { slug: 'documental-oficios', client: 'FUNDACIÓN RAÍZ', title: 'OFICIOS' },
  { slug: 'rebrand-casa-flor', client: 'CASA FLOR', title: 'REBRAND' },
  { slug: 'formato-vertical-arena', client: 'ARENA ESTUDIO', title: 'FORMATO VERTICAL' },
]

const items = [
  { file: 'portrait-principal.webp', w: 900, h: 1200, kind: 'portrait', tag: 'RETRATO 01', label: 'DANIELA JIMÉNEZ' },
  { file: 'portrait-secundario.webp', w: 800, h: 1000, kind: 'portrait', tag: 'RETRATO 02', label: 'DANIELA JIMÉNEZ · ESTUDIO' },
  { file: 'textura-hero.webp', w: 1400, h: 1800, kind: 'texture', tag: 'TEXTURA', label: 'CABECERA · FONDO' },
  { file: 'og.webp', w: 1200, h: 630, kind: 'og', tag: 'OPEN GRAPH', label: 'DANIELA JIMÉNEZ' },
]

/**
 * Portadas de las disciplinas del portafolio.
 *
 * El sitio ya no lista proyectos sueltos en la home: lista categorias, y cada
 * una necesita su propia imagen. Van en `categorias/` y no en `proyectos/` para
 * que al llegar la fotografia real se pueda sustituir un grupo sin tocar el
 * otro.
 */
const CATEGORY_LIST = [
  { slug: 'social-media', label: 'SOCIAL MEDIA' },
  { slug: 'audiovisual', label: 'AUDIOVISUAL' },
  { slug: 'copywriting', label: 'COPYWRITING' },
  { slug: 'campana', label: 'CAMPAÑA' },
  { slug: 'branding', label: 'BRANDING' },
]

CATEGORY_LIST.forEach((category, index) => {
  const n = String(index + 1).padStart(2, '0')
  items.push({
    file: `categorias/${category.slug}-cover.webp`,
    w: 1400,
    h: 1050,
    kind: 'cover',
    tag: `${n} · DISCIPLINA`,
    label: category.label,
  })
})

PROJECT_LIST.forEach((project, index) => {
  const n = String(index + 1).padStart(2, '0')
  const label = `${project.client} — ${project.title}`
  items.push(
    { file: `proyectos/${project.slug}-cover.webp`, w: 1400, h: 1050, kind: 'cover', tag: `${n} · PORTADA`, label },
    { file: `proyectos/${project.slug}-01.webp`, w: 1200, h: 1500, kind: 'still', tag: `${n} · PIEZA 01`, label },
    { file: `proyectos/${project.slug}-02.webp`, w: 1600, h: 900, kind: 'still', tag: `${n} · PIEZA 02`, label },
  )
})

/* -------------------------------------------------------------------------- */
/* Iconos de marca                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Monograma «D» dibujado como path y no como texto: asi el icono se ve igual
 * en cualquier dispositivo sin depender de las tipografias instaladas.
 * Trazo grueso en la vertical y fino en las horizontales, como la serif del
 * sitio. Se usa `fill-rule="evenodd"` para vaciar el ojo de la letra.
 */
const MONOGRAM =
  /* Asta con sus dos remates. Los subtrazos no se solapan entre si: con
     `evenodd` cualquier solape se restaria en vez de sumarse. */
  'M12 12 H26 V52 H12 V48.5 H17 V15.5 H12 Z ' +
  /* Panza, tangente al asta en x=26. */
  'M26 12 C43 12 52 20 52 32 C52 44 43 52 26 52 Z ' +
  /* Ojo de la letra: `evenodd` lo vacia. */
  'M26 18.5 C36 18.5 42 23 42 32 C42 41 36 45.5 26 45.5 Z'

function iconSvg({ size, radius, bleed }) {
  /* El icono de Apple se recorta con mascara: el monograma se reduce para que
     las esquinas del recorte no se lo coman. */
  const scale = bleed ? 0.62 : 1
  const offset = bleed ? (size - size * scale) / 2 : 0
  const k = round((size / 64) * scale)
  const inset = round(size * 0.055)
  const glyph = `<path d="${MONOGRAM}" fill="${C.blush}" fill-rule="evenodd"/>`
  const placed =
    k === 1 && offset === 0
      ? glyph
      : `<g transform="translate(${round(offset)} ${round(offset)}) scale(${k})">${glyph}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${C.plumDeep}"/>
<stop offset="0.55" stop-color="${C.plum}"/>
<stop offset="1" stop-color="${C.mauve}"/>
</linearGradient>
</defs>
<rect width="${size}" height="${size}" rx="${radius}" fill="url(#bg)"/>
<rect x="${inset}" y="${inset}" width="${round(size - inset * 2)}" height="${round(size - inset * 2)}" rx="${round(Math.max(0, radius - inset))}" fill="none" stroke="${C.rose}" stroke-width="${round(size * 0.016)}" opacity="0.55"/>
${placed}
</svg>`
}

/* -------------------------------------------------------------------------- */
/* Ejecucion                                                                   */
/* -------------------------------------------------------------------------- */

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} kB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

async function main() {
  // Las carpetas se derivan de la propia lista en vez de enumerarse a mano:
  // anadir un grupo nuevo de imagenes no deberia obligar a acordarse de esto.
  const dirs = new Set(items.map((item) => path.dirname(path.join(IMAGES, item.file))))
  for (const dir of dirs) await mkdir(dir, { recursive: true })

  let total = 0
  for (const item of items) {
    const svg = compose({ ...item, seedKey: item.file })
    /* Calidad estable por archivo dentro del rango acordado (78-86). */
    const quality = item.kind === 'og' ? 86 : 78 + (fnv1a(item.file) % 9)
    const info = await sharp(Buffer.from(svg)).webp({ quality, effort: 6 }).toFile(path.join(IMAGES, item.file))
    total += info.size
    console.log(`  ${item.file.padEnd(44)} ${item.w}x${item.h}`.padEnd(64) + `q${quality}  ${formatBytes(info.size)}`)
  }

  console.log(`\n  ${items.length} imagenes generadas · ${formatBytes(total)}\n`)

  /* Los iconos se generan aqui para que el favicon, el icono de Next y el de
     Apple no puedan quedar desincronizados entre si. */
  const favicon = iconSvg({ size: 64, radius: 8, bleed: false })
  await writeFile(path.join(ROOT, 'public', 'favicon.svg'), `${favicon}\n`, 'utf8')
  await writeFile(path.join(ROOT, 'src', 'app', 'icon.svg'), `${favicon}\n`, 'utf8')
  const apple = await sharp(Buffer.from(iconSvg({ size: 180, radius: 0, bleed: true })))
    .png({ compressionLevel: 9 })
    .toFile(path.join(ROOT, 'src', 'app', 'apple-icon.png'))
  console.log(`  iconos: favicon.svg · icon.svg · apple-icon.png (${formatBytes(apple.size)})\n`)
}

main().catch((error) => {
  console.error('[generate-placeholders] fallo:', error)
  process.exitCode = 1
})
