import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAssistant } from '@/assistant/context'
import { GuideCard } from '@/components/GuideCard'
import {
  FamilyScene,
  HelperFace,
  SpotCalendar,
  SpotClipboard,
  SpotHands,
  SpotHeart,
  SpotPhone,
  SpotReferral,
  WavyLine,
} from '@/components/illustrations'
import { QuickGuide } from '@/components/QuickGuide'
import { Reveal } from '@/components/Reveal'
import { Container, Lattice, SectionTitle } from '@/components/section'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'

interface HomeCopy {
  pilot: string
  title: string
  lead: string
  findGuide: string
  forOrgs: string
  caption: [string, string]
  howTitle: string
  how: { title: string; line: string }[]
  guidesTitle: string
  guidesIntro: string
  askTitle: string
  askIntro: string
  askTitle2: string
  askLine: string
  askButton: string
  orgsTitle: string
  orgsLine: string
  orgsLink: string
  helpTitle: string
  helpLine: string
  helpLink: string
}

const copy: Localized<HomeCopy> = {
  en: {
    pilot: 'Student-led pilot in Houston and Katy',
    title: 'From referral to a real appointment.',
    lead: 'After a doctor refers you, we check in until the visit really happens.',
    findGuide: 'Find your guide',
    forOrgs: 'For organizations',
    caption: ['We stay with you', 'until the visit happens.'],
    howTitle: 'How it works',
    how: [
      { title: 'You get a referral', line: 'Your doctor sends you to a specialist.' },
      { title: 'We check in', line: 'A quick call on day 2 and day 7.' },
      { title: 'The visit is booked', line: 'With an interpreter or ride if needed.' },
      { title: 'You get care', line: 'We only count it when the visit happens.' },
    ],
    guidesTitle: 'Guides',
    guidesIntro: 'Short steps, and the words to say on the phone.',
    askTitle: 'Know what to ask',
    askIntro: 'Pick a topic and get questions to bring to your next call.',
    askTitle2: 'Ask CarePath',
    askLine: 'A helper that finds the right guide for your question, in English or Spanish.',
    askButton: 'Ask a question',
    orgsTitle: 'For community organizations',
    orgsLine: 'We add follow-up for your clients’ referrals. Your staff stays in charge.',
    orgsLink: 'How a partnership works',
    helpTitle: 'Want to help?',
    helpLine: 'Students and adult advisors, supervised and trained.',
    helpLink: 'Ways to get involved',
  },
  es: {
    pilot: 'Piloto estudiantil en Houston y Katy',
    title: 'De la referencia a una cita de verdad.',
    lead: 'Después de que su médico lo refiere, lo acompañamos hasta que la cita de verdad ocurra.',
    findGuide: 'Buscar su guía',
    forOrgs: 'Para organizaciones',
    caption: ['Lo acompañamos', 'hasta que llegue a su cita.'],
    howTitle: 'Cómo funciona',
    how: [
      { title: 'Recibe una referencia', line: 'Su médico lo envía a un especialista.' },
      { title: 'Le damos seguimiento', line: 'Una llamada corta el día 2 y el día 7.' },
      { title: 'Se hace la cita', line: 'Con intérprete o transporte si lo necesita.' },
      { title: 'Recibe atención', line: 'Solo cuenta cuando la cita de verdad ocurre.' },
    ],
    guidesTitle: 'Guías',
    guidesIntro: 'Pasos cortos y las palabras para decir por teléfono.',
    askTitle: 'Sepa qué preguntar',
    askIntro: 'Elija un tema y reciba preguntas para su próxima llamada.',
    askTitle2: 'Pregúntele a CarePath',
    askLine: 'Un ayudante que encuentra la guía correcta para su pregunta, en inglés o español.',
    askButton: 'Hacer una pregunta',
    orgsTitle: 'Para organizaciones comunitarias',
    orgsLine: 'Damos seguimiento a las referencias de sus clientes. Su personal sigue a cargo.',
    orgsLink: 'Cómo funciona una alianza',
    helpTitle: '¿Quiere ayudar?',
    helpLine: 'Estudiantes y asesores adultos, con supervisión y capacitación.',
    helpLink: 'Formas de participar',
  },
}

const howArt = [SpotReferral, SpotPhone, SpotCalendar, SpotHeart]

export default function Home() {
  const t = useCopy(copy)
  const { journeys } = useContent()
  const assistant = useAssistant()

  return (
    <>
      {/* HERO */}
      <section>
        <Container className="grid grid-cols-1 items-center gap-12 pb-12 pt-10 sm:pt-14 lg:min-h-[min(calc(100svh-7rem),46rem)] lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-border bg-card px-4 py-1.5 font-semibold text-ink">
              <ShieldCheck aria-hidden="true" className="size-5 text-sage-text" />
              {t.pilot}
            </p>
            <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,6rem)] leading-[0.98] tracking-[-0.045em]">{t.title}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground sm:text-[1.35rem]">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/guides">{t.findGuide}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/organizations">{t.forOrgs}</Link>
              </Button>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[34rem]">
            <div className="rounded-[40px] bg-sage-soft px-4 pt-6">
              <FamilyScene className="w-full" />
            </div>
            <figcaption className="mt-5 text-center font-serif text-[1.3rem] font-semibold leading-snug text-ink">
              {t.caption[0]},
              <br />
              <span className="wavy">{t.caption[1]}</span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <Lattice />

      {/* HOW IT WORKS: four pictures, one line each */}
      <section className="py-14" aria-labelledby="how-title">
        <Container>
          <SectionTitle id="how-title" title={t.howTitle} center />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <WavyLine className="pointer-events-none absolute left-[12%] right-[12%] top-16 hidden h-5 text-sage lg:block" />
            {t.how.map((step, i) => {
              const Art = howArt[i]
              return (
                <li key={step.title}>
                  <Reveal delay={i * 0.08} className="relative flex flex-col items-center text-center">
                    <span className="relative grid size-32 place-items-center rounded-[36px] bg-card border border-border">
                      <Art className="size-24" />
                      <span className="absolute -right-1 -top-1 grid size-9 place-items-center rounded-full bg-terracotta font-serif text-lg font-bold text-ink">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="mt-5 text-2xl">{step.title}</h3>
                    <p className="mt-1 max-w-[16rem] text-muted-foreground">{step.line}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>

      {/* GUIDES */}
      <section className="py-14" aria-labelledby="guides-title">
        <Container>
          <SectionTitle id="guides-title" title={t.guidesTitle} intro={t.guidesIntro} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journeys.map((j, i) => (
              <li key={j.slug}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <GuideCard journey={j} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Lattice />

      {/* QUICK QUESTIONS */}
      <section className="py-14" aria-labelledby="ask-title">
        <Container>
          <SectionTitle id="ask-title" title={t.askTitle} intro={t.askIntro} />
          <QuickGuide />
        </Container>
      </section>

      {/* ASK CAREPATH */}
      {site.assistant.enabled && (
        <section className="py-6">
          <Container>
            <Reveal>
              <div className="paper-card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
                <HelperFace className="size-24 shrink-0 rounded-full bg-sage-soft" />
                <div className="flex-1">
                  <h2 className="text-[2rem] leading-tight">{t.askTitle2}</h2>
                  <p className="mt-1 text-lg text-muted-foreground">{t.askLine}</p>
                </div>
                <Button size="lg" onClick={() => assistant.open()}>
                  {t.askButton}
                </Button>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* ORGANIZATIONS AND VOLUNTEERS */}
      <section className="py-14">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { Art: SpotClipboard, title: t.orgsTitle, line: t.orgsLine, link: t.orgsLink, to: '/organizations' },
            { Art: SpotHands, title: t.helpTitle, line: t.helpLine, link: t.helpLink, to: '/get-involved' },
          ].map(({ Art, title, line, link, to }, i) => (
            <Reveal key={to} delay={i * 0.08} className="h-full">
              <Link to={to} className="paper-card group flex h-full items-center gap-4 p-5 sm:gap-5 sm:p-6 transition-transform hover:-translate-y-1">
                <Art className="size-16 shrink-0 sm:size-24" />
                <span className="min-w-0">
                  <span className="block font-serif text-[1.45rem] leading-tight text-ink sm:text-[1.6rem]">{title}</span>
                  <span className="mt-1 block text-muted-foreground">{line}</span>
                  <span className="mt-3 inline-flex items-center gap-1 font-semibold text-ink underline decoration-shadow-line underline-offset-4 group-hover:decoration-ink">
                    {link} <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  )
}
