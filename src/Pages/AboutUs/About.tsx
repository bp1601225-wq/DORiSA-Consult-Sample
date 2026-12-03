
import { PageIntro, Reveal } from '../PagePrimitives'
import FounderAndDirector from './FounderAndDirector'

const values = [
  ['D', 'Diligence', 'Professionalism and excellence to global standards.'],
  ['O', 'Objectivity & Integrity', 'Ethical practice with international credibility.'],
  ['R', 'Respect for People', 'People-centered, inclusive and cross-culturally sensitive.'],
  ['I', 'Innovation & Impact', 'Globally informed, locally transformative solutions.'],
  ['S', 'Service & Stewardship', 'Committed to mentoring next-generation global leaders.'],
  ['A', 'Accountability', 'Transparent, results-driven and internationally accountable.'],
]

const globalApproach = [
  {
    title: 'Global Standards, Local Solutions',
    description:
      'We align our interventions with international frameworks, including ISO standards, ILO conventions on Occupational Health & Safety, and global HR best practices, while tailoring solutions to Ghanaian and African realities.',
  },
  {
    title: 'International Experience',
    description:
      'Drawing from over 12 years of facilitating the Association of Business Executives (ABE), UK Programme and engaging with international professional bodies, we bring a cross-cultural understanding of business and management.',
  },
  {
    title: 'Global Competitiveness',
    description:
      'We prepare individuals, entrepreneurs and organizations to operate effectively in evolving global markets, digital economies and international regulatory environments.',
  },
  {
    title: 'Cross-Border Collaboration',
    description:
      'We build partnerships and networks that connect African institutions to global knowledge, talent and opportunities for institutional transformation.',
  },
]

function AboutUs() {
  return (
    <>
      <PageIntro
        description="DORiSA Consult is a management consultancy rooted in Ghana and Africa, helping individuals and institutions harness their full potential, improve performance and achieve sustainable results through people-centered, globally relevant solutions."
        eyebrow="WHO WE ARE"
        title="Building people. Transforming institutions."
      />

  
<Reveal className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
  <div className="mx-auto max-w-[1180px]">

    {/* Section introduction */}
    <div className="mb-9 max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-7 bg-[#c77618]" />
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c77618]">
          WHO WE ARE
        </p>
      </div>

      <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#14213e] sm:text-4xl">
        Our purpose, vision <span className="text-amber-700">& mission.</span>
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
        The foundation of our work is a clear purpose, a shared vision
        and a commitment to meaningful, sustainable impact.
      </p>
    </div>

    {/* Three pillars */}
    <div className="grid gap-4 md:grid-cols-3">

      {/* Purpose */}
      <article className="group relative flex min-h-[300px] flex-col overflow-hidden  border-l-4 border-blue-700 rounded-lg bg-white p-6 transition-all duration-300 hover:-translate-y-1  hover:shadow-[0_14px_35px_rgba(20,33,62,0.07)]">
        {/* <div className="absolute right-0 top-0 h-[2px] w-0 bg-[#c77618] transition-all duration-300 group-hover:w-full" /> */}

        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
            01 / OUR PURPOSE
          </span>
          <span className="text-3xl font-light text-slate-200">P</span>
        </div>

        <div className="mt-9">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#14213e]">
            Helping people and institutions reach their full potential.
          </h3>

          <p className="mt-4 text-[13px] leading-[1.9] text-slate-500">
            To help individuals and institutions in Ghana, across Africa,
            and globally harness their full potential, improve performance,
            and achieve sustainable results through people-centered,
            globally relevant solutions.
          </p>
        </div>

        <div className="mt-auto pt-7">
          <span className="block h-px w-9 bg-[#c77618] transition-all duration-300 group-hover:w-16" />
        </div>
      </article>

      {/* Vision */}
      <article className="group relative flex min-h-[300px] flex-col overflow-hidden border border-[#14213e] bg-[#14213e] p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(20,33,62,0.15)]">
        <div className="absolute -right-12 -top-12 size-40 rounded-full border border-white/[0.07]" />
        <div className="absolute -right-7 -top-7 size-28 rounded-full border border-amber-400/[0.10]" />

        <div className="relative flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
            02 / OUR VISION
          </span>
          <span className="text-3xl font-light text-white/20">V</span>
        </div>

        <div className="relative mt-9">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-white">
            Africa-rooted. Globally respected.
          </h3>

          <p className="mt-4 text-[13px] leading-[1.9] text-slate-300">
            To be a globally respected management consultancy, rooted in
            Ghana and Africa, that builds purpose-driven, high-performing
            institutions capable of competing and collaborating on the
            international stage.
          </p>
        </div>

        <div className="relative mt-auto pt-7">
          <span className="block h-px w-9 bg-amber-400 transition-all duration-300 group-hover:w-16" />
        </div>
      </article>

      {/* Mission */}
      <article className="group relative flex min-h-[300px] flex-col overflow-hidden border-r-4
      rounded-lg
      border-amber-700 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c77618]/50 hover:shadow-[0_14px_35px_rgba(20,33,62,0.07)]">
        
        {/* <div className="absolute right-0 top-0 h-[2px] w-0 bg-[#c77618] transition-all duration-300 group-hover:w-full" /> */}

        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
            03 / OUR MISSION
          </span>
          <span className="text-3xl font-light text-slate-200">M</span>
        </div>

        <div className="mt-9">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#14213e]">
            World-class expertise with local understanding.
          </h3>

          <p className="mt-4 text-[13px] leading-[1.9] text-slate-500">
            To provide world-class consultancy, training, coaching, and
            counselling services in Human Resource Management,
            Organizational Development, Leadership, and Administration —
            integrating international best practices, global standards,
            and local context.
          </p>
        </div>

        <div className="mt-auto pt-7">
          <span className="block h-px w-9 bg-[#c77618] transition-all duration-300 group-hover:w-16" />
        </div>
      </article>

    </div>

    {/* Closing statement */}
    <div className="mt-7 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
      <p className="text-xs font-medium text-[#14213e]">
        Purpose in action. Vision in focus. Impact in everything.
      </p>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        The DORiSA Philosophy
      </p>
    </div>

  </div>
</Reveal>


  <Reveal className="bg-[#111a31] px-5 py-10 text-white sm:px-8 lg:px-12 lg:py-14">
  <div className="mx-auto max-w-[1320px]">
    <p className="text-[10px] font-bold tracking-[0.2em] text-amber-300 animate-bounce">
      OUR INTERNATIONAL PERSPECTIVE
    </p>

    <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl animate-pulse">
      Global thinking. African context.
    </h2>

    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
      We bring global insight to the realities and ambitions of Ghanaian and
      African organisations.
    </p>

    <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
      {globalApproach.map((item, index) => (
        <article
          className="border-t border-white/15 pt-4"
          key={item.title}
        >
          <p className="text-[11px] font-bold tracking-wider text-amber-300">
            {String(index + 1).padStart(2, '0')}
          </p>

          <h3 className="mt-2 text-base font-bold text-white">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  </div>
</Reveal>

  
<Reveal className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
  <div className="mx-auto max-w-[1180px]">

    {/* Section heading */}
    <div className="mb-9 flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 md:flex-row md:items-end">
      <div className="max-w-xl">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-7 bg-[#c77618]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">
            OUR CORE VALUES
          </p>
        </div>

        <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#14213e] sm:text-4xl animate-pulse">
          The principles that <span className="text-amber-600">define us.</span>
        </h2>
      </div>

      <p className="max-w-sm text-sm leading-6 text-slate-500">
        Our values shape every relationship, every decision and every
        commitment we make towards lasting organisational impact.
      </p>
    </div>

    {/* Values grid */}
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {values.map(([letter, title, description], index) => (
        <article
          key={letter}
          className="group relative flex min-h-[190px] flex-col overflow-hidden border-l-3 rounded-lg border-blue-800 bg-white p-5 transition-all duration-300 hover:-translate-y-1"
        >
          {/* Decorative accent */}
          {/* <div className="absolute right-0 top-0 h-[2px] w-0 bg-[#c77618] transition-all duration-300 group-hover:w-full " /> */}

          <div className="flex items-start justify-between">
            <span className="text-[10px] font-semibold tabular-nums tracking-widest text-slate-400">
              0{index + 1}
            </span>

            <span className="flex size-9 items-center justify-center border border-blue-600 rounded-full text-sm font-bold text-blue-600 transition-colors duration-300 group-hover:bg-[#14213e] group-hover:text-amber-300">
              {letter}
            </span>
          </div>

          <div className="mt-6">
            <h3 className="text-[15px] font-bold tracking-tight text-[#14213e] transition-colors duration-300 group-hover:text-[#c77618]">
              {title}
            </h3>

            <p className="mt-2 text-[12px] leading-[1.8] text-slate-500">
              {description}
            </p>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-5">
            <span className="h-px w-5 bg-[#c77618]/60 transition-all duration-300 group-hover:w-10" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">
              DORiSA Consult
            </span>
          </div>
        </article>
      ))}
    </div>

    {/* Closing statement */}
    <div className="mt-7 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
      <p className="text-xs font-medium text-[#14213e]">
        Guided by purpose. Driven by values.
      </p>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        The DORiSA Commitment
      </p>
    </div>

  </div>
</Reveal>


{/* Founder and director */}

<FounderAndDirector />
    </>
  )
}

export default AboutUs