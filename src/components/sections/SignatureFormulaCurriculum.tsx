'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Flecha ilustrada trazada a mano con plumaje en la cola apuntando hacia la tabla */
function SketchArrowCurriculum({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 50" fill="none" aria-hidden className={className}>
      {/* Cuerpo principal curvado */}
      <path
        d="M 8 28 C 36 14 68 15 98 24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Trazo secundario de refuerzo manuscrito */}
      <path
        d="M 12 30 C 38 18 66 18 95 26"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="opacity-60"
      />
      {/* Punta de flecha principal */}
      <path
        d="M 80 14 L 98 24 L 86 37"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rayas/Plumas múltiples en la cola */}
      <path
        d="M 10 20 L 16 34 M 18 16 L 24 30 M 25 13 L 31 27 M 32 11 L 37 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Los 8 módulos temáticos estructurados en matriz 2x4 */
const SYLLABUS_ROWS = [
  {
    col1: 'Tu paleta de colores ideal',
    col2: 'Construcción de tu marca personal desde la imagen',
  },
  {
    col1: 'Siluetas y prendas que potencian tu imagen',
    col2: 'Creación de tu avatar visual',
  },
  {
    col1: 'Combinación de texturas y estampados',
    col2: 'Conexión entre quién eres y lo que proyectas',
  },
  {
    col1: 'Clóset detox (quedarte solo con lo que suma)',
    col2: 'Compras inteligentes y con intención',
  },
] as const

export function SignatureFormulaCurriculum() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden bg-surface text-fg py-20 lg:py-28">
      {/* 1. TEXTURA DE PAPEL RASGADO EN TONO VINOTINTO (Esquina superior derecha, bordes orgánicos) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-2 -right-2 z-0 w-44 sm:w-56 md:w-64 lg:w-72 opacity-95 drop-shadow-md select-none"
      >
        <Image
          src="/images/signature-formula/torn-paper-wine-corner.webp"
          alt=""
          width={1258}
          height={766}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* 2. CUADRÍCULA TÉCNICA ARQUITECTÓNICA EN CUADRANTE SUPERIOR DERECHO */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-4 lg:right-16 top-8 h-64 w-80 sm:w-96 opacity-25 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(34, 28, 33, 0.28) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 28, 33, 0.28) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* 3. TRAZO GESTUAL FLUIDO / GARABATO CURVO SUPERIOR */}
      <svg
        viewBox="0 0 320 180"
        aria-hidden
        className="pointer-events-none absolute left-[44%] -top-4 h-32 w-72 text-neutral-400/40 opacity-70 z-0"
        fill="none"
      >
        <path
          d="M 20 60 C 90 10 160 80 230 40 C 280 10 300 70 270 120 C 230 170 160 110 110 90"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* 4. FIRMA CALIGRÁFICA EN MARCA DE AGUA INFERIOR DERECHA */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-4 right-4 select-none font-script text-6xl sm:text-7xl lg:text-8xl text-neutral-400/20 z-0"
      >
        Daniela
      </div>

      <div className="shell relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ================= COLUMNA IZQUIERDA: TITULAR + FOTOS EDITORIALES ================= */}
          <div className="space-y-7 lg:col-span-5 xl:col-span-5">
            {/* Titular: Qué vamos a + trabajar */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h2 className="font-serif text-h1 sm:text-hero font-bold tracking-tight text-[#221c20] leading-[0.88]">
                Qué vamos a
                <span className="block font-script text-5xl sm:text-6xl md:text-7xl font-normal text-wine mt-1 -mb-2">
                  trabajar
                </span>
              </h2>

              {/* Píldora: Durante el programa vas a trabajar: */}
              <div className="pt-2">
                <span className="inline-block rounded-full bg-[#221c20] px-5 sm:px-6 py-2 text-xs sm:text-sm font-serif font-medium tracking-wide text-[#faf4ec] shadow-sm">
                  Durante el programa vas a trabajar:
                </span>
              </div>
            </motion.div>

            {/* Cuadrícula editorial asimétrica de 4 fotos (2 verticales + 2 horizontales apiladas) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="grid grid-cols-12 gap-2.5 sm:gap-3 pt-2"
            >
              {/* Foto 1: Modelo en columnata clásica con suéter y pantalón sastre */}
              <div className="col-span-4 relative aspect-[3/4] overflow-hidden rounded-[3px] shadow-md shadow-black/10 group">
                <Image
                  src="/images/signature-formula/syllabus-colonnade.webp"
                  alt="Modelo con suéter gris carbón sobre camisa de cuello blanco y pantalón sastre beige en columnata clásica"
                  fill
                  sizes="(max-width: 768px) 35vw, (max-width: 1200px) 25vw, 320px"
                  quality={92}
                  className="object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
                />
              </div>

              {/* Foto 2: Chica con blazer oversize camel y melena ondulada en movimiento */}
              <div className="col-span-4 relative aspect-[3/4] overflow-hidden rounded-[3px] shadow-md shadow-black/10 group">
                <Image
                  src="/images/signature-formula/syllabus-blazer.webp"
                  alt="Chica con blazer sastre beige y melena rubia ondulada en movimiento mirando sobre su hombro"
                  fill
                  sizes="(max-width: 768px) 35vw, (max-width: 1200px) 25vw, 320px"
                  quality={92}
                  className="object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
                />
              </div>

              {/* Fotos 3 y 4: Flatlays apilados (gafas + conchas / sombrero + botas) */}
              <div className="col-span-4 flex flex-col gap-2.5 sm:gap-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px] shadow-md shadow-black/10 group">
                  <Image
                    src="/images/signature-formula/syllabus-sunglasses-shells.webp"
                    alt="Flatlay de estilismo con gafas de sol retro blancas, sombrero de paja y conchas sobre lino crudo"
                    fill
                    sizes="(max-width: 768px) 35vw, (max-width: 1200px) 25vw, 320px"
                    quality={92}
                    className="object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px] shadow-md shadow-black/10 group">
                  <Image
                    src="/images/signature-formula/syllabus-hat-boots.webp"
                    alt="Flatlay cápsula con sombrero fedora marrón, suéter beige de punto y bota vaquera bordada"
                    fill
                    sizes="(max-width: 768px) 35vw, (max-width: 1200px) 25vw, 320px"
                    quality={92}
                    className="object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* ================= COLUMNA DERECHA: FLECHA + TABLA DE TEMARIO (BLUEPRINT 2x4) ================= */}
          <div className="space-y-4 lg:col-span-7 xl:col-span-7 pt-2 lg:pt-8">
            {/* Flecha bocetada manuscrita apuntando hacia la tabla */}
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-start pl-2"
            >
              <SketchArrowCurriculum className="h-9 w-24 sm:h-11 sm:w-28 text-[#221c20]/80 drop-shadow-sm transition-transform duration-500 hover:translate-x-1" />
            </motion.div>

            {/* Matriz técnica de 2 columnas x 4 filas con línea central arquitectónica extendida */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="relative"
            >
              <div className="relative border-l border-r border-[#221c20]/30 divide-y divide-[#221c20]/25">
                {SYLLABUS_ROWS.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#221c20]/25 transition-colors duration-300 hover:bg-wine/[0.02]"
                  >
                    {/* Celda Columna 1 */}
                    <div className="p-4 sm:p-5 md:p-6 flex items-center">
                      <p className="font-serif text-[0.9375rem] sm:text-base md:text-lg font-medium text-[#221c20] leading-snug text-pretty">
                        {row.col1}
                      </p>
                    </div>

                    {/* Celda Columna 2 */}
                    <div className="p-4 sm:p-5 md:p-6 flex items-center">
                      <p className="font-serif text-[0.9375rem] sm:text-base md:text-lg font-medium text-[#221c20] leading-snug text-pretty">
                        {row.col2}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Extensiones arquitectónicas de la línea central vertical (estilo blueprint técnico) */}
              <div
                aria-hidden
                className="hidden sm:block pointer-events-none absolute left-1/2 -top-3 bottom-0 w-[1px] -translate-x-1/2 bg-[#221c20]/30 h-[calc(100%+24px)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
