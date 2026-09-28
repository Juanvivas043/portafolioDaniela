import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Contact } from '@/components/sections/Contact'
import { SignatureFormulaAbout } from '@/components/sections/SignatureFormulaAbout'
import { SignatureFormulaCurriculum } from '@/components/sections/SignatureFormulaCurriculum'
import { SignatureFormulaHero } from '@/components/sections/SignatureFormulaHero'
import { SignatureFormulaProcess } from '@/components/sections/SignatureFormulaProcess'
import { SignatureFormulaTarget } from '@/components/sections/SignatureFormulaTarget'
import { SignatureFormulaTransformation } from '@/components/sections/SignatureFormulaTransformation'
import { SignatureFormulaWeekOne } from '@/components/sections/SignatureFormulaWeekOne'
import { SignatureFormulaWeekTwo } from '@/components/sections/SignatureFormulaWeekTwo'
import { SignatureFormulaWeekThree } from '@/components/sections/SignatureFormulaWeekThree'
import { SignatureFormulaWeekFour } from '@/components/sections/SignatureFormulaWeekFour'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Your Signature Formula — Programa de Styling',
  description:
    'Tu programa de styling de 4 semanas con Daniela Jiménez. Metodología probada para proyectar una imagen intencional, reconocible y segura.',
  alternates: { canonical: '/servicios/your-signature-formula' },
  openGraph: {
    type: 'website',
    url: `${site.url}/servicios/your-signature-formula`,
    title: `Your Signature Formula — ${site.name}`,
    description:
      'Tu firma visual. Tu marca. Tu presencia. Programa de styling de 4 semanas.',
  },
}

export default function YourSignatureFormulaPage() {
  return (
    <>
      <Header />

      <main id="contenido" className="bg-surface text-fg min-h-screen">
        <SignatureFormulaHero />
        <SignatureFormulaAbout />
        <SignatureFormulaTarget />
        <SignatureFormulaTransformation />
        <SignatureFormulaProcess />
        <SignatureFormulaCurriculum />
        <SignatureFormulaWeekOne />
        <SignatureFormulaWeekTwo />
        <SignatureFormulaWeekThree />
        <SignatureFormulaWeekFour />
        <Contact id="contacto-formula" className="pt-20 border-t hairline border-rule" />
      </main>

      <Footer />
    </>
  )
}
