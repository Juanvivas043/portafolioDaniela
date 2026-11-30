import Link from 'next/link'

import { NavLink } from '@/components/layout/NavLink'
import { navItems } from '@/content/navigation'
import { site } from '@/content/site'
import { socials } from '@/content/socials'

/**
 * Monograma de marca, el mismo trazo que el favicon.
 *
 * Va dibujado aqui en lugar de servirse como imagen porque hereda
 * `currentColor`: asi funciona tanto sobre el pie en ciruela como en cualquier
 * otro tono sin necesidad de una segunda version del archivo.
 */
function Monograma({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden focusable="false" className={className}>
      <rect
        x="3.5"
        y="3.5"
        width="57"
        height="57"
        rx="4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.45"
      />
      <path
        d="M12 12 H26 V52 H12 V48.5 H17 V15.5 H12 Z M26 12 C43 12 52 20 52 32 C52 44 43 52 26 52 Z M26 18.5 C36 18.5 42 23 42 32 C42 41 36 45.5 26 45.5 Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

export function Footer() {
  // Se resuelve en el servidor (build): calcularlo en cliente desajustaria la
  // hidratacion en el cambio de ano.
  const year = new Date().getFullYear()

  return (
    <footer data-tone="wine" className="hairline relative isolate border-t bg-surface text-fg">
      {/* Reparto en doce columnas: 5 para el contacto, que es lo que pesa, y
          dos bloques de 3 alineados al borde derecho. La columna 6 queda vacia
          como respiro entre el email grande y las listas. */}
      <div className="shell grid gap-y-14 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:py-28">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="eyebrow text-fg-faint">Hablemos</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-5 inline-block max-w-full text-h3 leading-tight wrap-break-word text-fg-muted transition-colors duration-500 ease-expo hover:text-fg"
          >
            <span className="relative inline-block">
              {site.email}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-0"
              />
            </span>
          </a>
          <p className="mt-6">
            <a
              href={`tel:${site.phoneHref}`}
              className="text-lead tabular-nums text-fg-muted transition-colors duration-400 ease-expo hover:text-fg"
            >
              {site.phone}
            </a>
          </p>
          <p className="eyebrow mt-8 text-fg-faint">
            {site.location} · {site.timezone}
          </p>
        </div>

        <nav aria-label="Navegación del pie" className="lg:col-span-3 lg:col-start-7">
          <p className="eyebrow border-b hairline pb-3 text-fg-faint">Secciones</p>
          <ul className="mt-4 flex flex-col gap-3">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  index={i - 1}
                  external={item.external}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3 lg:col-start-10">
          <p className="eyebrow border-b hairline pb-3 text-fg-faint">Redes</p>
          <ul className="mt-4 flex flex-col gap-3">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <li
                  key={social.label}
                  className="flex items-baseline gap-2.5 text-fg-muted"
                >
                  <Icon
                    aria-hidden
                    className="size-3.5 shrink-0 translate-y-0.5"
                    strokeWidth={1.5}
                  />
                  {social.href ? <a href={social.href} target="_blank" rel="noopener noreferrer" className="eyebrow underline underline-offset-4">{social.label}</a> : <span className="eyebrow">{social.label}</span>}
                  <span className="ml-auto text-[0.8125rem] text-fg-faint">
                    {social.handle}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Firma a sangre: la caja recorta las descendentes por abajo, de modo
          que el nombre queda apoyado sobre la regla inferior. */}
      <div className="overflow-hidden px-gutter" aria-hidden>
        <p className="-mb-[0.13em] text-display text-fg-muted sm:whitespace-nowrap">
          {site.firstName}{' '}
          <span className="script-accent text-gradient">{site.lastName}</span>
        </p>
      </div>

      <div className="hairline border-t">
        {/* Tres columnas iguales para que el copyright quede centrado respecto
            a la pagina y no respecto al hueco que dejen sus vecinos. Por debajo
            de `sm` se apila: en un movil no caben tres bloques en una linea. */}
        <div className="shell flex flex-col items-center gap-3 py-6 sm:grid sm:grid-cols-3 sm:items-center sm:gap-x-8">
          <p className="eyebrow text-fg-faint sm:justify-self-start">
            Desarrollado por <a href="https://portafoliojuandev.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">JuanDev</a>
          </p>

          <p className="eyebrow text-fg-faint sm:justify-self-center">
            © {year} {site.name}
          </p>

          {/* El monograma sustituye al «Volver arriba». Apunta a la raiz y no a
              un ancla: `#inicio` solo existe en la home, asi que desde
              /contacto o una ficha no llevaba a ninguna parte. */}
          <Link
            href="/"
            aria-label={`Ir al inicio — ${site.name}`}
            className="group grid size-11 shrink-0 cursor-pointer place-items-center text-fg-muted transition-colors duration-400 ease-expo hover:text-fg sm:justify-self-end"
          >
            <Monograma className="size-7 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
