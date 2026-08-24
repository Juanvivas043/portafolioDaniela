import { Marquee } from '@/components/ui/Marquee'
import { marqueeWords } from '@/content/site'

/**
 * Cinta entre el hero y «Sobre mi».
 *
 * El envoltorio recorta y la banda es mas ancha que el viewport: girada, sus
 * extremos salen de cuadro en lugar de dejar cunas vacias en las esquinas, y
 * el recorte impide que el giro genere scroll horizontal. El relleno vertical
 * del envoltorio tiene que superar la altura que gana la banda al rotar, o el
 * giro se veria cortado por arriba y por abajo.
 */
export function MarqueeBand() {
  return (
    <div className="relative overflow-clip bg-surface py-10 sm:py-14 lg:py-16">
      <div data-tone="plum"
        className="ml-[-6%] w-[112%] -rotate-2 border-y hairline bg-surface py-5 text-fg-muted sm:py-7">
        <Marquee
          items={marqueeWords}
          pauseOnHover
          // La pista recorta su desbordamiento: sin holgura de linea, la
          // mascara cortaria los descendentes de la serif.
          className="text-h3 leading-[1.4]"
        />
      </div>
    </div>
  )
}
