/**
 * Datos transversales del sitio.
 *
 * TODO(daniela): reemplazar por los datos reales antes de publicar.
 * Todo el contenido editable vive en `src/content/`; ningun componente tiene
 * texto de negocio incrustado.
 */
/**
 * Ultimo recurso, cuando el entorno no aporta ninguna URL utilizable.
 *
 * Es el dominio que asigno Vercel al proyecto, asi que un despliegue sin
 * configurar nada ya se describe correctamente a si mismo.
 *
 * TODO(daniela): sustituir cuando haya dominio propio. El `canonical`, el
 * `og:url` y el `sitemap.xml` salen de aqui: si apuntan a un dominio que no es
 * el definitivo, Google entiende que el original es ese otro.
 */
const URL_POR_DEFECTO = 'https://portafoliodaniela-hazel.vercel.app'

/**
 * Candidatas por orden de preferencia.
 *
 * Las dos de Vercel las expone la propia plataforma (variables de sistema) y
 * llegan como nombre de host, sin protocolo. Estan aqui para que un despliegue
 * al que nadie ha configurado nada se describa con SU dominio real en lugar de
 * con el de reserva. Se usan las variantes `NEXT_PUBLIC_` a proposito: este
 * modulo tambien viaja al cliente, y una variable sin ese prefijo valdria
 * `undefined` alli, dando dos valores distintos para el mismo dato.
 */
function candidatasDeUrl(): (string | undefined)[] {
  return [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL,
    process.env.NEXT_PUBLIC_VERCEL_URL,
  ]
}

/**
 * Resuelve la URL publica del sitio sin poder fallar nunca.
 *
 * Antes esto era `process.env.NEXT_PUBLIC_SITE_URL ?? URL_POR_DEFECTO`, y eso
 * tumbaba el despliegue: `??` solo cubre `null` e `undefined`, pero la variable
 * llega DEFINIDA Y VACIA (asi la inyecta el proveedor cuando existe sin valor).
 * La cadena vacia pasaba el filtro, `new URL('')` lanzaba `ERR_INVALID_URL` y
 * el build moria al recolectar la metadata del layout.
 *
 * Ademas es habitual escribir el dominio sin protocolo, asi que se completa.
 */
function resolverUrlDelSitio(): string {
  for (const bruto of candidatasDeUrl()) {
    const limpio = bruto?.trim()
    if (!limpio) continue

    const candidata = /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`

    try {
      const parsed = new URL(candidata)
      // Sin barra final: el resto del sitio compone `${site.url}/algo`, y una
      // doble barra rompe los canonical, el sitemap y las URLs de Open Graph.
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '')
    } catch {
      // Valor inservible: se prueba la siguiente candidata.
    }
  }

  return URL_POR_DEFECTO
}

export const site = {
  name: 'Daniela Jiménez',
  /** Nombre partido para poder componer el titular del hero. */
  firstName: 'Daniela',
  lastName: 'Jiménez',
  role: 'Fashion Stylist | Dirección Creativa',
  /** Bajada corta. Aparece en el hero y en la metadata. */
  tagline:
    'Visto con intención y te enseño a transformar tu imagen en tu mejor carta de presentación. Tu ropa es la herramienta más potente para comunicar quién eres y destacar.',
  /** Frase larga para `description` de SEO. */
  description:
    'Portafolio de Daniela Jiménez (Daji / @dajidress). Fashion Stylist, Asesora de Imagen certificada (Academia Barhoum) y Directora Creativa. Metodología y programas de styling con intención.',
  email: 'hola@danielajimenez.com',
  phone: '+58 412 000 0000',
  phoneHref: '+584120000000',
  location: 'Caracas, Venezuela',
  /** Disponibilidad mostrada en el hero y en contacto. */
  availability: 'Disponible para proyectos',
  timezone: 'GMT-4',
  /** Origen absoluto, sin barra final. Ver `resolverUrlDelSitio`. */
  url: resolverUrlDelSitio(),
} as const

/** Palabras que rotan en la banda marquee bajo el hero. */
export const marqueeWords = [
  'Fashion Styling',
  'Asesoría de Imagen',
  'Dirección Creativa',
  'Psicología de la Moda',
  'Armario Cápsula',
  'Personal Shopper',
  'Estrategia Visual',
  'Estilismo Editorial',
] as const
