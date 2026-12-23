import { Link } from 'react-router-dom'

import { FollowUpTimetable } from '@/components/home/FollowUpTimetable'
import { RouteMap } from '@/components/home/RouteMap'
import { JourneyCard } from '@/components/JourneyCard'
import { QuickGuide } from '@/components/QuickGuide'
import { StatusBoard, WhatWeDontDo } from '@/components/StatusBoard'
import { Chapter, Container } from '@/components/section'
import { journeys } from '@/data/journeys'
import { defaultRoute, routes } from '@/data/routes'

/** The parts of this page, listed in the contents at the top. */
const parts = [
  { no: '1', id: 'schedule', title: 'The follow-up schedule' },
  { no: '2', id: 'before-you-call', title: 'Know what to ask before you call' },
  { no: '3', id: 'guides', title: 'Step-by-step guides' },
  { no: '4', id: 'status', title: 'What exists today' },
  { no: '5', id: 'organizations', title: 'A note for community organizations' },
]

const linkClass = 'font-bold text-ink underline decoration-rubric decoration-2 underline-offset-4 hover:decoration-ink'

export default function Home() {
  return (
    <>
      {/* TITLE PAGE: what this is, on the left; the contents, on the right. */}
      <section>
        <Container className="grid grid-cols-1 gap-12 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-20">
          <div>
            <p className="text-base font-bold text-muted-foreground">A handbook for families in Houston and Katy, Texas</p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.04] text-ink sm:text-[4.2rem]">
              A referral is the start of the trip, not the end.
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink/90">
              CarePath is a student-led project in Houston and Katy. Working with community organizations, we check in with
              families after a referral until the appointment really happens.
            </p>
            <p className="mt-6 max-w-xl text-lg text-ink/90">
              If you have a referral in your hand, start with <Link className={linkClass} to="/guides/referral">the referral guide</Link>.
              If you work at a community organization, read <Link className={linkClass} to="/organizations">how a partnership works</Link>.
            </p>
            <p className="mt-8 max-w-xl border-l-4 border-rubric pl-4 text-base text-ink">
              <strong>Pilot edition.</strong> We are working with community organizations first. This is not open to the public
              yet.
            </p>
          </div>

          <nav aria-labelledby="contents-title" className="lg:pt-2">
            <h2 id="contents-title" className="border-b border-ink pb-3 text-2xl text-ink">
              Contents
            </h2>
            <ol>
              {parts.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="group flex items-baseline gap-3 border-b border-rule py-3 hover:bg-signage/50"
                  >
                    <span className="w-6 shrink-0 font-serif text-xl text-rubric">{p.no}</span>
                    <span className="text-lg font-bold text-ink group-hover:underline">{p.title}</span>
                  </a>
                  {p.id === 'guides' && (
                    <ol className="border-b border-rule py-2 pl-9">
                      {journeys.map((j, i) => (
                        <li key={j.slug}>
                          <Link to={`/guides/${j.slug}`} className="flex items-baseline gap-3 py-1.5 text-ink hover:underline">
                            <span className="w-8 shrink-0 font-serif" style={{ color: (routes[j.slug] ?? defaultRoute).color }}>
                              3.{i + 1}
                            </span>
                            <span>{j.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </section>

      <Chapter
        no="1"
        id="schedule"
        title="The follow-up schedule"
        intro="Every family follows the same schedule, agreed with the partner organization and an adult advisor. We count a family as helped only when the visit actually happens."
      >
        <h3 className="mb-8 text-xl text-ink">How one referral travels, and where we step in</h3>
        <RouteMap />
        <div className="mt-14">
          <FollowUpTimetable />
        </div>
      </Chapter>

      <div className="bg-signage">
        <Chapter
          no="2"
          id="before-you-call"
          title="Know what to ask before you call"
          intro="Pick a topic to see simple questions for a clinic, hospital, or insurance office. Copy them into a text message, or print them for an appointment."
        >
          <p className="-mt-4 mb-8 text-muted-foreground">
            You don’t need to tell us anything about yourself. Nothing you choose is saved.
          </p>
          <QuickGuide />
        </Chapter>
      </div>

      <Chapter
        no="3"
        id="guides"
        title="Step-by-step guides"
        intro="Each guide covers what usually happens, who does each step, what to say on the phone, and what to do if things stall."
      >
        <ul className="grid gap-x-12 border-b border-ink md:grid-cols-2">
          {journeys.map((j) => (
            <li key={j.slug}>
              <JourneyCard journey={j} />
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter
        no="4"
        id="status"
        title="What exists today"
        intro="We are early. This is what you can use now, what we are building, and what comes later."
      >
        <StatusBoard />
        <div className="mt-10">
          <WhatWeDontDo />
        </div>
      </Chapter>

      <Chapter no="5" id="organizations" title="A note for community organizations">
        <div className="grid max-w-4xl gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-lg text-ink/90">
            <p className="font-serif text-2xl leading-snug text-ink">
              When your clients get a referral, we help make sure it becomes an appointment.
            </p>
            <p>
              We are looking for one partner organization for a small, supervised pilot with 3 to 5 families. We add follow-up
              capacity. Your staff stays in charge.
            </p>
          </div>
          <ul className="space-y-3 border-t border-ink pt-4 text-lg md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <li>
              <Link className={linkClass} to="/organizations">
                See how a partnership works
              </Link>
            </li>
            <li>
              <Link className={linkClass} to="/contact">
                Contact us
              </Link>
            </li>
          </ul>
        </div>
      </Chapter>
    </>
  )
}
