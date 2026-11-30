import { VideoPlayer } from '@/components/ui/VideoPlayer'
import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { imageUrl } from '@/lib/images'

const projects: { id: string; title: string; brands: [string, string][] }[] = [
  { id: 'ovejita', title: 'Básicos con intención', brands: [['ovejita', 'Ovejita']] },
  { id: 'balu-black-friday', title: 'Black Friday, con otra mirada', brands: [['balu', 'Balú']] },
  { id: 'moda', title: 'Moda en movimiento', brands: [['localness', 'Localness'], ['ce', 'C E']] },
  { id: 'maquillaje', title: 'El detalle cuenta', brands: [['glam-eclat', 'Glam Éclat']] },
  { id: 'cuidado-capilar', title: 'Una historia de cuidado', brands: [['gr-cuidado-personal', 'GR Cuidado Personal']] },
  { id: 'balu-tolon', title: 'Estilo que recorre la ciudad', brands: [['tolon', 'Tolón'], ['balu', 'Balú']] },
]
function Brand({ id, name }: { id: string; name: string }) {
  return <Image src={imageUrl(`/images/creacion-de-contenido/logo-${id}.webp`)} alt={name} width={64} height={64} className="size-16 rounded-full object-cover" />
}
export function ContentCreation() {
  return <>
    <Section id="creacion-de-contenido" className="overflow-hidden pt-36 lg:pt-44" aria-labelledby="contenido-titulo">
      <p className="eyebrow text-accent">Creación de contenido / Para marcas</p>
      <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
        <Reveal variant="up" amount={0} className="lg:col-span-7"><h1 id="contenido-titulo" className="text-h1 lg:col-span-7">Estrategia que se ve.<br /><span className="script-accent text-accent">Contenido que conecta.</span></h1></Reveal>
        <Reveal variant="up" className="lg:col-span-5"><p className="text-lead text-fg-muted">Mi metodología donde la estrategia digital, la dirección creativa y el estilismo se encuentran.</p></Reveal>
      </div>
      <Reveal variant="fade" className="mt-12 grid gap-8 border-t hairline pt-8 md:grid-cols-2">
        <p className="max-w-[52ch] text-body text-fg-muted">No solo estoy frente a la cámara: dirijo, creo, edito y ejecuto cada pieza desde cero para que el contenido de las marcas no sea un anuncio más, sino una historia que mi comunidad realmente quiere ver y consumir.</p>
        <p className="text-h3 text-accent md:text-right">Estrategia + Estética<br /><span className="script-accent">Contenido con firma propia.</span></p>
      </Reveal>
    </Section>
    <Section id="piezas-contenido" aria-labelledby="piezas-titulo">
      <p className="eyebrow text-fg-faint">01 / De la idea a la pantalla</p>
      <h2 id="piezas-titulo" className="mt-5 text-h2">Historias con <span className="script-accent text-accent">identidad.</span></h2>
      <div className="mt-14 grid items-start gap-12 md:grid-cols-3">
        {projects.map((project, i) => <Reveal key={project.id} variant="up" delay={i * 0.08} className={i % 3 === 1 ? 'md:pt-16' : ''}>
          <div className="relative border border-wine/10 bg-white p-2 pb-6 shadow-sm">
            <span aria-hidden className="absolute -top-3 left-6 z-10 h-9 w-3 rounded-full border-2 border-wine/35" />
            <VideoPlayer src={`/videos/creacion-de-contenido/${project.id}.mp4`}
              title={project.title} width={976} height={1350}
              poster={imageUrl(`/images/creacion-de-contenido/${project.id}.webp`)} />
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">{project.brands.map(([id, name]) => <Brand key={id} id={id} name={name} />)}</div>
        </Reveal>)}
      </div>
    </Section>
    <Section id="hablemos-contenido">
      <Reveal variant="up" className="mt-20 border-t hairline pt-12 text-center"><h2 className="text-h2">Tu marca tiene una <span className="script-accent text-accent">historia.</span></h2><p className="mt-5 text-lead text-fg-muted">Vamos a encontrar la forma de contarla.</p><ButtonLink href="/contacto" variant="primary" className="mt-8">Creemos algo juntas</ButtonLink></Reveal>
    </Section>
  </>
}
