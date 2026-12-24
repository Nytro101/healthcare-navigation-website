import { Ear, Eye, HeartHandshake, Stethoscope } from 'lucide-react'

import { FamilyScene } from '@/components/illustrations'
import { Reveal } from '@/components/Reveal'
import { Container, Lattice, PageHero, SectionTitle } from '@/components/section'
import { TintCard, TickList } from '@/components/visuals'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'

/**
 * TEAM: add real team members here once they agree to be listed.
 * Use first names or initials only if anyone is under 18.
 */
const team: { name: string; role: string }[] = []

const copy: Localized<{
  title: string
  intro: string
  valuesTitle: string
  values: { title: string; line: string }[]
  statusTitle: string
  teamTitle: string
  teamEmpty: string
  learnTitle: string
  learnLine: string
}> = {
  en: {
    title: 'A student-led project in Houston and Katy.',
    intro: 'Families get a referral, and then nobody checks if they got care. We want to close that gap.',
    valuesTitle: 'What we believe',
    values: [
      { title: 'Listen first', line: 'We learn from families and partners before we build.' },
      { title: 'Count real visits', line: 'Success is an appointment that happened.' },
      { title: 'Be honest', line: 'If we haven’t checked it, we say so.' },
      { title: 'Stay nonmedical', line: 'Health questions go to health professionals.' },
    ],
    statusTitle: 'Where we are',
    teamTitle: 'Our team',
    teamEmpty: 'A small group of high school students. Profiles and our adult advisor will be added here.',
    learnTitle: 'What we’re learning',
    learnLine: 'Nothing yet. We haven’t finished a pilot, and we won’t claim results we don’t have.',
  },
  es: {
    title: 'Un proyecto estudiantil en Houston y Katy.',
    intro: 'Las familias reciben una referencia y luego nadie revisa si recibieron atención. Queremos cerrar esa brecha.',
    valuesTitle: 'En qué creemos',
    values: [
      { title: 'Escuchar primero', line: 'Aprendemos de familias y aliados antes de construir.' },
      { title: 'Contar citas reales', line: 'El éxito es una cita que sí ocurrió.' },
      { title: 'Ser honestos', line: 'Si no lo hemos revisado, lo decimos.' },
      { title: 'No dar consejos médicos', line: 'Las preguntas de salud van a profesionales de salud.' },
    ],
    statusTitle: 'Dónde estamos',
    teamTitle: 'Nuestro equipo',
    teamEmpty: 'Un grupo pequeño de estudiantes de preparatoria. Aquí agregaremos perfiles y a nuestro asesor adulto.',
    learnTitle: 'Lo que estamos aprendiendo',
    learnLine: 'Nada todavía. No hemos terminado un piloto, y no diremos resultados que no tenemos.',
  },
}

const valueIcons = [Ear, HeartHandshake, Eye, Stethoscope]
const statusTones = ['sage', 'amber', 'plain'] as const

export default function About() {
  const t = useCopy(copy)
  const { statusBoard } = useContent()
  const columns = [statusBoard.now, statusBoard.developing, statusBoard.future]

  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<FamilyScene className="w-[26rem]" />} />

      <section className="py-12" aria-labelledby="values">
        <Container>
          <SectionTitle id="values" title={t.valuesTitle} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((v, i) => {
              const Icon = valueIcons[i]
              return (
                <li key={v.title}>
                  <Reveal delay={i * 0.06} className="paper-card h-full p-6">
                    <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-terracotta-soft">
                      <Icon className="size-7 text-terracotta-text" />
                    </span>
                    <h3 className="mt-4 text-[1.4rem]">{v.title}</h3>
                    <p className="mt-1 text-muted-foreground">{v.line}</p>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <Lattice />

      <section className="py-12" aria-labelledby="status">
        <Container>
          <SectionTitle id="status" title={t.statusTitle} />
          <div className="grid gap-6 lg:grid-cols-3">
            {columns.map((col, i) => (
              <TintCard key={col.title} tone={statusTones[i]} title={col.title}>
                <TickList items={col.items} mark={i === 0 ? 'tick' : 'dot'} />
              </TintCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-6 lg:grid-cols-2">
          <TintCard title={t.teamTitle}>
            {team.length > 0 ? (
              <ul className="space-y-2 text-lg">
                {team.map((m) => (
                  <li key={m.name}>
                    <strong>{m.name}</strong>, {m.role}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-lg text-muted-foreground">{t.teamEmpty}</p>
            )}
          </TintCard>
          <TintCard title={t.learnTitle}>
            <p className="text-lg text-muted-foreground">{t.learnLine}</p>
          </TintCard>
        </Container>
      </section>
    </>
  )
}
