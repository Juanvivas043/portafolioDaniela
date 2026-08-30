'use client'

import { ArrowUpRight, Check } from 'lucide-react'
import { useId, useRef, useState } from 'react'

import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import {
  Field,
  Input,
  Select,
  Textarea,
  describedBy,
} from '@/components/ui/Field'
import { site } from '@/content/site'
import {
  SUBJECT_OPTIONS,
  contactSchema,
  toFieldErrors,
} from '@/lib/validation'
import { cn, toIndexLabel } from '@/lib/utils'

export type ContactFormProps = {
  className?: string
  /** Compacta el formulario para espacios estrechos (ej. un pie de pagina) */
  compact?: boolean
  /** Texto del boton de envio */
  submitLabel?: string
  /** Se llama tras un envio correcto */
  onSuccess?: () => void
}

type FieldName = 'nombre' | 'email' | 'asunto' | 'mensaje'

type FormValues = Record<FieldName, string> & { sitio: string }

type Status = 'idle' | 'enviando' | 'ok' | 'error'

const EMPTY_VALUES: FormValues = {
  nombre: '',
  email: '',
  asunto: '',
  mensaje: '',
  sitio: '',
}

/** Orden de los campos: fija tambien la numeracion editorial de las etiquetas. */
const FIELD_ORDER: readonly FieldName[] = [
  'nombre',
  'email',
  'asunto',
  'mensaje',
]

function labelFor(name: FieldName, text: string): string {
  return `${toIndexLabel(FIELD_ORDER.indexOf(name))} — ${text}`
}

/**
 * Formulario de contacto autosuficiente.
 *
 * No pinta titulo, fondo ni margenes propios y hereda el color del contenedor,
 * asi que sirve tanto dentro de la seccion de contacto como suelto en un pie de
 * pagina o un modal. Toda la presentacion de alrededor es del que lo usa.
 */
export function ContactForm({
  className,
  compact = false,
  submitLabel = 'Enviar mensaje',
  onSuccess,
}: ContactFormProps) {
  const uid = useId()
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const fieldId = (name: FieldName) => `${uid}-${name}`
  const honeypotId = `${uid}-sitio`

  /**
   * Revalida UN campo contra el esquema completo.
   *
   * Se parsea el objeto entero y se mira solo la clave pedida: asi no hay una
   * segunda copia de las reglas que pueda divergir del esquema compartido.
   */
  function validateField(name: FieldName, next: FormValues) {
    const result = contactSchema.safeParse(next)
    const message = result.success ? undefined : toFieldErrors(result.error)[name]

    setErrors((prev) => {
      if (prev[name] === message) return prev
      const copy = { ...prev }
      if (message === undefined) delete copy[name]
      else copy[name] = message
      return copy
    })
  }

  function update(name: FieldName, value: string) {
    const next = { ...values, [name]: value }
    setValues(next)

    // Solo se revalida al escribir si el campo YA estaba en error: de lo
    // contrario saltaria "escribe al menos 10 caracteres" en la primera letra.
    if (errors[name] !== undefined) validateField(name, next)

    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'enviando') return

    const result = contactSchema.safeParse(values)

    if (!result.success) {
      const fieldErrors = toFieldErrors(result.error)
      setErrors(fieldErrors)
      setStatus('idle')
      setFeedback('')

      // Llevar el foco al primer campo en rojo evita que el error quede fuera
      // de pantalla en moviles. Se busca por `name` y no por id: `useId`
      // genera ids con caracteres que no valen como selector CSS.
      const firstInvalid = FIELD_ORDER.find(
        (name) => fieldErrors[name] !== undefined,
      )
      if (firstInvalid) {
        const control = formRef.current?.elements.namedItem(firstInvalid)
        if (control instanceof HTMLElement) control.focus()
      }
      return
    }

    setStatus('enviando')
    setFeedback('')

    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      })

      // La respuesta puede no ser JSON (502 de un proxy, HTML de error).
      const data: unknown = await response.json().catch(() => null)
      const body =
        typeof data === 'object' && data !== null
          ? (data as { ok?: boolean; message?: string; errors?: Record<string, string> })
          : null

      if (response.ok && body?.ok) {
        setValues(EMPTY_VALUES)
        setErrors({})
        setStatus('ok')
        onSuccess?.()
        return
      }

      if (body?.errors) {
        setErrors(body.errors as Partial<Record<FieldName, string>>)
        setStatus('idle')
        setFeedback('Revisa los campos marcados.')
        return
      }

      setStatus('error')
      setFeedback(
        body?.message ??
          'No pudimos enviar tu mensaje. Inténtalo otra vez en un momento.',
      )
    } catch {
      setStatus('error')
      setFeedback(
        'Parece que no hay conexión. Comprueba tu red e inténtalo de nuevo.',
      )
    }
  }

  const enviando = status === 'enviando'
  // Un unico origen para la ayuda del mensaje: lo que pinta `Field` y lo que
  // apunta el `aria-describedby` tienen que ser el mismo valor.
  const mensajeHint = compact
    ? undefined
    : 'Cuéntame la marca, el formato y las fechas.'

  if (status === 'ok') {
    return (
      <div
        className={cn('max-w-prose', className)}
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow flex items-center gap-2 text-accent">
          <Check aria-hidden="true" strokeWidth={1.25} className="size-4" />
          Mensaje enviado
        </p>
        <p className="mt-5 text-h3 leading-tight">
          Gracias por escribirme. Ya tengo tu mensaje y{' '}
          <span className="script-accent text-accent">te respondo</span> en menos
          de 48 horas.
        </p>
        <p className="mt-4 text-body text-current/70">
          Si es algo urgente, escríbeme directamente a{' '}
          <a
            href={`mailto:${site.email}`}
            className="text-fg-muted underline decoration-wine-soft underline-offset-4 transition-colors duration-300 hover:decoration-rose"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setFeedback('')
          }}
          className="eyebrow mt-8 inline-flex cursor-pointer items-center gap-1.5 text-current/55 transition-colors duration-300 hover:text-accent"
        >
          Escribir otro mensaje
          <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-3.5" />
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className={cn('relative w-full', className)}
    >
      <Stagger
        as="div"
        stagger={0.07}
        amount={0.15}
        className={cn(
          'grid grid-cols-1 gap-x-10',
          compact ? 'gap-y-6' : 'gap-y-9 sm:grid-cols-2',
        )}
      >
        <StaggerItem as="div">
          <Field
            label={labelFor('nombre', 'Nombre')}
            htmlFor={fieldId('nombre')}
            error={errors.nombre}
            required
          >
            <Input
              id={fieldId('nombre')}
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Cómo te llamas"
              value={values.nombre}
              maxLength={80}
              aria-invalid={errors.nombre !== undefined || undefined}
              aria-describedby={describedBy(fieldId('nombre'), {
                error: errors.nombre,
              })}
              onChange={(event) => update('nombre', event.target.value)}
              onBlur={() => validateField('nombre', values)}
            />
          </Field>
        </StaggerItem>

        <StaggerItem as="div">
          <Field
            label={labelFor('email', 'Correo')}
            htmlFor={fieldId('email')}
            error={errors.email}
            required
          >
            <Input
              id={fieldId('email')}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tu@correo.com"
              value={values.email}
              maxLength={160}
              aria-invalid={errors.email !== undefined || undefined}
              aria-describedby={describedBy(fieldId('email'), {
                error: errors.email,
              })}
              onChange={(event) => update('email', event.target.value)}
              onBlur={() => validateField('email', values)}
            />
          </Field>
        </StaggerItem>

        <StaggerItem as="div" className={compact ? undefined : 'sm:col-span-2'}>
          <Field
            label={labelFor('asunto', 'De qué hablamos')}
            htmlFor={fieldId('asunto')}
            error={errors.asunto}
            required
          >
            <Select
              id={fieldId('asunto')}
              name="asunto"
              value={values.asunto}
              aria-invalid={errors.asunto !== undefined || undefined}
              aria-describedby={describedBy(fieldId('asunto'), {
                error: errors.asunto,
              })}
              onChange={(event) => update('asunto', event.target.value)}
              onBlur={() => validateField('asunto', values)}
            >
              {/* El desplegable nativo hereda los colores del sistema: las
                  opciones necesitan su propio fondo para no salir en blanco. */}
              <option value="" disabled className="bg-surface-alt text-fg">
                Elige un motivo
              </option>
              {SUBJECT_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-surface-alt text-fg"
                >
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
        </StaggerItem>

        <StaggerItem as="div" className={compact ? undefined : 'sm:col-span-2'}>
          <Field
            label={labelFor('mensaje', 'Tu mensaje')}
            htmlFor={fieldId('mensaje')}
            error={errors.mensaje}
            required
            hint={mensajeHint}
          >
            <Textarea
              id={fieldId('mensaje')}
              name="mensaje"
              rows={compact ? 3 : 5}
              placeholder="En qué estás pensando"
              value={values.mensaje}
              maxLength={2000}
              aria-invalid={errors.mensaje !== undefined || undefined}
              aria-describedby={describedBy(fieldId('mensaje'), {
                error: errors.mensaje,
                hint: mensajeHint,
              })}
              onChange={(event) => update('mensaje', event.target.value)}
              onBlur={() => validateField('mensaje', values)}
            />
          </Field>
        </StaggerItem>
      </Stagger>

      {/*
        Trampa para bots. Fuera de pantalla en lugar de `display:none`: los
        bots ignoran los campos ocultos con display, pero rellenan los que el
        DOM declara visibles. `aria-hidden` + `tabIndex -1` lo mantienen fuera
        del alcance de teclado y de lectores de pantalla.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={honeypotId}>No rellenes este campo</label>
        <input
          id={honeypotId}
          name="sitio"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.sitio}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, sitio: event.target.value }))
          }
        />
      </div>

      <div
        className={cn(
          'mt-10 flex flex-wrap items-center gap-x-8 gap-y-4',
          compact && 'mt-7',
        )}
      >
        <Button type="submit" disabled={enviando}>
          {enviando ? 'Enviando…' : submitLabel}
        </Button>

        {!compact ? (
          <p className="text-[0.8125rem] text-current/45">
            O escríbeme a{' '}
            <a
              href={`mailto:${site.email}`}
              className="text-current/70 underline decoration-wine-soft underline-offset-4 transition-colors duration-300 hover:text-accent"
            >
              {site.email}
            </a>
          </p>
        ) : null}
      </div>

      {/* Region viva: anuncia el resultado sin robar el foco. */}
      <div aria-live="polite" className="min-h-6">
        {feedback ? (
          <p
            className={cn(
              'mt-5 text-[0.875rem] leading-snug',
              status === 'error' ? 'text-accent' : 'text-current/60',
            )}
          >
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  )
}
