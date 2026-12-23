import { Link } from 'react-router-dom'

import { Container, PageHero, SectionHeading } from '@/components/section'
import { volunteerLimits, volunteerRoles } from '@/data/content'

const limitCols = [
  { key: 'can', title: 'Volunteers can', text: 'text-route-green' },
  { key: 'mustHandOff', title: 'Volunteers must hand off', text: 'text-ink' },
  { key: 'never', title: 'Volunteers never', text: 'text-alert' },
] as const

export default function GetInvolved() {
  return (
    <>
      <PageHero
        crumb="Get involved"
        title="Help families get all the way to care"
        intro="We’re a small student team. We add volunteers only when there is real, supervised work for them to do."
        stripe="var(--route-green)"
      />

      <section className="py-16">
        <Container>
          <SectionHeading title="Volunteer roles" />
          <dl className="max-w-4xl border-b border-ink">
            {volunteerRoles.map((r, i) => (
              <div key={r.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-ink py-5 md:grid-cols-[3rem_15rem_1fr]">
                <span aria-hidden="true" className="row-span-2 font-serif text-3xl leading-none text-rubric md:row-span-1">
                  {i + 1}
                </span>
                <dt className="font-serif text-xl font-semibold text-ink">{r.title}</dt>
                <dd className="mt-1 text-lg text-muted-foreground md:mt-0">{r.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-signage py-16">
        <Container>
          <SectionHeading
            title="The rules every volunteer learns first"
            intro="Many of our volunteers are under 18, so an adult supervisor is always involved. These limits protect families."
          />
          <div className="grid gap-x-10 gap-y-10 border-t-[3px] border-double border-ink pt-6 lg:grid-cols-3">
            {limitCols.map(({ key, title, text }) => (
              <section key={key} aria-labelledby={`limit-${key}`} className="min-w-0">
                <h3 id={`limit-${key}`} className={`text-2xl ${text}`}>
                  {title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {volunteerLimits[key].map((item) => (
                    <li key={item} className="border-t border-rule pt-3 text-lg">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="max-w-2xl border-t-[3px] border-double border-ink pt-6 text-lg text-ink/90">
            <h2 className="text-3xl text-ink">Adult advisors</h2>
            <p className="mt-3">
              Every volunteer works under an adult advisor. We especially need a social worker, nurse, community health worker,
              or teacher with community ties. If that is you, or you want to volunteer,{' '}
              <Link className="font-bold text-ink underline decoration-rubric decoration-2 underline-offset-4" to="/contact">
                write to us from the contact page
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
