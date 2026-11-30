'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { MessageSquare, ArrowUpRight } from 'lucide-react'

import { site } from '@/content/site'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

/** Monograma caligráfico de Daniela ("D" entrelazada con anillo) para la firma "BY:" */
function SignatureLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className} fill="none">
      <ellipse
        cx="24"
        cy="24"
        rx="21"
        ry="13"
        stroke="currentColor"
        strokeWidth="1.2"
        transform="rotate(-25 24 24)"
        className="opacity-75"
      />
      <path
        d="M17 14 C27 12 36 17 34 27 C32 37 21 38 15 36 M19 12 L17 37"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="27" r="1.5" fill="currentColor" />
    </svg>
  )
}

/** Flecha ilustrada trazada a mano apuntando hacia la modelo */
function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M10 65 C28 62 48 50 68 32 C78 23 84 16 88 12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="text-wine"
      />
      <path
        d="M72 10 C80 11 88 12 88 12 C88 12 85 20 83 26"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-wine"
      />
    </svg>
  )
}

/** Cuadrícula sutil de fondo estilo cuaderno de diseño de moda */
function NotebookGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 h-[480px] w-full max-w-xl opacity-25"
      style={{
        backgroundImage: `
          linear-gradient(to right, color-mix(in oklab, var(--color-wine) 20%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in oklab, var(--color-wine) 20%, transparent) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
        maskImage: 'radial-gradient(ellipse at top right, black 25%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse at top right, black 25%, transparent 75%)',
      }}
    />
  )
}

export function SignatureFormulaHero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Cuadrícula técnica y trazos de fondo */}
      <NotebookGrid />

      {/* Garabato sutil curvo decorativo en la zona superior */}
      <svg
        viewBox="0 0 300 120"
        aria-hidden
        className="pointer-events-none absolute right-[15%] top-12 h-28 w-72 text-wine/15 opacity-60"
        fill="none"
      >
        <path
          d="M10 60 C80 10 180 110 280 40 C220 20 120 90 40 50"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="shell relative z-10">
        {/* Firma "BY : [Logo]" en la esquina superior derecha */}
        <div className="mb-6 flex justify-end lg:mb-2">
          <div className="flex items-center gap-3 text-wine">
            <span className="eyebrow tracking-[0.3em] text-xs font-bold text-wine">
              B Y :
            </span>
            <SignatureLogo className="size-9 text-wine transition-transform duration-500 hover:scale-105" />
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ================= COLUMNA IZQUIERDA: TEXTO Y LLAMADO A LA ACCIÓN ================= */}
          <div className="space-y-7 lg:col-span-6 xl:col-span-5">
            {/* Título editorial de 3 líneas con mix tipográfico */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative select-none"
            >
              <h1 className="flex flex-col leading-[0.88] text-wine">
                <span className="font-serif text-hero font-bold tracking-tight">
                  Your
                </span>
                <span className="font-script -my-2 sm:-my-4 pl-4 text-[4rem] sm:text-[5.5rem] md:text-[6.5rem] lg:text-[7.2rem] font-normal text-wine drop-shadow-sm">
                  Signature
                </span>
                <span className="font-serif text-hero font-bold tracking-tight">
                  Formula
                </span>
              </h1>
            </motion.div>

            {/* Subtítulo / Claim */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-wine"
            >
              Tu firma visual. Tu marca. Tu presencia.
            </motion.p>

            {/* Párrafo explicativo del programa */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-base sm:text-lg leading-relaxed text-wine/90 max-w-xl text-pretty"
            >
              Tu programa de styling de 4 semanas con una metodología probada por
              más de 100 personas que lograron dejar de vestirse en automático. Te
              enseño a proyectar una imagen intencional, reconocible y segura de sí
              misma, eliminando para siempre el frustrante{' '}
              <span className="italic font-medium">&ldquo;no tengo nada qué ponerme&rdquo;</span> y la
              falsa idea de que necesitas disfrazarte para sobresalir.
            </motion.p>

            {/* Fila de acción: Botón Contact me + Social Media */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-wrap items-center gap-6 pt-2"
            >
              {/* Botón Contact Me con cápsula y sombra sutil */}
              <Link
                href="/contacto"
                className="group relative inline-flex items-center gap-2.5 rounded-full border border-wine/30 bg-surface-alt/90 px-6 py-3.5 text-sm font-semibold tracking-wide text-wine shadow-lg shadow-wine/10 backdrop-blur-sm transition-all duration-400 ease-expo hover:-translate-y-0.5 hover:border-wine hover:bg-wine hover:text-ivory hover:shadow-xl hover:shadow-wine/20"
              >
                <MessageSquare className="size-4 transition-transform duration-300 group-hover:scale-110" />
                <span>Contact me</span>
              </Link>

              {/* Indicador de red social */}
              <div className="flex flex-col">
                <span className="eyebrow text-[0.6875rem] text-fg-faint">
                  Social Media
                </span>
                <a
                  href="https://instagram.com/dajidress"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-serif text-base font-semibold text-wine transition-colors hover:text-accent"
                >
                  <span>@dajidress</span>
                  <ArrowUpRight className="size-3.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </div>

              {/* Flecha decorativa apuntando hacia la modelo */}
              <HandDrawnArrow className="absolute -bottom-16 left-52 hidden h-20 w-24 text-wine/85 md:block lg:left-60 xl:left-72" />
            </motion.div>
          </div>

          {/* ================= COLUMNA DERECHA: COLLAGE EDITORIAL SCRAPBOOK ================= */}
          <div className="relative mt-8 flex justify-center lg:col-span-6 lg:mt-0 xl:col-span-7">
            <div className="relative h-[480px] w-full max-w-[540px] sm:h-[580px] sm:max-w-[620px] lg:h-[660px] lg:max-w-[680px]">
              {/* 1. TEXTURA DE PAPEL RASGADO (Anclada en la esquina inferior derecha) */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -bottom-6 -right-6 z-0 w-64 sm:w-80 md:w-96 lg:w-[420px] drop-shadow-2xl"
              >
                <Image
                  src="/images/signature-formula/torn-paper.webp"
                  alt="Textura de papel rasgado en tono vinotinto de alta costura"
                  width={1258}
                  height={766}
                  priority
                  className="h-auto w-full object-contain"
                />
              </motion.div>

              {/* 2. SOBRE VINTAGE CON SELLO DE LACRE */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 30, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: -6 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute left-[12%] top-[24%] z-10 w-52 sm:w-68 md:w-80 lg:w-92 drop-shadow-xl"
              >
                <Image
                  src="/images/signature-formula/envelope-seal.webp"
                  alt="Sobre vintage sellado con cera de lacre vinotinto"
                  width={690}
                  height={544}
                  priority
                  className="h-auto w-full object-contain"
                />
              </motion.div>

              {/* 3. MARCO TIPO POLAROID / PELÍCULA CON FOTO DE DANIELA CON GAFAS */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92, rotate: 6 }}
                animate={{ opacity: 1, scale: 1, rotate: 8 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-[6%] top-[12%] z-20 w-44 sm:w-60 md:w-72 lg:w-80"
              >
                {/* Marco de acetato negro fotográfico */}
                <div className="relative overflow-hidden rounded-md border-4 border-neutral-900 bg-neutral-900/95 p-2 shadow-2xl shadow-neutral-950/40 backdrop-blur-sm sm:p-3">
                  {/* Perforaciones/Marcas de película */}
                  <div className="absolute top-2 right-3 font-mono text-[0.625rem] font-bold tracking-widest text-neutral-400">
                    2 ▸
                  </div>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-neutral-100">
                    <Image
                      src={imageUrl('/images/signature-formula/model-pose.webp')}
                      alt="Daniela Jiménez en pose de moda con gafas de sol"
                      fill
                      sizes="(max-width: 768px) 60vw, 420px"
                      quality={92}
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between px-1 text-[0.5625rem] font-mono uppercase tracking-wider text-neutral-400">
                    <span>DAJIDRESS</span>
                    <span>100% INTENTIONAL</span>
                  </div>
                </div>
              </motion.div>

              {/* 4. MODELO EN PRIMER PLANO LEYENDO EL PERIÓDICO "VIVA LA MODA" */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-[6%] top-[4%] z-30 w-56 sm:w-76 md:w-88 lg:w-[410px] drop-shadow-2xl"
              >
                <Image
                  src={imageUrl('/images/signature-formula/model-newspaper.webp')}
                  alt="Daniela Jiménez leyendo el periódico Viva la Moda de Carolina Herrera"
                  width={744}
                  height={1099}
                  priority
                  className="h-auto w-full object-contain filter contrast-[1.03]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
