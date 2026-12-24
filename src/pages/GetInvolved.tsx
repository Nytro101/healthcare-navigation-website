import { type ComponentType } from 'react'
import { Link } from 'react-router-dom'

import { SpotCalendar, SpotClipboard, SpotHands, SpotHeart, SpotInterpreter, SpotPhone, SpotPortal } from '@/components/illustrations'
import { Reveal } from '@/components/Reveal'
import { Container, Lattice, PageHero, SectionTitle } from '@/components/section'
import { Button } from '@/components/ui/button'
import { FeatureTile, TintCard, TickList } from '@/components/visuals'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'

const copy: Localized<{
  title: string
  intro: string
  roles: string
  rules: string
  rulesIntro: string
  can: string
  handOff: string
  never: string
  advisorsTitle: string
  advisorsLine: string
  write: string
}> = {
  en: {
    title: 'Help families get all the way to care.',
    intro: 'A small student team. We add volunteers only when there is supervised work to do.',
    roles: 'Volunteer roles',
    rules: 'The rules come first',
    rulesIntro: 'Many volunteers are under 18, so an adult is always involved.',
    can: 'Volunteers can',
    handOff: 'Must hand off',
    never: 'Never',
    advisorsTitle: 'Adult advisors wanted',
    advisorsLine: 'Social workers, nurses, community health workers or teachers with community ties.',
    write: 'Write to us',
  },
  es: {
    title: 'Ayude a las familias a llegar hasta la atención.',
    intro: 'Un equipo pequeño de estudiantes. Solo sumamos voluntarios cuando hay trabajo supervisado.',
    roles: 'Funciones de voluntariado',
    rules: 'Primero, las reglas',
    rulesIntro: 'Muchos voluntarios son menores de 18, así que siempre participa un adulto.',
    can: 'Los voluntarios pueden',
    handOff: 'Deben pasar a otros',
    never: 'Nunca',
    advisorsTitle: 'Buscamos asesores adultos',
    advisorsLine: 'Trabajadores sociales, enfermeras, promotores de salud o maestros con lazos en la comunidad.',
    write: 'Escríbanos',
  },
}

const roleArt: ComponentType<{ className?: string }>[] = [SpotHands, SpotPhone, SpotPortal, SpotInterpreter, SpotCalendar, SpotClipboard]

/** First sentence only, so each role card stays to one line. */
const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0]

export default function GetInvolved() {
  const t = useCopy(copy)
  const { volunteerRoles, volunteerLimits } = useContent()

  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<SpotHands className="size-56" />} />

      <section className="py-12" aria-labelledby="roles">
        <Container>
          <SectionTitle id="roles" title={t.roles} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {volunteerRoles.map((r, i) => {
              const Art = roleArt[i % roleArt.length]
              return (
                <li key={r.title}>
                  <Reveal delay={(i % 3) * 0.06} className="h-full">
                    <FeatureTile art={<Art className="size-20" />} title={r.title} line={firstSentence(r.body)} />
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <Lattice />

      <section className="py-12" aria-labelledby="rules">
        <Container>
          <SectionTitle id="rules" title={t.rules} intro={t.rulesIntro} />
          <div className="grid gap-6 lg:grid-cols-3">
            <TintCard tone="sage" title={t.can}>
              <TickList items={volunteerLimits.can} />
            </TintCard>
            <TintCard tone="amber" title={t.handOff}>
              <TickList items={volunteerLimits.mustHandOff} mark="dot" />
            </TintCard>
            <TintCard tone="terracotta" title={t.never}>
              <TickList items={volunteerLimits.never} mark="cross" />
            </TintCard>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="paper-card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
            <SpotHeart className="size-24 shrink-0" />
            <div className="flex-1">
              <h2 className="text-[2rem] leading-tight">{t.advisorsTitle}</h2>
              <p className="mt-1 text-lg text-muted-foreground">{t.advisorsLine}</p>
            </div>
            <Button asChild size="lg">
              <Link to="/contact">{t.write}</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
