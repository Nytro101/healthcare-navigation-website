import { HeartHandshake, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { SpotCalendar, SpotClipboard, SpotPhone, SpotReferral } from '@/components/illustrations'
import { Reveal } from '@/components/Reveal'
import { Container, Lattice, PageHero, SectionTitle } from '@/components/section'
import { Button } from '@/components/ui/button'
import { FeatureTile, Timeline, TintCard, TickList } from '@/components/visuals'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'

interface OrgCopy {
  title: string
  intro: string
  start: string
  offerTitle: string
  offer: { title: string; line: string }[]
  timelineTitle: string
  timelineIntro: string
  connected: string
  safeguards: string
  safeguardItems: string[]
  askTitle: string
  asks: string[]
  dontTitle: string
  contact: string
}

const copy: Localized<OrgCopy> = {
  en: {
    title: 'Referrals that turn into appointments.',
    intro: 'We add supervised student follow-up to your program. Your staff stays in charge.',
    start: 'Start a conversation',
    offerTitle: 'What we offer',
    offer: [
      { title: 'Follow-up calls', line: 'Check-ins after each referral, so your staff doesn’t chase them.' },
      { title: 'Plain handouts', line: 'Plain-language guides and scripts to print or text.' },
      { title: 'What we learn', line: 'Where referrals get stuck, with no personal details.' },
    ],
    timelineTitle: 'With each family',
    timelineIntro: 'Our pilot plan. We’ll adjust it with you.',
    connected: 'We only count',
    safeguards: 'Safeguards',
    safeguardItems: [
      'An adult advisor supervises all work.',
      'Families agree to follow-up first.',
      'We keep a made-up ID and the task status only.',
      'Volunteers never log in to accounts for families.',
      'Medical, legal or urgent issues go back to your staff.',
    ],
    askTitle: 'What we’d ask of you',
    asks: ['A 20-minute conversation', 'One staff contact', '3 to 5 families who agree to follow-up', 'A review of our handouts'],
    dontTitle: 'What we don’t do',
    contact: 'Contact us',
  },
  es: {
    title: 'Referencias que se convierten en citas.',
    intro: 'Agregamos seguimiento supervisado por estudiantes a su programa. Su personal sigue a cargo.',
    start: 'Empezar una conversación',
    offerTitle: 'Lo que ofrecemos',
    offer: [
      { title: 'Llamadas de seguimiento', line: 'Llamadas después de cada referencia, para que su personal no tenga que perseguirlas.' },
      { title: 'Folletos sencillos', line: 'Guías en lenguaje sencillo y guiones para imprimir o mandar por texto.' },
      { title: 'Lo que aprendemos', line: 'Dónde se atoran las referencias, sin datos personales.' },
    ],
    timelineTitle: 'Con cada familia',
    timelineIntro: 'Nuestro plan piloto. Lo ajustaremos con ustedes.',
    connected: 'Solo contamos',
    safeguards: 'Protecciones',
    safeguardItems: [
      'Un asesor adulto supervisa todo el trabajo.',
      'Las familias aceptan el seguimiento primero.',
      'Solo guardamos un número inventado y el estado de la tarea.',
      'Los voluntarios nunca entran a las cuentas de las familias.',
      'Lo médico, legal o urgente regresa a su personal.',
    ],
    askTitle: 'Lo que les pediríamos',
    asks: ['Una conversación de 20 minutos', 'Una persona de contacto', 'De 3 a 5 familias que acepten el seguimiento', 'Revisar nuestros folletos'],
    dontTitle: 'Lo que no hacemos',
    contact: 'Contáctenos',
  },
}

const offerArt = [SpotPhone, SpotReferral, SpotCalendar]

export default function Organizations() {
  const t = useCopy(copy)
  const { followUpProtocol, connectedDefinition, whatWeDontDo } = useContent()

  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<SpotClipboard className="size-56" />}>
        <Button asChild size="lg" className="mt-8">
          <Link to="/contact">{t.start}</Link>
        </Button>
      </PageHero>

      <section className="py-12" aria-labelledby="offer">
        <Container>
          <SectionTitle id="offer" title={t.offerTitle} />
          <div className="grid gap-6 md:grid-cols-3">
            {t.offer.map((o, i) => {
              const Art = offerArt[i]
              return (
                <Reveal key={o.title} delay={i * 0.06} className="h-full">
                  <FeatureTile art={<Art className="size-24" />} title={o.title} line={o.line} />
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <Lattice />

      <section className="py-12" aria-labelledby="timeline">
        <Container>
          <SectionTitle id="timeline" title={t.timelineTitle} intro={t.timelineIntro} />
          <Timeline steps={followUpProtocol} caption={t.timelineTitle} />
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-6 lg:grid-cols-2">
          <TintCard tone="sage" title={t.connected} icon={<HeartHandshake className="size-5 text-ink" />}>
            <TickList items={connectedDefinition} />
          </TintCard>
          <TintCard tone="amber" title={t.safeguards} icon={<ShieldCheck className="size-5 text-ink" />}>
            <TickList items={t.safeguardItems} mark="dot" />
          </TintCard>
          <TintCard title={t.askTitle}>
            <TickList items={t.asks} mark="dot" />
            <Button asChild className="mt-6">
              <Link to="/contact">{t.contact}</Link>
            </Button>
          </TintCard>
          <TintCard tone="terracotta" title={t.dontTitle}>
            <TickList items={whatWeDontDo} mark="cross" />
          </TintCard>
        </Container>
      </section>
    </>
  )
}
