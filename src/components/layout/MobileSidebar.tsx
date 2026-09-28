'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { NavLink } from '@/components/layout/NavLink'
import { navItems } from '@/content/navigation'
import { site } from '@/content/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

function focusables(root: HTMLElement | null) {
  if (!root) return [] as HTMLElement[]
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0,
  )
}

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]
const QUART: [number, number, number, number] = [0.76, 0, 0.24, 1]

export type MobileSidebarProps = {
  open: boolean
  onClose: () => void
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  const reduced = usePrefersReducedMotion()

  // El listener de teclado no debe resuscribirse cada vez que el padre recrea
  // `onClose`, asi que se lee a traves de una ref.
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return

    restoreRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const panel = panelRef.current
    const first = focusables(panel)[0]
    ;(first ?? panel)?.focus({ preventScroll: true })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const items = focusables(panelRef.current)
      const head = items[0]
      const tail = items[items.length - 1]
      if (!head || !tail) return

      const active = document.activeElement
      const inside = panelRef.current?.contains(active instanceof Node ? active : null)

      if (event.shiftKey && (active === head || !inside)) {
        event.preventDefault()
        tail.focus()
      } else if (!event.shiftKey && (active === tail || !inside)) {
        event.preventDefault()
        head.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  // Devuelve el foco al disparador. Depende solo de `open` para no dispararse
  // en cada render del padre.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      return
    }
    if (!wasOpenRef.current) return
    wasOpenRef.current = false
    restoreRef.current?.focus({ preventScroll: true })
  }, [open])

  const panelMotion = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        initial: { x: '100%' },
        animate: { x: '0%', transition: { duration: 0.72, ease: EXPO } },
        exit: { x: '100%', transition: { duration: 0.48, ease: QUART } },
      }

  return (
    // Overlay y panel son hijos directos y con `key` propia: AnimatePresence
    // solo garantiza la salida de los hijos que rastrea el mismo.
    <AnimatePresence>
      {open ? (
        <motion.button
          key="overlay"
          type="button"
          aria-label="Cerrar el menú"
          tabIndex={-1}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5, ease: EXPO } }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: QUART } }}
          className="fixed inset-0 z-80 cursor-pointer bg-wine/70 backdrop-blur-[3px] lg:hidden"
        />
      ) : null}

      {open ? (
        <motion.div
          key="panel"
          ref={panelRef}
          id="menu-principal"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          tabIndex={-1}
          {...panelMotion}
          className="hairline fixed top-0 right-0 z-90 flex h-dvh w-[84%] max-w-104 flex-col overflow-hidden border-l bg-surface-alt lg:hidden"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar el menú de navegación"
            className="group absolute top-5 right-4 z-20 flex size-11 cursor-pointer items-center justify-center text-fg sm:top-6"
          >
            <span aria-hidden className="relative block h-4 w-7">
              <span className="absolute top-1/2 left-0 h-px w-full origin-center rotate-45 bg-current transition-transform duration-500 ease-expo group-hover:rotate-[225deg]" />
              <span className="absolute top-1/2 left-0 h-px w-full origin-center -rotate-45 bg-current transition-transform duration-500 ease-expo group-hover:rotate-[-225deg]" />
            </span>
          </button>

          <div className="relative z-10 flex flex-1 flex-col overflow-y-auto px-7 pt-28 pb-10 sm:px-9">
            <motion.nav
              aria-label="Navegación principal"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: reduced ? 0 : 0.06,
                    delayChildren: reduced ? 0 : 0.22,
                  },
                },
              }}
              className="mt-10"
            >
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    variants={{
                      hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 26 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, ease: EXPO },
                      },
                    }}
                  >
                    <NavLink
                      variant="sidebar"
                      href={item.href}
                      label={item.label}
                      index={i - 1}
                      onClick={onClose}
                      external={item.external}
                    />

                    {item.children && item.children.length > 0 && (
                      <div className="pl-6 pb-2 pt-0.5 space-y-1.5 border-l border-rule ml-3 my-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.id}
                            href={sub.href}
                            onClick={onClose}
                            className="group flex items-center justify-between py-2 text-lead text-fg-muted hover:text-fg transition-colors duration-300"
                          >
                            <span className="flex items-center gap-2">
                              <span className="script-accent text-accent text-xl">✦</span>
                              <span className="font-serif font-medium">{sub.label}</span>
                            </span>
                            <ArrowUpRight className="size-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: EXPO, delay: reduced ? 0 : 0.6 },
              }}
              className="hairline mt-auto space-y-6 border-t pt-8"
            >
              <div className="space-y-1.5">
                <p className="eyebrow text-fg-faint">Escríbeme</p>
                <a
                  href={`mailto:${site.email}`}
                  className="block text-lead wrap-break-word text-fg-muted underline decoration-current underline-offset-[6px] transition-colors duration-400 hover:text-fg"
                >
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="block text-body tabular-nums text-fg-muted transition-colors duration-400 hover:text-fg-muted"
                >
                  {site.phone}
                </a>
              </div>

              <p className="eyebrow text-fg-faint">
                {site.location} · {site.timezone}
              </p>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
