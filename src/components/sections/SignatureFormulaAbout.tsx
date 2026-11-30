'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'


/** Flecha ilustrada superior con pluma/flecos en la cola */
function TopSketchArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 45" fill="none" aria-hidden className={className}>
      <path
        d="M 12 32 C 32 16 56 16 76 25"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 60 16 L 76 25 L 67 36"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 16 26 L 21 37 M 23 21 L 28 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Flecha ilustrada inferior ascendente */
function BottomSketchArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 65 75" fill="none" aria-hidden className={className}>
      <path
        d="M 14 64 C 24 48 34 32 48 16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 32 18 L 48 16 L 50 32"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 10 57 L 20 62 M 15 67 L 22 55"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Muestra de tela troquelada con bordes dentados e hilo bordado */
function FabricSwatch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 74 90" fill="none" aria-hidden className={className}>
      <path
        d="M 5 5 
           L 11 2 L 17 5 L 23 2 L 29 5 L 35 2 L 41 5 L 47 2 L 53 5 L 59 2 L 65 5 L 71 2
           L 68 8 L 71 14 L 68 20 L 71 26 L 68 32 L 71 38 L 68 44 L 71 50 L 68 56 L 71 62 L 68 68 L 71 74 L 68 80 L 71 86
           L 65 83 L 59 86 L 53 83 L 47 86 L 41 83 L 35 86 L 29 83 L 23 86 L 17 83 L 11 86 L 5 83
           L 8 77 L 5 71 L 8 65 L 5 59 L 8 53 L 5 47 L 8 41 L 5 35 L 8 29 L 5 23 L 8 17 L 5 11 Z"
        fill="#5a0924"
        className="drop-shadow-md"
      />
      <path
        d="M 18 56 C 16 36 27 22 37 28 C 46 34 30 53 24 45 C 19 37 33 29 48 36 C 56 40 52 57 44 59"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-95"
      />
    </svg>
  )
}

/** Cuadrícula técnica sutil ubicada en el lateral izquierdo */
function TechnicalGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-4 lg:left-12 top-20 h-[520px] w-full max-w-md opacity-25"
      style={{
        backgroundImage: `
          linear-gradient(to right, color-mix(in oklab, var(--color-wine) 20%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in oklab, var(--color-wine) 20%, transparent) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
      }}
    />
  )
}

export function SignatureFormulaAbout() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative min-h-[95vh] overflow-hidden py-20 lg:py-28">
      {/* 1. TEXTURA DE PAPEL RASGADO EN LA ESQUINA SUPERIOR DERECHA (Bordes 100% orgánicos, sin cortes rectos) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-6 sm:top-10 right-2 sm:right-6 z-0 w-64 sm:w-80 md:w-96 lg:w-[420px] drop-shadow-xl"
      >
        <Image
          src={imageUrl('/images/signature-formula/torn-paper-ribbon.webp')}
          alt=""
          width={990}
          height={864}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Cuadrícula técnica de fondo (lateral izquierdo) */}
      <TechnicalGrid />

      {/* Trazos de hilo / garabatos fluidos de fondo */}
      <svg
        viewBox="0 0 240 320"
        aria-hidden
        className="pointer-events-none absolute right-[28%] top-28 h-72 w-56 text-wine/10 opacity-70"
        fill="none"
      >
        <path
          d="M 20 20 C 80 80 200 40 180 160 C 160 260 40 180 60 280"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div className="shell relative z-10 pt-4">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ================= COLUMNA IZQUIERDA: CONTENIDO & PUNTOS CLAVE ================= */}
          <div className="space-y-6 lg:col-span-6 xl:col-span-6">
            {/* Titular: ¿Qué es Your Signature Formula? */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="leading-[0.9] text-wine">
                <span className="font-serif text-h1 sm:text-hero font-bold tracking-tight text-wine block">
                  ¿Qué es{' '}
                  <span className="text-wine">Your</span>
                </span>
                <span className="font-script pl-6 sm:pl-10 -my-2 sm:-my-3 block text-[3.8rem] sm:text-[5.2rem] md:text-[6rem] font-normal text-wine">
                  Signature
                </span>
                <span className="font-serif text-h1 sm:text-hero font-bold tracking-tight text-wine block">
                  Formula ?
                </span>
              </h2>
            </motion.div>

            {/* Píldora / Badge: About the Program */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="pt-1"
            >
              <span className="inline-block rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold tracking-wider text-ivory uppercase shadow-md">
                About the Program
              </span>
            </motion.div>

            {/* Párrafo explicativo */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-serif text-base sm:text-lg leading-relaxed text-wine/90 max-w-xl text-pretty"
            >
              <strong className="font-semibold text-wine">Your Signature Formula</strong> es un
              programa intensivo de 4 semanas diseñado para ayudarte a construir
              una firma visual única, con intención y estratégica.
            </motion.p>

            {/* Punto de contraste */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex items-start gap-2.5 font-serif text-base sm:text-lg font-medium text-wine"
            >
              <span className="text-wine text-lg leading-none mt-1">●</span>
              <p>No se trata de vestirte &ldquo;bonito&rdquo; o seguir tendencias.</p>
            </motion.div>

            {/* Bloque: Se trata de crear una imagen que */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-3 pt-1"
            >
              <p className="font-serif text-base sm:text-lg font-bold text-wine">
                Se trata de crear una imagen que:
              </p>

              <ul className="space-y-2.5 font-serif text-base sm:text-lg text-wine/90 pl-1">
                <li className="flex items-start gap-2.5">
                  <span className="text-wine text-sm leading-none mt-1.5">●</span>
                  <span>Hable por ti antes de que digas una palabra</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-wine text-sm leading-none mt-1.5">●</span>
                  <span>Sea coherente con quién eres y hacia dónde vas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-wine text-sm leading-none mt-1.5">●</span>
                  <span>Te haga memorable y reconocible</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-wine text-sm leading-none mt-1.5">●</span>
                  <span>
                    Es la combinación consciente de colores, siluetas, texturas y
                    piezas que se convierten en tu sello personal.
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* ================= COLUMNA DERECHA: TABLERO MOODBOARD EDITORIAL ================= */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] md:max-w-[500px]">
              {/* Flecha superior dibujada a mano apuntando a la derecha */}
              <TopSketchArrow className="pointer-events-none absolute -top-8 -left-12 hidden h-12 w-24 text-wine/80 md:block lg:-top-10 lg:-left-14" />

              {/* Flecha inferior dibujada a mano apuntando arriba-derecha */}
              <BottomSketchArrow className="pointer-events-none absolute -bottom-10 -left-10 hidden h-16 w-16 text-wine/80 md:block lg:-left-12" />

              {/* MUESTRA DE TELA TROQUELADA EN VINOTINTO (Cabalgando en el borde izquierdo) */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.8, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-6 top-[44%] z-30 w-16 sm:w-20 md:w-22"
              >
                <FabricSwatch className="w-full h-auto" />
              </motion.div>

              {/* TABLERO MOODBOARD CON MARCO PASPARTOUT ROTADO */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 35, rotate: 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 4.5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 overflow-hidden rounded-md border border-neutral-300/80 bg-[#e2ded9] p-3 shadow-2xl shadow-neutral-950/20 sm:p-4.5"
              >
                <div className="space-y-3 sm:space-y-4">
                  {/* FOTO 1: Moodboard Fashion Editorial */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-neutral-200 shadow-sm">
                    <Image
                      src="/images/signature-formula/moodboard-fashion.webp"
                      alt="Moodboard editorial de moda con siluetas y referencias visuales"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                      quality={92}
                      className="object-cover"
                    />
                  </div>

                  {/* FOTO 2: Cuaderno de bocetos con muestras de tartán y polaroids */}
                  <div className="relative aspect-[692/864] w-full overflow-hidden rounded-sm bg-neutral-200 shadow-sm">
                    <Image
                      src="/images/signature-formula/moodboard-notebook.webp"
                      alt="Cuaderno de espiral con muestras de tela tartán y polaroids de styling"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                      quality={92}
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
