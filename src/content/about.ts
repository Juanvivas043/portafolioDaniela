/**
 * Bloque «Sobre mi»: biografia, datos duros, proceso y retratos.
 *
 * TODO(daniela): texto provisional escrito en primera persona. Criticos al
 * sustituir: `paragraphs` (es la voz del sitio, tiene que sonar a ella) y
 * `stats`, cuyos numeros deben ser reales o desaparecer — un dato inflado es lo
 * primero que un cliente verifica. `signature` se pinta en la tipografia script
 * y solo aguanta una linea corta; los retratos necesitan `alt` descriptivo.
 */
import { image } from '@/lib/images'
import type { ProcessStep, ProjectImage, Stat } from '@/types'

export const about: {
  paragraphs: readonly string[]
  stats: readonly Stat[]
  process: readonly ProcessStep[]
  heroPortrait: ProjectImage
  portrait: ProjectImage
  portraitAlt: ProjectImage
  signature: string
} = {
  paragraphs: [
    'Soy creadora de contenido dentro de una agencia de marketing. Eso quiere decir que no vendo mi cara: produzco lo que las marcas publican. Escribo el guion, lo dirijo en set, superviso el montaje y después leo los números para saber qué conservar del mes siguiente.',
    'Llegué acá por el lado del texto. Empecé transcribiendo entrevistas en una pasantía y me quedé con la costumbre de escuchar cómo habla la gente antes de escribir por ella. Todavía hoy la primera parte de cualquier proyecto que tomo son dos o tres conversaciones con quien conoce el producto de verdad.',
    'Trabajo con equipos chicos y calendarios que se puedan sostener. Prefiero una serie de ocho piezas que la audiencia reconoce a una campaña grande que nadie puede repetir en tres meses. Vivo en Caracas y ruedo donde haga falta.',
  ],
  stats: [
    { value: '6', suffix: '+', label: 'Años produciendo contenido de marca' },
    { value: '40', suffix: '+', label: 'Marcas acompañadas entre agencia y freelance' },
    { value: '500', suffix: '+', label: 'Piezas de video entregadas' },
    { value: '30', suffix: '+', label: 'Jornadas de rodaje dirigidas' },
  ],
  process: [
    {
      title: 'Escuchar',
      description:
        'Entrevisto a quien conoce el producto por dentro y reviso lo que la marca ya publicó. La voz suele estar ahí, sin ordenar, antes de que yo escriba una línea.',
    },
    {
      title: 'Decidir',
      description:
        'Cierro el ángulo, el formato y la frecuencia en un documento corto. Si algo no se puede sostener tres meses seguidos, no entra al plan.',
    },
    {
      title: 'Producir',
      description:
        'Llego al set con guion técnico y lista de planos. El día de rodaje se va en grabar, no en resolver lo que debió resolverse antes.',
    },
    {
      title: 'Revisar',
      description:
        'Leo retención, guardados y compartidos al mes siguiente, y ajusto el plan. Retirar un formato que no funciona también es parte del trabajo.',
    },
  ],
  /**
   * Retrato del hero. Es la unica fotografia REAL que hay ahora mismo, de ahi
   * que tenga entrada propia: `portrait` y `portraitAlt` siguen siendo
   * marcadores de posicion y forman pareja entre si en «Sobre mi».
   *
   * El original sin recortar esta en `assets/raw/portrait-hero.webp`.
   */
  heroPortrait: image(
    '/images/portrait-hero.webp',
    'Daniela Jiménez de cuerpo entero en estudio, mirando a cámara',
    600,
    750,
  ),
  portrait: image(
    '/images/portrait-principal.webp',
    'Daniela Jiménez de pie junto a una ventana, mirando a cámara',
    900,
    1200,
  ),
  portraitAlt: image(
    '/images/portrait-secundario.webp',
    'Daniela Jiménez revisando un encuadre en el monitor durante un rodaje',
    800,
    1000,
  ),
  signature: 'Primero escuchar, después escribir',
}
