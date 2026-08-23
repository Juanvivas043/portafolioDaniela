#!/usr/bin/env node
/**
 * Optimiza los originales de `assets/raw/` hacia `public/`.
 *
 * Es la puerta de entrada de la fotografia y el video reales: se dejan los
 * archivos pesados en `assets/raw/` (que esta fuera del control de versiones)
 * y este script escribe las versiones ligeras que sirve el sitio, respetando
 * la estructura de subcarpetas.
 *
 *   assets/raw/proyectos/lumina-cover.jpg  ->  public/images/proyectos/lumina-cover.webp
 *   assets/raw/reel.mov                    ->  public/videos/reel.webm
 *
 * Los originales nunca se tocan. Tras ejecutarlo hay que regenerar el
 * manifiesto de desenfoque: `npm run media:manifest`.
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const RAW = path.join(ROOT, 'assets', 'raw')
const OUT_IMAGES = path.join(ROOT, 'public', 'images')
const OUT_VIDEOS = path.join(ROOT, 'public', 'videos')

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.avif', '.webp'])
const VIDEO_EXT = new Set(['.mp4', '.mov', '.avi', '.mkv', '.webm'])

const MAX_WIDTH = 2000
const WEBP_QUALITY = 82
const VIDEO_CRF = 32

/* -------------------------------------------------------------------------- */
/* Utilidades                                                                  */
/* -------------------------------------------------------------------------- */

/** Rutas siempre con barra normal en pantalla, tambien en Windows. */
const posix = (p) => p.split(path.sep).join('/')

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} kB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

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

/** `true` si el destino existe y es mas reciente que el origen. */
async function isUpToDate(source, dest) {
  try {
    const [src, dst] = await Promise.all([stat(source), stat(dest)])
    return dst.mtimeMs >= src.mtimeMs
  } catch {
    return false
  }
}

function hasBinary(name) {
  const probe = spawnSync(name, ['-version'], { stdio: 'ignore' })
  return !probe.error && probe.status === 0
}

/** `true` si el contenedor trae al menos una pista de audio. */
function hasAudioStream(file) {
  const probe = spawnSync(
    'ffprobe',
    ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', file],
    { encoding: 'utf8' },
  )
  if (probe.error || probe.status !== 0) return true
  return probe.stdout.trim().length > 0
}

/* -------------------------------------------------------------------------- */
/* Conversores                                                                 */
/* -------------------------------------------------------------------------- */

async function convertImage(source, dest) {
  await mkdir(path.dirname(dest), { recursive: true })
  /* `rotate()` sin argumentos aplica la orientacion EXIF y luego la descarta;
     sharp no copia el resto de metadatos salvo que se pida explicitamente. */
  const info = await sharp(source)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toFile(dest)
  return info.size
}

async function convertVideo(source, dest) {
  await mkdir(path.dirname(dest), { recursive: true })
  const args = [
    '-y',
    '-i', source,
    '-c:v', 'libvpx-vp9',
    '-crf', String(VIDEO_CRF),
    '-b:v', '0',
    '-row-mt', '1',
    '-deadline', 'good',
    '-cpu-used', '2',
    '-pix_fmt', 'yuv420p',
  ]
  if (hasAudioStream(source)) {
    args.push('-c:a', 'libopus', '-b:a', '96k')
  } else {
    args.push('-an')
  }
  args.push(dest)

  const run = spawnSync('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' })
  if (run.status !== 0) {
    throw new Error(`ffmpeg fallo con codigo ${run.status}\n${(run.stderr || '').slice(-800)}`)
  }
  return (await stat(dest)).size
}

/* -------------------------------------------------------------------------- */
/* Ejecucion                                                                   */
/* -------------------------------------------------------------------------- */

async function main() {
  const files = await walk(RAW)

  if (files.length === 0) {
    console.log('\n  assets/raw/ esta vacio: no hay nada que optimizar.')
    console.log('  Deja ahi los originales (jpg, png, mov, mp4...) y vuelve a ejecutar.\n')
    return
  }

  const images = files.filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
  const videos = files.filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase()))
  const ignored = files.length - images.length - videos.length

  const ffmpegReady = videos.length > 0 && hasBinary('ffmpeg')
  if (videos.length > 0 && !ffmpegReady) {
    console.log('\n  AVISO: ffmpeg no esta instalado, se saltan los videos.')
    console.log('  Instalalo en Windows con:  winget install Gyan.FFmpeg')
    console.log('  (o con  choco install ffmpeg  ) y vuelve a ejecutar este script.\n')
  }

  let processed = 0
  let skipped = 0
  let failed = 0
  let bytesBefore = 0
  let bytesAfter = 0

  const jobs = [
    ...images.map((rel) => ({ rel, kind: 'imagen', out: OUT_IMAGES, ext: '.webp' })),
    ...videos.map((rel) => ({ rel, kind: 'video', out: OUT_VIDEOS, ext: '.webm' })),
  ]

  for (const job of jobs) {
    const source = path.join(RAW, job.rel)
    const relOut = job.rel.slice(0, -path.extname(job.rel).length) + job.ext
    const dest = path.join(job.out, relOut)

    if (job.kind === 'video' && !ffmpegReady) {
      skipped += 1
      continue
    }
    if (await isUpToDate(source, dest)) {
      skipped += 1
      console.log(`  = ${posix(job.rel)}  (al dia)`)
      continue
    }

    const before = (await stat(source)).size
    try {
      const after =
        job.kind === 'imagen' ? await convertImage(source, dest) : await convertVideo(source, dest)
      processed += 1
      bytesBefore += before
      bytesAfter += after
      const saved = before > 0 ? Math.round((1 - after / before) * 100) : 0
      console.log(
        `  + ${posix(job.rel)}  ->  ${posix(relOut)}  ${formatBytes(before)} -> ${formatBytes(after)}  (-${saved}%)`,
      )
    } catch (error) {
      failed += 1
      console.error(`  ! ${posix(job.rel)}: ${error.message}`)
    }
  }

  const saved = bytesBefore > 0 ? Math.round((1 - bytesAfter / bytesBefore) * 100) : 0
  console.log('\n  ------------------------------------------------------------')
  console.log(`  procesados: ${processed}   al dia: ${skipped}   con error: ${failed}`)
  if (ignored > 0) console.log(`  ignorados (formato no soportado): ${ignored}`)
  if (processed > 0) {
    console.log(`  peso: ${formatBytes(bytesBefore)} -> ${formatBytes(bytesAfter)}  (-${saved}%)`)
  }
  console.log('  recuerda: npm run media:manifest para refrescar los LQIP')
  console.log('  ------------------------------------------------------------\n')

  if (failed > 0) process.exitCode = 1
}

main().catch((error) => {
  console.error('[optimize-media] fallo:', error)
  process.exitCode = 1
})
