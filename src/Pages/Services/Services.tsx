
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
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
        eyebrow="WHAT WE DO"
        title="Expertise with a global perspective."
        description="We combine international perspectives, professional expertise and local insight to help people and institutions perform, transform and achieve sustainable growth."
      />

      {/* Areas of Expertise */}
      <Reveal className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1180px]">

          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 md:flex-row md:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-600">
                <span className="h-px w-7 bg-amber-600" />
                Our professional capabilities
              </p>

              <h2 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.045em] text-slate-900 sm:text-3xl lg:text-4xl">
                Expertise that moves organisations forward.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-slate-500">
              A multidisciplinary approach to leadership, organisational
              development and professional excellence.
            </p>
          </div>

          <div className="grid gap-x-12 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service}
                className="group relative flex gap-5 border-b border-slate-200 py-7 transition-all duration-300 hover:border-amber-600/60"
              >
                <div className="flex shrink-0 flex-col items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums text-amber-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="h-8 w-px bg-slate-200 transition-colors duration-300 group-hover:bg-amber-600" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="max-w-md text-[15px] font-semibold leading-6 text-slate-800 transition-colors duration-300 group-hover:text-amber-600 sm:text-base">
                      {service}
                    </h3>

                    <MoveUpRight
                      size={17}
                      strokeWidth={1.7}
                      className="mt-1 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-600"
                    />
                  </div>

                  <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
                    Professional insight and practical solutions informed
                    by international standards and local understanding.
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              DORiSA CONSULT · PROFESSIONAL SERVICES
            </span>

            <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              08 Areas of Expertise
            </span>
          </div>
        </div>
      </Reveal>

      {/* Contact CTA */}
      <Reveal className="relative overflow-hidden border-y border-slate-200 bg-[#fffaf3] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-amber-600/10" />
        <div className="pointer-events-none absolute -right-6 -top-14 h-52 w-52 rounded-full border border-amber-600/10" />

        <div className="relative mx-auto flex max-w-[1180px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-600">
              <span className="h-px w-7 bg-amber-600" />
              Start a conversation
            </p>

            <h2 className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-slate-900 sm:text-3xl lg:text-4xl">
              Let's shape what's next for your organisation.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
              Every organisation has the potential to grow. Let's explore
              how the right expertise, guidance and strategy can help
              you achieve your ambitions.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-6 border border-amber-600 bg-amber-600 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-amber-700 hover:bg-amber-700"
          >
            Talk to Us

            <ArrowUpRight
              size={18}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Services
