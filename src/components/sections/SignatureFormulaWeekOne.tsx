'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Flecha ilustrada manuscrita con plumas en la cola apuntando hacia arriba/derecha */
function SketchArrowWeek({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 50" fill="none" aria-hidden className={className}>
      {/* Trazo curvado ascendente */}
      <path
        d="M 8 36 C 35 30 68 18 96 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Doble trazo gestual de refuerzo */}
      <path
        d="M 12 39 C 38 33 66 22 93 17"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="opacity-50"
      />
      {/* Punta de la flecha */}
      <path
        d="M 78 8 L 96 14 L 86 28"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Plumas en la cola */}
      <path
        d="M 10 26 L 15 42 M 18 22 L 23 38 M 26 18 L 31 34"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Icono de casilla de verificación cuadrada con check */
function CheckboxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <rect
        x="1.5"
        y="1.5"
        width="17"
        height="17"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M 5 10.2 L 8.5 13.8 L 15 6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Los 4 puntos clave del temario de Semana 1 */
const WEEK_ONE_ITEMS = [
  'Paleta de colores personalizada (según tu armonía y contraste)',
  'Tonos ideales para maquillaje, cabello, uñas y accesorios',
  '+20 combinaciones de colores listas para usar',
  'Uso estratégico del color: contrastes, pop of color, combinaciones con intención',
] as const

export function SignatureFormulaWeekOne() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden bg-surface">
      {/* Fondo dividido a la mitad en desktop (Izquierda oscura / Derecha clara) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden lg:block z-0"
      >
        <div className="w-1/2 h-full bg-[#221c20] absolute left-0 top-0" />
        <div className="w-1/2 h-full bg-surface absolute right-0 top-0" />
      </div>

      <div className="shell relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-14 xl:gap-20">
          {/* ================= COLUMNA IZQUIERDA: BLOQUE OSCURO ================= */}
          <div className="bg-[#221c20] lg:bg-transparent text-[#faf4ec] py-12 sm:py-16 lg:py-24 px-6 sm:px-10 lg:px-0 lg:pr-8 xl:pr-12 rounded-2xl lg:rounded-none shadow-xl lg:shadow-none">
            {/* Cabecera: Titular Programa + Semana 1 + Flecha */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="relative inline-block">
                <h2 className="font-serif text-h1 sm:text-hero font-bold tracking-tight text-[#faf4ec] leading-[0.88]">
                  Programa
                  <span className="block font-script text-5xl sm:text-6xl md:text-7xl font-normal text-[#b64b63] mt-1 -mb-1">
                    Semana 1
                  </span>
                </h2>

                {/* Flecha bocetada manuscrita arriba a la derecha */}
                <SketchArrowWeek className="absolute -top-3 -right-24 sm:-right-28 h-9 w-24 sm:h-11 sm:w-28 text-white/90 drop-shadow-sm transition-transform duration-500 hover:translate-x-1" />
              </div>

              {/* Píldora: Del Gris al Color */}
              <div className="pt-2">
                <span className="inline-block rounded-full bg-[#faf4ec] px-6 sm:px-7 py-2 text-xs sm:text-sm font-serif font-bold tracking-wide text-[#221c20] shadow-sm">
                  Del Gris al Color
                </span>
              </div>
            </motion.div>

            {/* Checklist de 4 filas con casilla y línea divisoria */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="mt-8 sm:mt-10 border-t border-white/20"
            >
              {WEEK_ONE_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 py-4 sm:py-4.5 border-b border-white/20 group transition-colors duration-300 hover:bg-white/[0.03] px-1 sm:px-2 rounded-sm"
                >
                  <div className="mt-1 flex-shrink-0 text-white/95">
                    <CheckboxIcon className="h-5 w-5" />
                  </div>
                  <p className="font-serif text-[0.9375rem] sm:text-base text-[#faf4ec]/95 font-medium leading-relaxed text-pretty">
                    {item}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ================= COLUMNA DERECHA: BLOQUE CLARO (FOTOS + TEXTO) ================= */}
          <div className="relative text-fg py-8 sm:py-12 lg:py-24 lg:pl-4 xl:pl-8">
            {/* Acento: Esquina de papel rasgado vinotinto superior derecho */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-4 -right-4 lg:-top-6 lg:-right-6 z-0 w-44 sm:w-56 md:w-64 lg:w-72 opacity-95 drop-shadow-md select-none"
            >
              <Image
                src="/images/signature-formula/torn-paper-wine-corner.webp"
                alt=""
                width={1258}
                height={766}
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Acento: Cuadrícula técnica de fondo */}
            <div
              aria-hidden
              className="pointer-events-none absolute right-2 lg:right-8 top-4 h-64 w-72 sm:w-88 opacity-25 z-0"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(182, 75, 99, 0.28) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(182, 75, 99, 0.28) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Acento: Trazo gestual orgánico de bucle detrás de las fotos */}
            <svg
              viewBox="0 0 260 200"
              aria-hidden
              className="pointer-events-none absolute left-2 sm:left-6 top-28 sm:top-36 h-48 w-64 text-neutral-400/35 opacity-70 z-0"
              fill="none"
            >
              <path
                d="M 40 80 C 120 20 220 50 180 130 C 150 190 60 180 50 120 C 40 70 140 60 210 110"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            {/* COMPOSICIÓN DE FOTOS SOLAPADAS */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mb-10 sm:mb-12 max-w-lg mx-auto lg:mx-0"
            >
              {/* Foto 1: Editorial medias rojas en marco de negativo 35mm (inclinada -6deg) */}
              <div className="relative w-4/5 sm:w-3/4 -rotate-6 transition-transform duration-500 hover:-rotate-3 group shadow-2xl">
                <div className="bg-[#181517] p-2 sm:p-2.5 rounded-[4px] border border-white/10 shadow-2xl">
                  {/* Marcas de película 35mm */}
                  <div className="flex items-center justify-between px-2 pb-1.5 text-[9px] font-mono text-neutral-400 select-none">
                    <span>1</span>
                    <span className="tracking-widest">KODAK 400</span>
                    <span>2</span>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                    <Image
                      src="/images/signature-formula/week1-editorial-red-tights.webp"
                      alt="Fotografía editorial de modelo con rulos vintage, blazer marrón y medias rojas en perchero de estudio"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
                      quality={90}
                      className="object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Foto 2: Flatlay de colorimetría en marco Polaroid (inclinada +6deg, solapada) */}
              <div className="relative w-3/5 sm:w-[58%] -mt-24 sm:-mt-28 ml-auto rotate-6 transition-transform duration-500 hover:rotate-3 group z-20 shadow-2xl">
                <div className="bg-white p-2.5 sm:p-3 pb-8 sm:pb-10 rounded-[3px] shadow-2xl border border-black/5">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-neutral-100">
                    <Image
                      src="/images/signature-formula/week1-colorimetry-flatlay.webp"
                      alt="Flatlay de colorimetría con pañuelo de seda estampado multicolor, muestras Pantone y zapato slingback terracota"
                      fill
                      sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 550px"
                      quality={90}
                      className="object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* BLOQUE DE TEXTO: Colorimetría aplicada a tu vida real */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4 max-w-lg mx-auto lg:mx-0 relative z-10"
            >
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#221c20] leading-snug">
                  Colorimetría aplicada a tu vida real
                </h3>
                <p className="font-serif text-sm sm:text-base text-neutral-700 leading-relaxed pt-1.5 text-pretty">
                  Dejas de vestirte &ldquo;seguro&rdquo; y empiezas a usar el color como herramienta.
                </p>
              </div>

              <div className="pt-1">
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#221c20]">
                  Aplicación práctica:
                </h4>
                <p className="font-serif text-sm sm:text-base text-neutral-700 leading-relaxed pt-1 text-pretty">
                  Ejercicios diarios con tu clóset para integrar tu paleta en outfits reales
                </p>
              </div>

              <div className="pt-1 border-t border-neutral-300/80">
                <p className="font-serif text-sm sm:text-base text-neutral-800 leading-relaxed">
                  <strong className="font-bold text-[#221c20]">Resultado:</strong>{' '}
                  te ves más iluminada, coherente y con intención.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
