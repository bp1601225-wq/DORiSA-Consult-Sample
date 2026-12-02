import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'

const services = [
  'Strategic Human Resource Management & Global Employee Relations',
  'Organisational Development & International Institutional Benchmarking',
  'Strategic Leadership Development & Global Corporate Governance',
  'Operations, Performance & International Productivity Management',
  'Entrepreneurship, International Business & Market Expansion Advisory',
  'Counselling Psychology, Executive Coaching & Cross-Cultural Mentoring',
  'Occupational Health, Safety & Compliance with International Standards',
  'International Training, Research & Capacity Building',
]

function Services() {
  return (
    <>
      <PageIntro
        description="We combine global perspectives, professional expertise and local insight to help people and institutions perform, transform and grow sustainably."
        eyebrow="WHAT WE DO"
        title="With a global edge."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
                key={service}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#14213e] text-sm font-black text-amber-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="text-lg font-extrabold leading-7 text-[#101629]">{service}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Practical, people-centered support shaped by international best practices and
                    local understanding.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal className="bg-[#111a31] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300">LET&apos;S BUILD FORWARD</p>
            <h2 className="mt-3 text-3xl font-black">Discuss your organization&apos;s next step.</h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#101629]"
            to="/contact"
          >
            Talk to Us <ArrowUpRight size={18} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Services
