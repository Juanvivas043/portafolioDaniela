'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

/** Flecha bocetada con múltiples líneas de trazo manual y plumas estriadas */
function HandDrawnMultiStrokeArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 65" fill="none" aria-hidden className={className}>
      {/* Trazo curvo principal */}
      <path
        d="M 10 38 C 40 22 75 22 106 36"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Segundo trazo bocetado paralelo */}
      <path
        d="M 14 42 C 42 26 74 25 102 38"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="opacity-60"
      />
      {/* Tercer trazo fino de lápiz */}
      <path
        d="M 18 36 C 44 20 72 20 98 33"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="opacity-40"
      />
      {/* Punta de flecha principal */}
      <path
        d="M 88 20 L 106 36 L 90 52"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Punta de flecha secundaria bocetada */}
      <path
        d="M 85 17 L 109 36 L 87 55"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-50"
      />
      {/* Plumas / rayas estriadas múltiples en la cola de la flecha */}
      <path
        d="M 14 26 L 21 48 M 22 20 L 29 43 M 30 16 L 37 38 M 38 13 L 45 34"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}


/** Cuadrícula técnica de fondo que enmarca específicamente el mosaico circular de tarjetas */
function DraftingGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -inset-6 sm:-inset-10 z-0 opacity-25"
      style={{
        backgroundImage: `
          linear-gradient(to right, color-mix(in oklab, var(--color-wine) 25%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in oklab, var(--color-wine) 25%, transparent) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        maskImage: 'radial-gradient(circle at center, black 45%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 80%)',
      }}
    />
  )
}

const TRANSFORMATION_POINTS = [
  { before: 'Vestirte sin dirección', after: 'Vestirte con intención' },
  { before: 'Comprar por impulso', after: 'Comprar estratégicamente' },
  { before: 'Copiar looks', after: 'Crear tu propia fórmula' },
  { before: 'Sentirte perdida', after: 'Tener claridad total de tu imagen' },
] as const

const CIRCLE_CARDS = [
  {
    id: 'colors',
    text: 'No sabes qué colores realmente te favorecen',
    bgColor: 'bg-[#242022]',
    textColor: 'text-[#faf4ec]',
    posClass: 'top-[2%] right-[10%] sm:right-[14%] z-20',
    delay: 0.15,
  },
  {
    id: 'closet',
    text: '“No tengo nada que ponerme” (aunque tu clóset esté lleno)',
    bgColor: 'bg-[#ded8cf]',
    textColor: 'text-[#231b1f]',
    posClass: 'top-[18%] left-[2%] sm:left-[4%] z-30',
    delay: 0.25,
  },
  {
    id: 'style-change',
    text: 'Tu estilo cambia todo el tiempo y no se siente sólido',
    bgColor: 'bg-[#6b1632]',
    textColor: 'text-[#faf4ec]',
    posClass: 'top-[36%] right-[2%] sm:right-[4%] z-10',
    delay: 0.35,
  },
  {
    id: 'impulse',
    text: 'Compras por impulso y no logras construir outfits',
    bgColor: 'bg-[#4f091f]',
    textColor: 'text-[#faf4ec]',
    posClass: 'top-[54%] left-[4%] sm:left-[8%] z-30',
    delay: 0.45,
  },
  {
    id: 'attract',
    text: 'No proyectas lo que deseas atraer y sientes que debes disfrazarte para sobresalir.',
    bgColor: 'bg-[#242022]',
    textColor: 'text-[#faf4ec]',
    posClass: 'top-[70%] right-[12%] sm:right-[18%] z-20',
    delay: 0.55,
  },
] as const

export function SignatureFormulaTransformation() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative min-h-[92vh] overflow-hidden py-20 lg:py-28 bg-surface text-fg">
      {/* 1. TEXTURA DE PAPEL RASGADO EN LA ESQUINA SUPERIOR DERECHA (Bordes 100% orgánicos, dentro del lienzo sin cortes) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-4 sm:top-8 right-0 sm:right-4 z-0 w-64 sm:w-80 md:w-96 lg:w-[420px] drop-shadow-xl"
      >
        <Image
          src={imageUrl('/images/signature-formula/torn-paper-ribbon.webp')}
          alt=""
          width={990}
          height={864}
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="shell relative z-10 pt-4">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ================= COLUMNA IZQUIERDA: CONTENIDO & TRANSFORMACIÓN ================= */}
          <div className="space-y-6 lg:col-span-6 xl:col-span-6">
            {/* Titular: Si sientes que: + Flecha bocetada multi-trazo */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <h2 className="font-serif text-hero font-bold tracking-tight text-wine leading-none">
                Si sientes que:
              </h2>

              <HandDrawnMultiStrokeArrow className="h-10 w-24 sm:h-12 sm:w-28 text-wine drop-shadow-sm transition-transform duration-500 hover:translate-x-1" />
            </motion.div>

            {/* Subtítulo & Píldora: Esto no es una asesoría. Es una transformación */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-2.5 pt-1"
            >
              <p className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-wine">
                Esto no es una asesoría.
              </p>
              <div>
                <span className="inline-block rounded-full bg-wine px-6 py-2 text-sm sm:text-base font-serif font-bold tracking-wide text-ivory shadow-md">
                  Es una transformación
                </span>
              </div>
            </motion.div>

            {/* Lista comparativa: Vas a pasar de: */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="space-y-3 pt-2"
            >
              <p className="italic font-serif text-base sm:text-lg text-wine/80 font-medium">
                Vas a pasar de:
              </p>

              <div className="space-y-2.5 font-serif text-base sm:text-lg">
                {TRANSFORMATION_POINTS.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap items-baseline gap-2 text-wine/90"
                  >
                    <span className="text-fg-faint font-normal">{item.before}</span>
                    <span className="text-wine font-bold">→</span>
                    <strong className="font-bold text-wine">{item.after}</strong>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Mensaje de cierre emocional */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="font-serif text-base sm:text-lg leading-relaxed text-wine/90 max-w-xl text-pretty pt-2"
            >
              Vas a volver a emocionarte con lo que ya tienes y a construir un estilo
              que trabaja para ti.
            </motion.p>
          </div>

          {/* ================= COLUMNA DERECHA: TARJETAS EN FORMA DE CUADRADITOS FORMANDO UNA FORMA REDONDA ================= */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <div className="relative w-full max-w-[460px] sm:max-w-[500px] h-[580px] sm:h-[620px]">
              {/* Cuadrícula técnica centrada como mesa de trabajo de las tarjetas */}
              <DraftingGrid />

              {/* Garabato / trazo gestual curvo de fondo que conecta el recorrido circular */}
              <svg
                viewBox="0 0 320 360"
                aria-hidden
                className="pointer-events-none absolute inset-x-8 inset-y-12 h-[80%] w-[85%] text-wine/15 opacity-70"
                fill="none"
              >
                <path
                  d="M 170 30 C 270 50 280 180 230 270 C 180 340 60 300 50 190 C 40 90 130 50 220 100 C 290 150 260 270 170 290"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* 5 TARJETAS CUADRADAS DISPUESTAS FORMANDO UNA COMPOSICIÓN REDONDA */}
              {CIRCLE_CARDS.map((card) => (
                <motion.div
                  key={card.id}
                  initial={reduced ? false : { opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: card.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    'absolute w-36 sm:w-44 md:w-48 aspect-square rounded-2xl p-4 sm:p-5 flex items-center justify-center text-center shadow-xl shadow-black/15 transition-all duration-400 ease-expo hover:scale-105 hover:z-40 hover:shadow-2xl',
                    card.bgColor,
                    card.posClass
                  )}
                >
                  <p
                    className={cn(
                      'font-serif text-xs sm:text-[0.9375rem] font-medium leading-snug text-pretty',
                      card.textColor
                    )}
                  >
                    {card.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
