
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'

const services = [
  {
    title: 'Strategic Human Resource Management & Global Employee Relations',
    description:
      'Develop effective people-management strategies that attract, develop and retain talent. We advise on workforce planning, employee relations, HR policies and practices that foster productive, inclusive and high-performing workplaces.',
  },
  {
    title: 'Organisational Development & International Institutional Benchmarking',
    description:
      'Build stronger institutions through organisational assessment, strategic restructuring and performance improvement. We help organisations identify operational gaps, strengthen internal systems and benchmark their practices against recognised international standards.',
  },
  {
    title: 'Strategic Leadership Development & Global Corporate Governance',
    description:
      'Prepare leaders to make informed decisions, manage complexity and drive organisational success. Our services cover executive development, leadership effectiveness, ethical management, accountability and corporate governance.',
  },
  {
    title: 'Operations, Performance & International Productivity Management',
    description:
      'Improve organisational efficiency through effective operational planning, performance management and resource optimisation. We help institutions establish measurable objectives, streamline processes and build a culture of continuous improvement.',
  },
  {
    title: 'Entrepreneurship, International Business & Market Expansion Advisory',
    description:
      'Help businesses translate opportunities into sustainable growth. We provide strategic guidance on business development, entrepreneurship, market research, competitive positioning and expansion into new markets.',
  },
  {
    title: 'Counselling Psychology, Executive Coaching & Cross-Cultural Mentoring',
    description:
      'Support individual growth and professional effectiveness through counselling-informed guidance, executive coaching and mentoring. We help professionals navigate workplace challenges, develop interpersonal skills and strengthen their personal and leadership capabilities.',
  },
  {
    title: 'Occupational Health, Safety & Compliance with International Standards',
    description:
      'Help organisations create safer and healthier working environments through occupational risk management, workplace safety systems and compliance support. Our approach promotes responsible practices and alignment with recognised international standards.',
  },
  {
    title: 'International Training, Research & Capacity Building',
    description:
      'Strengthen professional and institutional capabilities through tailored training, research and knowledge development. We design learning initiatives that improve practical skills, encourage innovation and support sustainable organisational development.',
  },
]

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="WHAT WE DO"
        title="Expertise with a global perspective."
        description="We combine international perspectives, professional expertise and local understanding to help individuals and institutions strengthen their capabilities, navigate change and achieve sustainable growth."
      />

      {/* Areas of Expertise */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1180px]">

          {/* Section Heading */}
          <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-200 pb-9 md:flex-row md:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-600">
                <span className="h-px w-8 bg-amber-600" />
                Our professional capabilities
              </p>

              <h2 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.045em] text-[#14213E] sm:text-3xl lg:text-4xl">
                Expertise that moves organisations forward.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              A multidisciplinary approach to leadership, institutional
              development and professional excellence.
            </p>
          </Reveal>

          {/* Services Grid */}
          <div className="grid gap-x-14 md:grid-cols-3">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={(index % 2) * 0.12}
                className="h-full"
              >
                <article className="group relative flex h-full gap-5 border-t rounded-lg  border-blue-500 py-8 transition-all duration-300 hover:border-amber-600/60">

                  {/* Service Number */}
                  <div className="flex shrink-0 flex-col items-center gap-3">
                    <span className="text-xs font-semibold tabular-nums text-amber-600 transition-colors duration-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="h-9 w-px bg-slate-200 transition-colors duration-300 group-hover:bg-amber-600" />
                  </div>

                  {/* Service Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="max-w-md text-[15px] font-semibold leading-7 text-[#14213E] transition-colors duration-300 group-hover:text-amber-600 sm:text-base">
                        {service.title}
                      </h3>

                      <MoveUpRight
                        size={17}
                        strokeWidth={1.6}
                        className="mt-1 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-600"
                      />
                    </div>

                    <p className="mt-3 max-w-md text-[13px] leading-7 text-slate-500">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Services Footer */}
          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              DORiSA CONSULT · PROFESSIONAL SERVICES
            </span>

            <span className="flex items-center gap-2 text-xs font-semibold text-[#14213E]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              08 Areas of Expertise
            </span>
          </Reveal>

        </div>
      </section>

      {/* Contact CTA */}
      <Reveal className="relative isolate overflow-hidden border-y border-slate-200 bg-[#FBF8F2] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border border-amber-600/10" />

        <div className="pointer-events-none absolute -right-8 -top-16 -z-10 h-56 w-56 rounded-full border border-amber-600/10" />

        <div className="relative mx-auto flex max-w-[1180px] flex-col justify-between gap-9 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-600">
              <span className="h-px w-8 bg-amber-600" />
              Start a conversation
            </p>

            <h2 className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-[#14213E] sm:text-3xl lg:text-4xl">
              Let's shape what's next for your organisation.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600">
              Every organisation has the potential to grow. Let's explore
              how the right expertise, guidance and strategy can help
              you turn your ambitions into meaningful results.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-7 border border-amber-600 bg-amber-600 px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-700 hover:bg-amber-700 hover:shadow-md"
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
