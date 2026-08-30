#!/usr/bin/env node
/**
 * Reescribe `src/content/generated/blur.ts` con un LQIP por imagen.
 *
 * Recorre `public/images/` y reduce cada archivo a 16px de ancho en WebP de
 * calidad 20. El resultado pesa unos cientos de bytes y viaja en el HTML, asi
 * que Next puede pintar el hueco desenfocado antes de descargar nada.
 *
 * Las claves salen ordenadas alfabeticamente: el archivo se regenera entero en
 * cada ejecucion y sin un orden fijo el diff seria ruido puro.
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES = path.join(ROOT, 'public', 'images')
const TARGET = path.join(ROOT, 'src', 'content', 'generated', 'blur.ts')

const SUPPORTED = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif'])
const LQIP_WIDTH = 16
const LQIP_QUALITY = 20

const HEADER = `/**
 * ARCHIVO GENERADO — no editar a mano.
 *
 * Lo reescribe \`npm run media:manifest\` recorriendo \`public/images/\`. Contiene
 * un LQIP (Low Quality Image Placeholder) por imagen: un WebP diminuto en
 * base64 que Next pinta desenfocado mientras descarga la imagen real.
 *
 * Se mantiene como manifiesto y no como import estatico porque las imagenes
 * viven en \`public/\`: asi se puede sustituir un archivo sin tocar codigo, y
 * basta con volver a ejecutar \`npm run media\`.
 */`

/** Recorre un directorio devolviendo rutas relativas a su raiz. */
async function walk(dir, base = dir) {
  const out = []
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch (error) {
    if (error.code === 'ENOENT') return out
    throw error
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...(await walk(full, base)))
    } else if (entry.isFile() && !entry.name.startsWith('.')) {
      out.push(path.relative(base, full))
    }
  }
  return out
}

async function main() {
  const files = (await walk(IMAGES)).filter((f) => SUPPORTED.has(path.extname(f).toLowerCase()))

  const entries = []
  for (const rel of files) {
    /* La clave es la ruta publica tal cual la escribe `image()` en el
       contenido, siempre con barras normales aunque el script corra en Windows. */
    const key = `/images/${rel.split(path.sep).join('/')}`
    const absolute = path.join(IMAGES, rel)
    const buffer = await sharp(absolute)
      .resize({ width: LQIP_WIDTH })
      .webp({ quality: LQIP_QUALITY, effort: 6 })
      .toBuffer()

    /* Huella del archivo, no de la fecha: si el contenido no cambia el diff
       queda vacio, y si cambia la URL cambia con el. Es lo que permite servir
       las imagenes con cache de un ano sin que el navegador se quede con una
       version vieja. */
    const version = createHash('sha1').update(await readFile(absolute)).digest('hex').slice(0, 8)

    entries.push([key, `data:image/webp;base64,${buffer.toString('base64')}`, version])
  }

  entries.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))

  const body = entries.map(([key, value]) => `  '${key}': '${value}',`).join('\n')
  const versions = entries.map(([key, , version]) => `  '${key}': '${version}',`).join('\n')
  const contents =
    `${HEADER}\nexport const blurMap: Record<string, string> = ${
      entries.length === 0 ? '{}' : `{\n${body}\n}`
    }\n\n` +
    `/**\n * Huella del contenido de cada imagen. \`image()\` la anade a la URL como\n` +
    ` * \`?v=\`, de modo que al cambiar un archivo cambia su URL y el navegador\n` +
    ` * vuelve a pedirlo pese a la cache larga.\n */\n` +
    `export const versionMap: Record<string, string> = ${
      entries.length === 0 ? '{}' : `{\n${versions}\n}`
    }\n`

  await mkdir(path.dirname(TARGET), { recursive: true })
  await writeFile(TARGET, contents, 'utf8')

  const bytes = Buffer.byteLength(contents, 'utf8')
  console.log(`\n  ${entries.length} LQIP escritos en src/content/generated/blur.ts`)
  console.log(`  peso del manifiesto: ${(bytes / 1024).toFixed(1)} kB\n`)

  if (entries.length === 0) {
    console.log('  No habia imagenes en public/images/. Ejecuta antes npm run media:generate.\n')
  }
}

main().catch((error) => {
  console.error('[build-blur-manifest] fallo:', error)
  process.exitCode = 1
})
