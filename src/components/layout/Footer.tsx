import { ArrowUpRight } from 'lucide-react'

import { NavLink } from '@/components/layout/NavLink'
import { navItems } from '@/content/navigation'
import { site } from '@/content/site'
import { socials } from '@/content/socials'

export function Footer() {
  // Se resuelve en el servidor (build): calcularlo en cliente desajustaria la
  // hidratacion en el cambio de ano.
  const year = new Date().getFullYear()

  return (
    <footer data-tone="plum" className="hairline relative isolate border-t bg-surface text-fg">
      <div className="shell grid gap-y-14 py-20 lg:grid-cols-12 lg:gap-x-8 lg:py-28">
        <div className="lg:col-span-6 xl:col-span-5">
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
              className="text-lead tabular-nums text-fg-muted transition-colors duration-400 ease-expo hover:text-fg-muted"
            >
              {site.phone}
            </a>
          </p>
          <p className="eyebrow mt-8 text-fg-faint">
            {site.location} · {site.timezone}
          </p>
        </div>

        <nav
          aria-label="Navegación del pie"
          className="lg:col-span-3 lg:col-start-8 xl:col-start-8"
        >
          <p className="eyebrow text-fg-faint">Secciones</p>
          <ul className="mt-5 flex flex-col gap-3">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <NavLink href={item.href} label={item.label} index={i - 1} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="eyebrow text-fg-faint">Redes</p>
          <ul className="mt-5 flex flex-col gap-3">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-fg-muted transition-colors duration-400 ease-expo hover:text-fg-muted"
                  >
                    <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
                    <span className="eyebrow">{social.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-400 ease-expo group-hover:translate-x-0 group-hover:opacity-100"
                      strokeWidth={1.5}
                    />
                    <span className="sr-only">{social.handle}</span>
                  </a>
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
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
          <p className="eyebrow text-fg-faint">
            © {year} {site.name}
          </p>
          <p className="eyebrow hidden text-fg-faint md:block">{site.role}</p>
          <a
            href="#inicio"
            className="group eyebrow relative inline-flex items-center gap-2 text-fg-muted transition-colors duration-400 ease-expo hover:text-fg"
          >
            Volver arriba
            <ArrowUpRight
              aria-hidden
              className="size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
