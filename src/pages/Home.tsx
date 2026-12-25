import { ArrowUpRight, Search, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAssistant } from '@/assistant/context'
import { GuideCard } from '@/components/GuideCard'
import { HeroMap } from '@/components/HeroMap'
import {
  HelperFace,
  SpotCalendar,
  SpotClipboard,
  SpotHands,
  SpotHeart,
  SpotPhone,
  SpotReferral,
} from '@/components/illustrations'
import { QuickGuide } from '@/components/QuickGuide'
import { openSearch } from '@/components/layout/search'
import { Reveal } from '@/components/Reveal'
import { RevealText } from '@/components/RevealText'
import { StepsStory } from '@/components/StepsStory'
import { Container, SectionTitle } from '@/components/section'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'

interface HomeCopy {
  pilot: string
  title: string
  lead: string
  searchPrompt: string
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
    searchPrompt: 'What do you need help with?',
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
    searchPrompt: '¿Con qué necesita ayuda?',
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
      {/* HERO: the promise, a search box, and a map where the route draws itself */}
      <section className="px-2 pt-2 sm:px-4">
        <div className="rounded-[32px] bg-ink text-card sm:rounded-[44px]">
          <Container className="grid grid-cols-1 items-center gap-12 py-10 sm:py-14 lg:min-h-[min(calc(100svh-9rem),48rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-[clamp(2.9rem,6.6vw,5.9rem)] leading-[0.98] tracking-[-0.045em] text-card">
                <RevealText text={t.title} />
              </h1>
              <Reveal delay={0.35}>
                <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#cfe0de] sm:text-[1.35rem]">{t.lead}</p>
                <button
                  type="button"
                  onClick={openSearch}
                  className="group mt-8 flex min-h-16 w-full max-w-xl cursor-pointer items-center gap-3 rounded-full bg-card py-2 pl-5 pr-2 text-left text-base sm:pl-6 sm:text-lg text-muted-foreground transition-shadow hover:shadow-[0_0_0_4px_#f2b134]"
                >
                  <span className="flex-1">{t.searchPrompt}</span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-terracotta text-ink transition-transform duration-300 group-hover:scale-105">
                    <Search aria-hidden="true" className="size-5" />
                  </span>
                </button>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {journeys.slice(0, 3).map((j) => (
                    <li key={j.slug}>
                      <Link
                        to={`/guides/${j.slug}`}
                        className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-card/35 px-4 text-base font-semibold text-card transition-colors hover:border-card hover:bg-card hover:text-ink"
                      >
                        {j.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 flex items-center gap-2 text-[#cfe0de]">
                  <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-terracotta" />
                  {t.pilot}
                </p>
              </Reveal>
            </div>
            <HeroMap labels={t.how.slice(1).map((s) => s.title)} className="mx-auto max-w-[34rem] print:hidden" />
          </Container>
        </div>
      </section>

      {/* HOW IT WORKS: a scroll story, one picture per step */}
      <section className="pb-14 pt-20 sm:pt-28" aria-labelledby="how-title">
        <Container>
          <SectionTitle id="how-title" title={t.howTitle} />
          <StepsStory steps={t.how.map((step, i) => ({ ...step, Art: howArt[i] }))} />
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

      {/* QUICK QUESTIONS */}
      <section className="mx-2 my-10 rounded-[32px] bg-sage-soft py-14 sm:mx-4 sm:rounded-[44px] sm:py-20" aria-labelledby="ask-title">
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
              <div className="flex flex-col items-center gap-5 rounded-[32px] bg-terracotta p-6 text-center sm:flex-row sm:p-10 sm:text-left">
                <HelperFace className="size-24 shrink-0 rounded-full border-4 border-card" />
                <div className="flex-1">
                  <h2 className="text-[2rem] leading-tight">{t.askTitle2}</h2>
                  <p className="mt-1 text-lg text-ink">{t.askLine}</p>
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
              <Link to={to} className="paper-card lift group flex h-full items-center gap-4 p-5 sm:gap-5 sm:p-8">
                <Art className="wiggle size-16 shrink-0 sm:size-28" />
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
