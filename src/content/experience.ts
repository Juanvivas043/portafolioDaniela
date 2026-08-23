/**
 * Trayectoria profesional, de lo mas reciente a lo mas antiguo.
 *
 * TODO(daniela): datos provisionales. Criticos al sustituir: `company` (usa el
 * nombre legal o comercial correcto), `period` y `startYear` (deben coincidir:
 * `startYear` es lo que ordena la lista) y `current`, que debe estar en un solo
 * puesto. Los `highlights` conviene que sean verificables si alguien pregunta.
 */
import type { ExperienceItem } from '@/types'

export const experience: readonly ExperienceItem[] = [
  {
    company: 'Estudio Mediana',
    role: 'Creadora de contenido senior',
    period: '2023 — Actualidad',
    startYear: 2023,
    location: 'Caracas, Venezuela',
    description:
      'Llevo el contenido de cuatro cuentas de la agencia, desde el plan editorial hasta el máster entregado. Trabajo pegada a los equipos de pauta y de cuentas, así que lo que escribo ya nace pensando en dónde se va a publicar y con qué presupuesto.',
    highlights: [
      'Armé el sistema de series recurrentes que hoy usan las cuatro cuentas para producir sin depender de un rodaje por pieza',
      'Dirijo entre seis y ocho jornadas de rodaje al año con equipos de tres a cinco personas',
      'Formé a dos creadores junior en guion de video corto y revisión de copys',
    ],
    current: true,
  },
  {
    company: 'Independiente',
    role: 'Creadora de contenido freelance',
    period: '2021 — 2023',
    startYear: 2021,
    location: 'Caracas, Venezuela',
    description:
      'Trabajé directo con marcas pequeñas y estudios de diseño: tiendas, cafés, talleres. Al no tener equipo detrás aprendí a cerrar un proyecto entera, desde el brief y el presupuesto hasta la entrega y el reporte del mes siguiente.',
    highlights: [
      'Sostuve once clientes recurrentes, la mayoría llegados por referencia de otro cliente',
      'Produje y edité más de trescientas piezas verticales, casi siempre sola en set',
      'Dejé instalados manuales de tono en cuatro marcas para que pudieran seguir sin mí',
    ],
  },
  {
    company: 'Nordo Café',
    role: 'Coordinadora de contenido',
    period: '2020 — 2021',
    startYear: 2020,
    location: 'Caracas, Venezuela',
    description:
      'Mi primer puesto in-house y el primero en el que vi una marca desde adentro todos los días. Llevaba el calendario de las tres cuentas de la marca, escribía los copys y coordinaba las sesiones de foto con el tostador.',
    highlights: [
      'Ordené el calendario editorial en pilares fijos y pasé de publicar por impulso a publicar por plan',
      'Coordiné doce sesiones de foto de producto y su banco de imágenes',
      'Empecé el reporte mensual de métricas que la marca sigue usando',
    ],
  },
  {
    company: 'Agencia Bruma',
    role: 'Pasante de contenido',
    period: '2019 — 2020',
    startYear: 2019,
    location: 'Caracas, Venezuela',
    description:
      'Entré a apoyar al equipo creativo y terminé haciendo de todo: transcribir entrevistas, cargar equipos, cronometrar cortes. Ahí aprendí cómo se ve un rodaje por dentro y por qué la preproducción decide el día.',
    highlights: [
      'Asistí en más de veinte rodajes publicitarios como apoyo de producción',
      'Transcribí y ordené el archivo de entrevistas de dos campañas completas',
      'Escribí mis primeros guiones de video corto bajo revisión del equipo creativo',
    ],
  },
] as const
