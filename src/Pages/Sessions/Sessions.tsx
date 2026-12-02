import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'

const steps = [
  {
    number: '01',
    title: 'Understand',
    text: 'We begin by understanding your organization, objectives, challenges, and the environment in which you operate.',
  },
  {
    number: '02',
    title: 'Strategize',
    text: 'We translate our understanding into clear priorities and practical strategies aligned with your organizational goals.',
  },
  {
    number: '03',
    title: 'Implement',
    text: 'We work with your team to turn strategy into action through effective systems, processes, leadership, and execution.',
  },
  {
    number: '04',
    title: 'Grow',
    text: 'We help establish the structures, capabilities, and discipline needed to achieve sustainable performance and long-term growth.',
  },
]

function Sessions() {
  return (
    <>
      <PageIntro
        description="We believe effective consulting should lead to action. Our approach combines strategic thinking with practical execution, ensuring that recommendations are relevant, achievable, and aligned with the realities of your organization."
        eyebrow="OUR APPROACH"
        title="A structured approach to meaningful results."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article className="border-t-2 border-[#d8780b] pt-6" key={step.number}>
              <span className="text-sm font-bold tracking-[0.2em] text-[#c77618]">
                {step.number}
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#101629]">{step.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </Reveal>
      <Reveal className="bg-[#f7f8fa] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">OUR PHILOSOPHY</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight text-[#101629] sm:text-4xl">
              Good strategy is only valuable when it can be translated into meaningful action.
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">
              We do not believe in one-size-fits-all solutions. Every organization has its own
              ambitions, people, culture, challenges, and opportunities.
            </p>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101629] px-6 py-3.5 font-bold text-white"
            to="/contact"
          >
            Start a conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Sessions
