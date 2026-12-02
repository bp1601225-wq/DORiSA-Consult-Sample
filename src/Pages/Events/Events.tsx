import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'

const eventTopics = [
  {
    title: 'Business Strategy',
    description: 'Practical conversations about planning, priorities and sustainable business growth.',
  },
  {
    title: 'Team Development',
    description: 'Sessions designed to strengthen collaboration, leadership and team performance.',
  },
  {
    title: 'Sustainable Growth',
    description: 'Ideas and tools to help organizations improve their work and grow with purpose.',
  },
]

function Events() {
  return (
    <>
      <PageIntro
        description="Join DORiSA Consult for learning opportunities that help individuals and organizations plan better, build strong teams and achieve lasting growth."
        eyebrow="EVENTS & FORUMS"
        title="Upcoming events."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 p-5 text-[#8e4b10]">
            <CalendarDays className="shrink-0" />
            <p className="text-sm leading-6">
              Event dates and registration details will be shared here. Contact us to enquire about
              upcoming programmes.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {eventTopics.map((topic, index) => (
              <article className="rounded-3xl border border-slate-200 p-7" key={topic.title}>
                <span className="text-sm font-extrabold tracking-[0.18em] text-[#c77618]">
                  0{index + 1}
                </span>
                <h2 className="mt-5 text-xl font-extrabold text-[#101629]">{topic.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{topic.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-[#111a31] p-7 text-white sm:p-10">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300">LET&apos;S BUILD SOMETHING BETTER</p>
            <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <h2 className="max-w-2xl text-2xl font-extrabold">
                Have a challenge your organization needs to solve?
              </h2>
              <Link
                className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#101629]"
                to="/contact"
              >
                Let&apos;s Talk <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </>
  )
}

export default Events