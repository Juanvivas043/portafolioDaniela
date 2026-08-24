import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { cn } from '@/lib/utils'

export type SectionHeadingProps = {
  /** Numeracion editorial ya formateada: `01`, `02`... */
  index?: string
  eyebrow: string
  title: string
  /** Indices (base 0) de las palabras del titulo que van en script. */
  scriptWords?: readonly number[]
  description?: string
  align?: 'left' | 'center'
  titleAs?: 'h2' | 'h3'
  /** Id del titulo, para el `aria-labelledby` de la `Section`. */
  titleId?: string
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  scriptWords,
  description,
  align = 'left',
  titleAs = 'h2',
  titleId,
  className,
  titleClassName,
}: SectionHeadingProps) {
  const Title = titleAs
  const centered = align === 'center'

  return (
    <header
      className={cn(
        'relative flex flex-col',
        centered ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <Reveal
        as="div"
        variant="fade"
        duration={0.7}
        className={cn(
          'flex w-full items-center gap-4',
          centered && 'justify-center',
        )}
      >
        {index ? (
          <span className="eyebrow tabular-nums text-accent">{index}</span>
        ) : null}
        <span className="eyebrow text-fg-faint">{eyebrow}</span>
        {/* La regla nace corta y crece hacia la derecha al entrar: el recorte
            convierte el desplazamiento del hijo en una extension de la linea. */}
        <span className="hidden h-px flex-1 overflow-hidden sm:block">
          <Reveal
            as="span"
            variant="left"
            duration={1.2}
            delay={0.15}
            className="block h-px w-full"
          >
            <span
              aria-hidden
              className="block h-px w-full bg-rule"
            />
          </Reveal>
        </span>
      </Reveal>

      <Title
        id={titleId}
        className={cn(
          'mt-6 max-w-[18ch]',
          centered && 'max-w-[22ch]',
          'text-h1',
          titleClassName,
        )}
      >
        <SplitText
          as="span"
          text={title}
          scriptWords={scriptWords}
          delay={0.08}
          className="block"
        />
      </Title>

      {description ? (
        <Reveal
          as="p"
          variant="up"
          delay={0.28}
          className={cn(
            'mt-7 max-w-[52ch] text-lead text-fg-muted',
            centered && 'mx-auto',
          )}
        >
          {description}
        </Reveal>
      ) : null}
    </header>
  )
}
