'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Flecha horizontal bocetada a mano con trazos múltiples y plumas en la cola */
function SketchArrowHorizontal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 50" fill="none" aria-hidden className={className}>
      {/* Trazo curvo principal */}
      <path
        d="M 8 28 C 36 14 68 15 98 24"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Segundo trazo bocetado superpuesto */}
      <path
        d="M 12 31 C 38 18 66 18 94 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="opacity-60"
      />
      {/* Punta de flecha principal */}
      <path
        d="M 80 14 L 98 24 L 86 37"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Punta de flecha secundaria */}
      <path
        d="M 77 12 L 100 24 L 84 39"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-50"
      />
      {/* Rayas/Plumas múltiples en la cola */}
      <path
        d="M 12 21 L 18 35 M 19 16 L 25 31 M 26 13 L 32 27 M 33 11 L 38 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Flecha diagonal ↗ dibujada a mano para las tarjetas */
function CardSketchArrow({ double = false, className }: { double?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden className={className}>
      {/* Flecha principal */}
      <path
        d="M 10 30 L 28 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 12 32 L 29 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="opacity-50"
      />
      <path
        d="M 16 12 L 28 12 L 28 24"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Flecha doble para la tarjeta 5 */}
      {double && (
        <>
          <path
            d="M 5 25 L 21 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 11 9 L 21 9 L 21 19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  )
}

/** Cuadrícula técnica sutil para el fondo oscuro (ubicada en la zona inferior derecha tras las tarjetas) */
function DarkTechnicalGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 lg:right-12 bottom-6 h-[400px] w-full max-w-lg opacity-20"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.22) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
      }}
    />
  )
}

const CARDS_DATA = [
  {
    id: 'reflect',
    text: 'Sienten que su imagen no refleja quiénes son',
    doubleArrow: false,
  },
  {
    id: 'clarity',
    text: 'No tienen claridad sobre qué ponerse ni cómo combinar',
    doubleArrow: false,
  },
  {
    id: 'repetition',
    text: 'Repiten outfits sin emoción o sin intención',
    doubleArrow: false,
  },
  {
    id: 'elevate',
    text: 'Quieren elevar su marca personal pero no saben por dónde empezar',
    doubleArrow: false,
  },
  {
    id: 'opportunities',
    text: 'Necesitan verse alineadas con las marcas, eventos y oportunidades que quieren atraer',
    doubleArrow: true,
  },
] as const

export function SignatureFormulaTarget() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#1c1216] text-[#faf4ec] py-24 lg:py-32">
      {/* 1. TEXTURA DE PAPEL RASGADO SUPERIOR DERECHA (Bordes 100% orgánicos, dentro del lienzo para no cortarse) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-4 sm:top-8 right-0 sm:right-4 z-0 w-64 sm:w-80 md:w-96 lg:w-[440px] opacity-90 drop-shadow-2xl"
      >
        <Image
          src="/images/signature-formula/torn-paper.webp"
          alt=""
          width={1258}
          height={766}
          className="h-auto w-full object-contain filter brightness-95"
        />
      </div>

      {/* 2. TEXTURA DE PAPEL RASGADO INFERIOR DERECHA (Dentro del lienzo, sin cortes rectos) */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 sm:right-4 z-0 w-60 sm:w-76 md:w-88 lg:w-[380px] opacity-90 drop-shadow-2xl"
      >
        <Image
          src="/images/signature-formula/torn-paper.webp"
          alt=""
          width={1258}
          height={766}
          className="h-auto w-full object-contain filter brightness-95"
        />
      </div>

      {/* Cuadrícula sutil de fondo */}
      <DarkTechnicalGrid />

      {/* Garabato / Doodle fluido de fondo detrás de la Polaroid */}
      <svg
        viewBox="0 0 280 280"
        aria-hidden
        className="pointer-events-none absolute right-[12%] top-24 h-80 w-80 text-white/10 opacity-70"
        fill="none"
      >
        <path
          d="M 30 140 C 30 50 140 20 220 80 C 290 140 240 240 140 240 C 40 240 20 180 80 120 C 140 60 220 120 200 200"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="shell relative z-10">
        {/* BLOQUE SUPERIOR: TITULAR + FLECHA A LA POLAROID */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10 pb-12 sm:pb-16">
          {/* Lado izquierdo: Titular + Badge */}
          <div className="space-y-6 lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 sm:gap-8"
            >
              <h2 className="font-serif text-hero font-bold tracking-tight text-[#faf4ec] leading-none">
                ¿Para quién es?
              </h2>

              {/* Flecha bocetada con múltiples rayas apuntando hacia la Polaroid */}
              <SketchArrowHorizontal className="h-10 w-24 sm:h-12 sm:w-28 text-white/90 drop-shadow-sm transition-transform duration-500 hover:translate-x-1" />
            </motion.div>

            {/* Píldora: Para aquellas personas que: */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <span className="inline-block rounded-full bg-[#322329]/90 border border-white/15 px-6 py-2.5 text-xs sm:text-sm font-serif font-medium tracking-wide text-[#e8ded5] shadow-inner backdrop-blur-sm">
                Para aquellas personas que:
              </span>
            </motion.div>
          </div>

          {/* Lado derecho: Marco Polaroid inclinado con la modelo y teléfonos */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end xl:col-span-4">
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.92, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-64 sm:w-72 md:w-80"
            >
              {/* Marco blanco clásico Polaroid */}
              <div className="overflow-hidden rounded-sm bg-[#faf9f6] p-3 pb-8 sm:p-4 sm:pb-11 shadow-2xl shadow-black/70 border border-black/10 transition-transform duration-500 hover:rotate-[-1deg]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-neutral-100">
                  <Image
                    src="/images/signature-formula/model-phones.webp"
                    alt="Modelo en traje beige rodeada de teléfonos móviles"
                    fill
                    sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 480px"
                    quality={92}
                    className="object-cover filter contrast-[1.02]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= GRID DE LAS 5 TARJETAS ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduced ? 0 : 0.08,
                delayChildren: reduced ? 0 : 0.2,
              },
            },
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 sm:gap-4.5"
        >
          {CARDS_DATA.map((card) => (
            <motion.div
              key={card.id}
              variants={{
                hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="group relative flex flex-col justify-between min-h-[170px] sm:min-h-[190px] rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-sm transition-all duration-400 ease-expo hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-black/30"
            >
              {/* Esquina superior derecha: Flecha ↗ con trazo de boceto */}
              <div className="flex justify-end">
                <CardSketchArrow
                  double={card.doubleArrow}
                  className="size-6 text-white/80 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </div>

              {/* Texto principal del dolor o deseo de la persona */}
              <p className="font-serif text-[0.9375rem] sm:text-base leading-snug text-[#f3ece2] font-medium text-pretty pt-4">
                {card.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
