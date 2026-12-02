import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '../PagePrimitives'

const focusAreas = ['Business Strategy', 'Team Development', 'Sustainable Growth']

const serviceCards = [
  ['01', 'Strategic Planning', 'Set clear priorities and build practical strategies for growth.'],
  [
    '02',
    'Team & Leadership Development',
    'Strengthen leaders and teams through better communication and accountability.',
  ],
  [
    '03',
    'Systems & Operations',
    'Improve efficiency with effective systems and everyday processes.',
  ],
]

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_80%_50%,#fff5df_0%,#ffffff_46%)]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-amber-200 bg-amber-50/80 px-5 py-3 text-xs font-bold tracking-[0.2em] text-[#a95610] sm:text-sm">
              <Sparkles className="text-[#d88418]" size={19} />
              BUSINESS CONSULTING &amp; ADVISORY
            </div>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.04] tracking-[-0.055em] text-[#0b1022] sm:text-6xl lg:text-7xl xl:text-[84px]">
              Building
              <span className="block text-[#d8780b]">better businesses</span>
              for the future.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
              We help businesses and organisations plan better, build strong teams, improve their
              work and achieve lasting growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                className="inline-flex items-center gap-3 rounded-full bg-[#080d1e] px-7 py-4 font-bold text-white transition hover:bg-[#c77618]"
                to="/contact"
              >
                Talk to Us <ArrowUpRight className="text-amber-400" size={20} />
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-amber-300 hover:text-[#b6630b]"
                to="/services"
              >
                Our Services
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
              {focusAreas.map((item) => (
                <span className="inline-flex items-center gap-2" key={item}>
                  <CheckCircle2 size={17} className="text-[#d8780b]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            className="relative mx-auto w-full max-w-[610px] lg:mt-6"
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute -right-7 -top-8 size-36 rounded-full bg-amber-100/80 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 p-3 shadow-[0_32px_90px_-40px_rgba(16,22,41,0.35)]">
              <img
                alt="Placeholder image of a team planning together"
                className="h-[400px] w-full rounded-[1.5rem] object-cover sm:h-[500px]"
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-b-[1.5rem] bg-gradient-to-t from-[#101629]/90 via-[#101629]/45 to-transparent px-7 pb-7 pt-24 text-white">
                <p className="text-xs font-bold tracking-[0.2em] text-amber-300">DORISA CONSULT</p>
                <p className="mt-2 max-w-md text-2xl font-bold leading-tight">
                  Helping businesses make better decisions and grow.
                </p>
              </div>
            </div>
            <div className="absolute -left-4 top-12 rounded-2xl border border-white bg-white/95 p-5 shadow-xl sm:-left-12">
              <p className="text-xs text-slate-500">Our Philosophy</p>
              <p className="mt-1 font-bold text-[#101629]">Clarity → Strategy → Growth</p>
            </div>
            <div className="absolute -bottom-8 right-3 flex items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:-right-8 sm:p-5">
              <span className="grid size-11 place-items-center rounded-full bg-amber-50 text-[#c77618]">
                <CheckCircle2 size={22} />
              </span>
              <span>
                <span className="block text-xs text-slate-500">Our Focus</span>
                <span className="block font-bold text-[#101629]">Lasting Growth</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Reveal className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.24em] text-[#c77618]">WHAT WE DO</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-[#101629] sm:text-5xl">
                Solutions designed to move your business forward.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                We work with businesses and organizations to turn challenges into opportunities
                through practical strategy, stronger teams, effective systems, and sustainable
                growth.
              </p>
            </div>
            <Link
              className="inline-flex shrink-0 items-center gap-2 font-bold text-[#b6630b]"
              to="/services"
            >
              View all services <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {serviceCards.map(([number, title, description], index) => (
              <motion.article
                className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-xl hover:shadow-slate-200/60"
                initial={{ opacity: 0, y: 20 }}
                key={number}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span className="text-sm font-extrabold tracking-[0.18em] text-[#cb7618]">
                  {number}
                </span>
                <h3 className="mt-7 text-xl font-extrabold leading-snug text-[#101629]">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="bg-[#111a31] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.24em] text-amber-300">
              LET&apos;S BUILD SOMETHING BETTER
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold sm:text-4xl">
              Have a challenge your organization needs to solve?
            </h2>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#101629] transition hover:bg-amber-300"
            to="/contact"
          >
            Let&apos;s Talk <ArrowUpRight size={19} />
          </Link>
        </div>
      </Reveal>

      <Reveal className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-extrabold tracking-[0.24em] text-[#c77618]">WHO WE ARE</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight text-[#101629] sm:text-5xl">
              Building people.
              <span className="block text-[#c77618]">Transforming institutions.</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              DORiSA Consult is a management consultancy rooted in Ghana and Africa, helping
              individuals and institutions harness their full potential, improve performance and
              achieve sustainable results through people-centered, globally relevant solutions.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#b6630b]"
              to="/about"
            >
              Learn about DORiSA <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative">
            <img
              alt="Placeholder image of a collaborative business discussion"
              className="h-[360px] w-full rounded-[2rem] object-cover sm:h-[430px]"
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85"
            />
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-[#d8780b] p-5 text-white shadow-xl sm:right-8">
              <p className="text-2xl font-black">Africa-rooted.</p>
              <p className="mt-1 text-sm font-semibold">Globally respected.</p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="bg-[#f7f8fa] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-[0.24em] text-[#c77618]">UPCOMING EVENTS</p>
            <h2 className="mt-3 text-3xl font-black text-[#101629]">
              Learn, connect and grow with DORiSA.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Business Strategy', 'Team Development', 'Sustainable Growth'].map((topic) => (
              <span
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                key={topic}
              >
                {topic}
              </span>
            ))}
          </div>
          <Link className="inline-flex items-center gap-2 font-bold text-[#b6630b]" to="/events">
            View events <ArrowRight size={18} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Home
