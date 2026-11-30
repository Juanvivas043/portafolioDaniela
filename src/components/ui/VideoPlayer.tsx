'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, Captions } from 'lucide-react'

type Props = { src: string; title: string; poster?: string; width: number; height: number; captions?: string }
function time(value: number) {
  if (!Number.isFinite(value)) return '0:00'
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`
}
export function VideoPlayer({ src, title, poster, width, height, captions }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const sync = () => setExpanded(document.fullscreenElement === frame.current)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState('')
  const [subtitles, setSubtitles] = useState(false)
  async function toggle() {
    const el = video.current
    if (!el) return
    if (!el.paused) { el.pause(); return }
    try { await el.play(); setError('') } catch { setError('No se pudo reproducir. Inténtalo de nuevo.') }
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (frame.current?.requestFullscreen) await frame.current.requestFullscreen()
      else (video.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void })?.webkitEnterFullscreen?.()
    } catch { setError('La pantalla completa no está disponible en este navegador.') }
  }
  function toggleCaptions() {
    const track = video.current?.textTracks[0]
    if (track) { track.mode = subtitles ? 'hidden' : 'showing'; setSubtitles(!subtitles) }
  }
  const iconButton = 'inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
  return <div ref={frame} className="video-player relative isolate overflow-hidden bg-black text-white" aria-label={title}>
    <div className="video-stage relative flex items-center justify-center" style={{ aspectRatio: `${width} / ${height}` }}>
      <video ref={video} playsInline preload="none" poster={poster} width={width} height={height}
        aria-label={title} className="block h-full w-full object-contain"
        onLoadedData={() => setHasFrame(true)} onPlaying={() => setHasFrame(true)}
        onClick={() => void toggle()} onTimeUpdate={e => setCurrent(e.currentTarget.currentTime)}
        onDurationChange={e => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
        onPlay={e => { setPlaying(true); document.querySelectorAll('video').forEach(other => { if (other !== e.currentTarget) other.pause() }) }}
        onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onError={() => setError('No se pudo cargar el video.')}>
        <source src={src} />
        {captions ? <track kind="captions" src={captions} srcLang="es" label="Español" /> : null}
      </video>
      {poster && !hasFrame ? <Image src={poster} alt="" fill unoptimized sizes="(max-width: 767px) 100vw, 33vw" className="pointer-events-none object-contain" /> : null}
      {!playing ? <button type="button" aria-label={`Reproducir: ${title}`} onClick={() => void toggle()}
        className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full border border-white/60 bg-[#50051e]/85 text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Play aria-hidden className="ml-1 size-6" /></button> : null}
    </div>
    <div className="video-controls relative shrink-0 bg-[#350615] px-3 py-2">
      <input type="range" aria-label={`Progreso: ${title}`} min={0} max={duration || 1} step={0.1} value={current} disabled={!duration}
        onChange={e => { if (video.current) { video.current.currentTime = Number(e.target.value); setCurrent(Number(e.target.value)) } }}
        className="video-progress block h-4 w-full cursor-pointer accent-[#e8c9c0] disabled:opacity-40" />
      <div className="flex items-center gap-1">
        <button type="button" className={iconButton} onClick={() => void toggle()} aria-label={playing ? 'Pausar' : 'Reproducir'}>{playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
        <span className="mr-auto text-xs tabular-nums">{time(current)} / {time(duration)}</span>
        {captions ? <button type="button" className={iconButton} aria-label="Subtítulos" aria-pressed={subtitles} onClick={toggleCaptions}><Captions aria-hidden className="size-4" /></button> : null}
        <button type="button" className={iconButton} aria-label={muted ? 'Activar sonido' : 'Silenciar'} onClick={() => { if(video.current) { video.current.muted = !muted; setMuted(!muted) } }}>{muted ? <VolumeX aria-hidden className="size-4" /> : <Volume2 aria-hidden className="size-4" />}</button>
        <button type="button" className={iconButton} aria-label={expanded ? "Salir de pantalla completa" : "Pantalla completa"} onClick={() => void fullscreen()}>{expanded ? <Minimize aria-hidden className="size-4" /> : <Maximize aria-hidden className="size-4" />}</button>
      </div>
      {error ? <p role="status" className="py-2 text-xs">{error} <a href={src} className="underline">Abrir video</a></p> : null}
    </div>
  </div>
}
