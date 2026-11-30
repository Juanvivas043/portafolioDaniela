'use client'

import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

import { MobileSidebar } from '@/components/layout/MobileSidebar'
import { NavLink } from '@/components/layout/NavLink'
import { navItems, sectionIds } from '@/content/navigation'
import { site } from '@/content/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Umbral en px por debajo del cual un cambio de scroll se considera ruido. */
const NOISE = 8
/** Altura a partir de la cual la barra puede ocultarse al bajar. */
const HIDE_AFTER = 220

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  const reduced = usePrefersReducedMotion()
  const active = useActiveSection(sectionIds)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = lastY.current
    lastY.current = latest
    setScrolled(latest > 32)

    // Con el sidebar abierto la barra debe quedarse quieta: el aspa vive en ella.
    if (open) return

    const delta = latest - previous
    if (Math.abs(delta) < NOISE) return
    setHidden(delta > 0 && latest > HIDE_AFTER)
  })

  const close = useCallback(() => setOpen(false), [])

  // Al pasar a escritorio el panel deja de renderizarse; sin esto el scroll del
  // body seguiria bloqueado por un menu que ya no se ve.
  useEffect(() => {
    if (!open) return
    const mql = window.matchMedia('(min-width: 1024px)')
    const sync = () => {
      if (mql.matches) setOpen(false)
    }
    sync()
    mql.addEventListener('change', sync)
    return () => mql.removeEventListener('change', sync)
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <a
        href="#contenido"
        className="eyebrow sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-wine focus:px-4 focus:py-3 focus:text-ivory"
      >
        Saltar al contenido
      </a>

      <motion.header
        initial={false}
        animate={{ y: hidden && !reduced ? '-102%' : '0%' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          aria-hidden
          className={cn(
            'hairline absolute inset-0 -z-10 border-b transition-opacity duration-500 ease-expo',
            solid ? 'glass opacity-100' : 'border-transparent opacity-0',
          )}
        />

        <div
          className={cn(
            'shell flex items-center justify-between gap-6 transition-[padding] duration-500 ease-expo',
            solid ? 'py-3.5 sm:py-4' : 'py-5 sm:py-6 md:py-8',
          )}
        >
          {/* `shrink-0`: el reset global aplica `min-width: 0` a todo, asi que
              sin esto el bloque de marca se encoge por debajo de su contenido y
              el rotulo, que va en `whitespace-nowrap`, se mete por debajo de la
              navegacion. */}
          <div className="flex shrink-0 items-baseline gap-4">
            {/* A la home y no a un ancla: `#inicio` solo existe en la home,
                asi que desde /contacto o /proyectos el logotipo no llevaba a
                ninguna parte. */}
            <Link
              href="/"
              className={cn(
                'text-[1.3125rem] leading-[1.15] whitespace-nowrap text-fg transition-opacity duration-500 ease-expo sm:text-[1.5rem]',
                open ? 'pointer-events-none opacity-0' : 'opacity-100',
              )}
            >
              {site.firstName}{' '}
              <span className="script-accent text-accent">{site.lastName}</span>
            </Link>
          </div>

          <div className="hidden items-center gap-8 lg:flex xl:gap-10 2xl:gap-12">
            <nav aria-label="Navegación principal">
              <ul className="flex items-center gap-6 xl:gap-8 2xl:gap-9">
                {navItems.map((item) => {
                  if (item.children && item.children.length > 0) {
                    return (
                      <li key={item.id} className="relative group/dropdown">
                        <div className="flex items-center gap-1">
                          <NavLink
                            href={item.href}
                            label={item.label}
                            active={active === item.id}
                            external={item.external}
                          />
                          <span
                            aria-hidden
                            className="text-[0.625rem] text-fg-faint -ml-0.5 transition-transform duration-300 ease-expo group-hover/dropdown:rotate-180 group-focus-within/dropdown:rotate-180"
                          >
                            ▾
                          </span>
                        </div>

                        {/* Dropdown panel */}
                        <div className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 translate-y-1 transition-all duration-300 ease-expo group-hover/dropdown:pointer-events-auto group-hover/dropdown:opacity-100 group-hover/dropdown:translate-y-0 group-focus-within/dropdown:pointer-events-auto group-focus-within/dropdown:opacity-100 group-focus-within/dropdown:translate-y-0">
                          <div className="w-max min-w-72 overflow-hidden rounded-xl border hairline glass bg-surface-alt/95 shadow-2xl p-2 backdrop-blur-md">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                className="group/item flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 hover:bg-wine/10"
                              >
                                <div>
                                  <span className="block whitespace-nowrap font-serif text-[1.125rem] font-medium leading-tight text-fg-muted group-hover/item:text-fg">
                                    {sub.label}
                                  </span>
                                  <span className="block eyebrow text-[0.625rem] tracking-wider text-fg-faint mt-0.5">
                                    {sub.id === 'your-signature-formula' ? 'Programa insignia' : 'Trabajos'}
                                  </span>
                                </div>
                                <span
                                  aria-hidden
                                  className="script-accent text-accent text-xl leading-none transition-transform duration-300 group-hover/item:translate-x-1"
                                >
                                  →
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </li>
                    )
                  }

                  return (
                    // `flex` como en el item con desplegable: sin el, el enlace
                    // cuelga de la linea base de una caja de linea mas alta y
                    // queda unos pixeles por debajo de «Servicios».
                    <li key={item.id} className="flex items-center">
                      <NavLink
                        href={item.href}
                        label={item.label}
                        active={active === item.id}
                        external={item.external}
                      />
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Cerrar el menú de navegación' : 'Abrir el menú de navegación'}
            // Con el panel abierto este boton queda FUERA de la trampa de foco,
            // asi que un usuario de teclado no puede alcanzarlo: el cierre
            // accesible es el «Cerrar» de dentro del dialogo. Dejarlo visible
            // solo duplicaba el control encima del panel, asi que se retira.
            className={cn(
              'group relative -mr-1 flex size-11 cursor-pointer items-center justify-center text-fg transition-opacity duration-300 ease-expo lg:hidden',
              open && 'pointer-events-none opacity-0',
            )}
            tabIndex={open ? -1 : undefined}
            aria-hidden={open || undefined}
          >
            {/* Hamburguesa dibujada: la linea central se disuelve y las otras
                dos se cruzan sobre el eje. */}
            <span aria-hidden className="relative block h-4 w-7">
              <span
                className={cn(
                  'absolute top-1/2 left-0 h-px w-full origin-center bg-current transition-transform duration-500 ease-expo',
                  open ? 'rotate-45' : '-translate-y-[6px]',
                )}
              />
              <span
                className={cn(
                  'absolute top-1/2 left-0 h-px w-[64%] bg-current transition-all duration-400 ease-expo group-hover:w-full',
                  open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100',
                )}
              />
              <span
                className={cn(
                  'absolute top-1/2 left-0 h-px w-full origin-center bg-current transition-transform duration-500 ease-expo',
                  open ? '-rotate-45' : 'translate-y-[6px]',
                )}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <MobileSidebar open={open} onClose={close} />
    </>
  )
}
