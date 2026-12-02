
import { PageIntro, Reveal } from '../PagePrimitives'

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

      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-3">
          <article className="rounded-3xl bg-[#f7f8fa] p-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">OUR PURPOSE</p>
            <h2 className="mt-3 text-xl font-extrabold text-[#101629]">
              Helping people and institutions reach their full potential.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              To help individuals and institutions in Ghana, across Africa, and globally harness
              their full potential, improve performance, and achieve sustainable results through
              people-centered, globally relevant solutions.
            </p>
          </article>
          <article className="rounded-3xl bg-[#f7f8fa] p-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">OUR VISION</p>
            <h2 className="mt-3 text-xl font-extrabold text-[#101629]">
              Africa-rooted. Globally respected.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              To be a globally respected management consultancy, rooted in Ghana and Africa, that
              builds purpose-driven, high-performing institutions capable of competing and
              collaborating on the international stage.
            </p>
          </article>
          <article className="rounded-3xl bg-[#f7f8fa] p-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">OUR MISSION</p>
            <h2 className="mt-3 text-xl font-extrabold text-[#101629]">
              World-class expertise with local understanding.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              To provide world-class consultancy, training, coaching, and counselling services in
              Human Resource Management, Organizational Development, Leadership, and Administration
              — integrating international best practices, global standards, and local context.
            </p>
          </article>
        </div>
      </Reveal>

      <Reveal className="bg-[#111a31] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-xs font-extrabold tracking-[0.24em] text-amber-300">
            OUR INTERNATIONAL PERSPECTIVE
          </p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">Global thinking. African context.</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            We operate with a global mindset while remaining deeply conscious of the realities,
            opportunities and ambitions of Ghanaian and African organizations.
          </p>
          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {globalApproach.map((item, index) => (
              <article className="border-t border-white/20 pt-5" key={item.title}>
                <p className="text-sm font-bold tracking-[0.2em] text-amber-300">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-xl font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold tracking-[0.24em] text-[#c77618]">OUR CORE VALUES</p>
            <h2 className="mt-4 text-4xl font-black text-[#101629] sm:text-5xl">
              The values behind DORiSA.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Our values guide how we serve clients, develop people, strengthen institutions and
              create sustainable impact.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([letter, title, description]) => (
              <article className="flex gap-4 rounded-2xl bg-[#f7f8fa] p-6" key={letter}>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#14213e] text-xl font-black text-amber-300">
                  {letter}
                </span>
                <div>
                  <h3 className="font-extrabold text-[#101629]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  )
}

export default AboutUs