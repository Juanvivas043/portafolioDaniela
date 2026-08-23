import { z } from 'zod'

/**
 * Esquema compartido por el cliente y el servidor.
 *
 * Que el navegador y la ruta de API validen con el MISMO objeto es lo que
 * garantiza que un mensaje que pasa en pantalla pase tambien en el servidor:
 * no hay dos listas de reglas que puedan desincronizarse.
 */

/** Motivos de contacto. El `value` viaja en el POST; el `label` se muestra. */
export const SUBJECT_OPTIONS = [
  { value: 'colaboracion-marca', label: 'Colaboración de marca' },
  { value: 'produccion-audiovisual', label: 'Producción audiovisual' },
  { value: 'social-media', label: 'Social media' },
  { value: 'consultoria', label: 'Consultoría' },
  { value: 'otro', label: 'Otro' },
] as const satisfies readonly { value: string; label: string }[]

export type SubjectValue = (typeof SUBJECT_OPTIONS)[number]['value']

/**
 * Al estar `SUBJECT_OPTIONS` congelada con `as const`, este `map` ya infiere la
 * union de literales, no `string[]`: `z.enum` recibe los valores exactos.
 */
const SUBJECT_VALUES: readonly SubjectValue[] = SUBJECT_OPTIONS.map(
  (option) => option.value,
)

export const contactSchema = z.object({
  nombre: z
    .string({ error: 'Escribe tu nombre.' })
    .trim()
    .min(2, { error: 'Tu nombre necesita al menos 2 caracteres.' })
    .max(80, { error: 'Tu nombre no puede pasar de 80 caracteres.' }),

  email: z
    .string({ error: 'Escribe tu correo electrónico.' })
    .trim()
    .min(1, { error: 'Escribe tu correo electrónico.' })
    .max(160, { error: 'Ese correo es demasiado largo.' })
    .pipe(z.email({ error: 'Ese correo no parece válido. Revísalo.' })),

  asunto: z.enum(SUBJECT_VALUES, {
    error: 'Elige de qué quieres hablar.',
  }),

  mensaje: z
    .string({ error: 'Cuéntame en qué estás pensando.' })
    .trim()
    .min(10, { error: 'Escribe al menos 10 caracteres para poder ayudarte.' })
    .max(2000, {
      error: 'El mensaje se pasa de 2000 caracteres. Resúmelo un poco.',
    }),

  /**
   * Trampa para bots: es invisible para una persona, asi que cualquier valor
   * distinto de vacio delata un envio automatico.
   */
  sitio: z
    .string()
    .max(0, { error: 'Este campo debe quedar vacío.' })
    .optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

/** Etiqueta legible de un motivo, para pintarlo en el correo. */
export function subjectLabel(value: string): string {
  return SUBJECT_OPTIONS.find((option) => option.value === value)?.label ?? value
}

/**
 * Aplana los `issues` de Zod a `campo -> mensaje`.
 *
 * Se queda con el primer problema de cada campo: mostrar tres errores a la vez
 * en un mismo input no ayuda a corregirlo.
 */
export function toFieldErrors(error: z.ZodError<unknown>): Record<string, string> {
  const errors: Record<string, string> = {}

  for (const issue of error.issues) {
    const key = issue.path[0]
    if (typeof key !== 'string') continue
    if (errors[key] === undefined) errors[key] = issue.message
  }

  return errors
}
