'use client'

import { ChevronDown } from 'lucide-react'
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'

import { cn } from '@/lib/utils'

/**
 * Controles de formulario editoriales.
 *
 * Los colores de texto y de la regla salen de `currentColor`, de modo que los
 * campos adoptan el color del contenedor donde se coloquen en vez de imponer
 * uno. Solo el foco y el error usan color de marca fijo (`rose`), pensados
 * sobre las superficies oscuras del sitio.
 */

/** Ids derivados del control, para enlazar error y ayuda por aria. */
export function errorId(id: string): string {
  return `${id}-error`
}

export function hintId(id: string): string {
  return `${id}-hint`
}

/**
 * Calcula el `aria-describedby` de un control: el error manda sobre la ayuda
 * porque es lo que el lector de pantalla debe leer primero.
 */
export function describedBy(
  id: string,
  options: { error?: string | undefined; hint?: string | undefined },
): string | undefined {
  if (options.error) return errorId(id)
  if (options.hint) return hintId(id)
  return undefined
}

/**
 * Base compartida por los tres controles.
 *
 * `text-body` arranca en 17px: por debajo de 16px reales iOS hace zoom al
 * enfocar el campo y descoloca el layout.
 */
const controlBase = cn(
  'block w-full bg-transparent text-body font-serif text-current',
  'appearance-none border-0 border-b border-current/25 px-0 py-3',
  'transition-[border-color,box-shadow,background-color] duration-300 ease-expo',
  'placeholder:text-current/35 placeholder:italic',
  // El box-shadow engrosa la regla al enfocar sin empujar el layout, cosa que
  // si haria cambiar `border-b` a `border-b-2`.
  'focus:border-decor focus:shadow-[0_1px_0_0_var(--color-blush)] focus:outline-none',
  'disabled:cursor-not-allowed disabled:opacity-45',
  // El foco propio del campo ya es la regla: el outline global sobraria.
  'focus-visible:outline-none',
)

/** Estado de error: la regla se tine y se engrosa de forma permanente. */
const controlInvalid =
  'border-decor shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-blush)_70%,transparent)]'

export type FieldProps = {
  label: string
  /** Id del control que envuelve. Enlaza `<label>`, error y ayuda. */
  htmlFor: string
  error?: string | undefined
  required?: boolean
  hint?: string | undefined
  children: ReactNode
  className?: string
}

/**
 * Envoltorio de etiqueta + control + mensajes.
 *
 * No renderiza el control: lo recibe como `children` para poder envolver un
 * input, un textarea o un select sin bifurcar la logica.
 */
export function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn('group relative', className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          'eyebrow mb-1 block transition-colors duration-300',
          error ? 'text-accent' : 'text-current/55',
        )}
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent">
            {' '}
            *
          </span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={hintId(htmlFor)} className="mt-2 text-[0.8125rem] text-current/45">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={errorId(htmlFor)}
          role="alert"
          className="mt-2 text-[0.8125rem] leading-snug text-accent"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          controlBase,
          props['aria-invalid'] ? controlInvalid : undefined,
          className,
        )}
        {...props}
      />
    )
  },
)

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, rows = 4, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          controlBase,
          'resize-y leading-relaxed',
          props['aria-invalid'] ? controlInvalid : undefined,
          className,
        )}
        {...props}
      />
    )
  },
)

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>

/**
 * `appearance-none` borra la flecha nativa, asi que hay que dibujarla: es el
 * precio de que el campo no se vea como una caja gris del sistema.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ className, children, ...props }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            controlBase,
            'cursor-pointer pr-8',
            props['aria-invalid'] ? controlInvalid : undefined,
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1}
          className="pointer-events-none absolute right-0 bottom-4 size-4 text-current/50"
        />
      </div>
    )
  },
)
