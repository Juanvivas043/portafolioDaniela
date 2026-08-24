import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Contact } from '@/components/sections/Contact'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Escríbele a ${site.name}: colaboraciones de marca, producción audiovisual, social media y consultoría. Respuesta en menos de 48 horas.`,
  alternates: { canonical: '/contacto' },
  openGraph: {
    type: 'website',
    url: `${site.url}/contacto`,
    title: `Contacto — ${site.name}`,
    description: `Cuéntale tu proyecto a ${site.name}.`,
  },
}

/**
 * Pagina de contacto.
 *
 * Es literalmente la misma seccion que cierra la home. Esto es lo que hacia
 * falta que `Contact` fuese reutilizable de verdad: aporta su propio marco
 * (titular, datos, redes) y compone dentro `ContactForm`, asi que aqui no hay
 * que duplicar ni el formulario ni la validacion ni el envio.
 *
 * El `id` se cambia a proposito: en esta ruta no hay un ancla `#contacto` a la
 * que saltar, y repetir el id de la home confundiria al indicador de seccion
 * activa si algun dia se comparte cabecera con anclas.
 */
export default function ContactoPage() {
  return (
    <>
      <Header />

      <main id="contenido">
        <Contact id="contacto-pagina" className="pt-40" />
      </main>

      <Footer />
    </>
  )
}
