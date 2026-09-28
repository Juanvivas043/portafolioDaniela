'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'


/** Flecha ilustrada trazada a mano apuntando hacia la derecha */
function SketchArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 50" fill="none" aria-hidden className={className}>
      <path
        d="M 8 28 C 36 14 68 15 98 24"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 12 31 C 38 18 66 18 94 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="opacity-60"
      />
      <path
        d="M 80 14 L 98 24 L 86 37"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 77 12 L 100 24 L 84 39"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-50"
      />
      <path
        d="M 12 21 L 18 35 M 19 16 L 25 31 M 26 13 L 32 27 M 33 11 L 38 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

const PROGRAM_BULLETS = [
  '1 sesión 1:1 por semana',
  'Ejercicios prácticos para aplicar en tiempo real',
  'Acompañamiento durante todo el proceso',
  'Fusionamos teoría + práctica para que realmente lo incorpores en tu vida.',
  'Guía personalizada de +100 páginas',
  'Recursos visuales y fórmulas aplicables',
  'Extras que elevan tu imagen',
] as const

const EXTRA_BLOCKS = [
  {
    title: 'Visagismo profesional',
    items: ['Análisis de rostro, cortes, accesorios, lentes y maquillaje ideal'],
  },
  {
    title: 'BONOS',
    items: [
      'Guías de estampados, capas, calzado, ropa interior y combinaciones de color',
      'Sesión adicional (post-programa)',
    ],
  },
  {
    title: 'Si haces nuevas compras:',
    items: [
      'Integración de nuevas piezas',
      'Creación de outfits actualizados',
      'Ajuste final de tu fórmula',
    ],
  },
] as const

export function SignatureFormulaProcess() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#1c1216] text-[#faf4ec] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="shell relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ================= COLUMNA IZQUIERDA: CÓMO FUNCIONA ================= */}
          <div className="space-y-7 lg:col-span-5 xl:col-span-5">
            {/* Titular: Cómo funciona + Flecha bocetada */}
            <div className="space-y-4">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-6"
              >
                <h2 className="font-serif text-h1 sm:text-hero font-bold tracking-tight text-[#faf4ec] leading-[0.88]">
                  Cómo
                  <span className="block font-serif text-h1 sm:text-hero font-bold text-[#faf4ec]">
                    funciona
                  </span>
                </h2>

                <SketchArrowRight className="h-10 w-24 sm:h-12 sm:w-28 text-white/90 drop-shadow-sm transition-transform duration-500 hover:translate-x-1" />
              </motion.div>

              {/* Píldora: Programa de 4 semanas: (Fondo claro como en la lámina) */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="pt-1"
              >
                <span className="inline-block rounded-full bg-[#d8d3cd] px-6 py-2 text-xs sm:text-sm font-serif font-medium tracking-wide text-[#231b1f] shadow-sm">
                  Programa de 4 semanas:
                </span>
              </motion.div>
            </div>

            {/* Lista principal con viñetas */}
            <motion.ul
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-2.5 font-serif text-sm sm:text-base text-[#e8ded5]/90"
            >
              {PROGRAM_BULLETS.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-white/60 text-base leading-none mt-1">●</span>
                  <span className="leading-snug text-pretty">{bullet}</span>
                </li>
              ))}
            </motion.ul>

            {/* Bloques de valor añadido (Visagismo, Bonos, Nuevas compras) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-5 pt-3 border-t hairline border-white/15"
            >
              {EXTRA_BLOCKS.map((block, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h3 className="font-serif text-sm sm:text-base font-bold tracking-tight text-[#faf4ec]">
                    {block.title}
                  </h3>
                  <ul className="space-y-1 font-serif text-xs sm:text-sm text-[#e8ded5]/85">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 pl-2">
                        <span className="text-white/50 text-xs leading-none mt-1">●</span>
                        <span className="leading-snug text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ================= COLUMNA DERECHA: RESULTADO FINAL (COLLAGE EXACTO CANVA) ================= */}
          <div className="relative lg:col-span-7 xl:col-span-7 pt-6 lg:pt-10">
            {/* Lienzo proporcional con aspecto 541/513 exactamente igual a la lámina de Canva */}
            <div className="relative w-full max-w-[560px] aspect-[541/513] min-h-[460px] sm:min-h-[520px] mx-auto select-none">
              {/* 1. Cuadrícula técnica limpia en el cuadrante derecho exacto de Canva */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-[42%] right-0 top-[6%] bottom-[4%] z-0 border-r border-t border-b border-white/15"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(255, 255, 255, 0.16) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.16) 1px, transparent 1px)
                  `,
                  backgroundSize: '42px 42px',
                }}
              />

              {/* 2. Trazo gestual fluido curvado al fondo izquierdo */}
              <svg
                viewBox="0 0 280 280"
                aria-hidden
                className="pointer-events-none absolute left-[2%] top-[24%] h-[60%] w-[50%] text-white/10 opacity-70 z-0"
                fill="none"
              >
                <path
                  d="M 20 120 C 20 40 120 20 190 70 C 250 120 210 210 120 210 C 30 210 20 150 70 100 C 120 50 190 100 170 170"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* 3. Firma caligráfica en marca de agua al fondo inferior derecho tras Tarjeta 4 */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-3 right-0 select-none font-script text-6xl sm:text-7xl lg:text-8xl text-white/[0.08] z-0"
              >
                Daniela
              </div>

              {/* 4. Encabezado manuscrito armonizado con la caligrafía del sitio: Resultado final: */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="absolute top-[0%] left-[2%] z-30"
              >
                <span className="font-script text-3xl sm:text-4xl md:text-5xl text-[#faf4ec] font-normal leading-none drop-shadow-md tracking-wide">
                  Resultado final:
                </span>
              </motion.div>

              {/* ================= ELEMENTO 1: TARJETA HUESO/MARFIL (SUPERIOR IZQUIERDA) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="absolute top-[31.5%] left-[8.5%] z-10 w-[27%] aspect-square rounded-[2px] bg-[#d8d5d0] p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-end text-left shadow-md shadow-black/25 transition-transform duration-300 hover:scale-105"
              >
                <p className="font-serif text-[0.82rem] sm:text-base md:text-lg font-medium leading-[1.18] text-[#221c20] tracking-tight pb-1 sm:pb-2">
                  Una firma
                  <br />
                  visual clara y
                  <br />
                  reconocible
                </p>
              </motion.div>

              {/* ================= ELEMENTO 2: FOTO PAÑUELO (INCLINADA -6°, SE SOLAPA SOBRE TARJETA 1) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 15, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[9.5%] left-[16.5%] z-20 w-[25%] aspect-square overflow-hidden rounded-[2px] shadow-xl shadow-black/50 transition-transform duration-500 hover:-rotate-2 hover:scale-105"
              >
                <Image
                  src="/images/signature-formula/result-model-headscarf.webp"
                  alt="Modelo editorial con pañuelo blanco de seda anudado, gafas retro y guante de tul sobre fondo rojo"
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 30vw, 350px"
                  quality={92}
                  className="object-cover"
                />
              </motion.div>

              {/* ================= ELEMENTO 3: TARJETA VINOTINTO (SUPERIOR DERECHA) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="absolute top-[18%] left-[48.5%] z-10 w-[27%] aspect-square rounded-[2px] bg-[#79273e] p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-end text-left shadow-md shadow-black/25 transition-transform duration-300 hover:scale-105"
              >
                <p className="font-serif text-[0.74rem] sm:text-[0.88rem] md:text-[0.98rem] font-medium leading-[1.15] text-[#faf4ec] tracking-tight pb-1 max-w-[78%]">
                  Tu propia
                  <br />
                  fórmula para
                  <br />
                  vestirte sin
                  <br />
                  pensar
                  <br />
                  demasiado
                </p>
              </motion.div>

              {/* ================= ELEMENTO 4: FOTO PERCHEROS Y BOTAS (INCLINADA -6°, SE SOLAPA SOBRE TARJETA 2) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 15, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[1%] left-[59%] z-20 w-[23.5%] aspect-[651/864] overflow-hidden rounded-[2px] shadow-xl shadow-black/50 transition-transform duration-500 hover:-rotate-2 hover:scale-105"
              >
                <Image
                  src="/images/signature-formula/result-wardrobe-hangers.webp"
                  alt="Chica sosteniendo percheros con prendas seleccionadas y botas vaqueras"
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 30vw, 350px"
                  quality={92}
                  className="object-cover object-top"
                />
              </motion.div>

              {/* ================= ELEMENTO 5: FOTO CLÓSET SUELO (INCLINADA -6°, DETRÁS DE TARJETA 3) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 15, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[58.5%] left-[24.5%] z-10 w-[29%] aspect-[714/779] overflow-hidden rounded-[2px] shadow-xl shadow-black/50 transition-transform duration-500 hover:-rotate-2 hover:scale-105"
              >
                <Image
                  src="/images/signature-formula/result-closet-floor.webp"
                  alt="Chica acostada en el suelo del clóset rodeada de zapatos y percheros de ropa"
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 30vw, 350px"
                  quality={92}
                  className="object-cover"
                />
              </motion.div>

              {/* ================= ELEMENTO 6: TARJETA VINOTINTO (INFERIOR IZQUIERDA, SE SOLAPA SOBRE FOTO CLÓSET) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute top-[72%] left-[6.5%] z-20 w-[29%] aspect-square rounded-[2px] bg-[#79273e] p-3 sm:p-4 md:p-5 flex flex-col justify-end text-left shadow-lg shadow-black/35 transition-transform duration-300 hover:scale-105"
              >
                <p className="font-serif text-[0.85rem] sm:text-base md:text-lg font-medium leading-[1.18] text-[#faf4ec] tracking-normal pb-1 sm:pb-2">
                  Un clóset
                  <br />
                  alineado contigo
                </p>
              </motion.div>

              {/* ================= ELEMENTO 7: TARJETA HUESO/MARFIL (INFERIOR DERECHA) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="absolute top-[67%] left-[53.5%] z-10 w-[27%] aspect-square rounded-[2px] bg-[#d8d5d0] p-3 sm:p-4 md:p-5 flex flex-col justify-end text-left shadow-md shadow-black/25 transition-transform duration-300 hover:scale-105"
              >
                <p className="font-serif text-[0.82rem] sm:text-base md:text-lg font-medium leading-[1.18] text-[#221c20] tracking-tight pb-1 sm:pb-2 max-w-[78%]">
                  Seguridad
                  <br />
                  frente a
                  <br />
                  cámara y en
                  <br />
                  tu día a día
                </p>
              </motion.div>

              {/* ================= ELEMENTO 8: FOTO SMARTPHONE POV (INCLINADA -6°, SE SOLAPA SOBRE TARJETA 4) ================= */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 15, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[46.5%] left-[66.5%] z-20 w-[23.5%] aspect-[576/864] overflow-hidden rounded-[2px] shadow-xl shadow-black/50 transition-transform duration-500 hover:-rotate-2 hover:scale-105"
              >
                <Image
                  src="/images/signature-formula/result-phone-selfie.webp"
                  alt="Mano sosteniendo smartphone tomando foto y proyectando seguridad frente a cámara"
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 30vw, 350px"
                  quality={92}
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
