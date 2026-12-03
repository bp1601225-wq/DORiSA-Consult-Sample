import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  CalendarDays
} from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '../PagePrimitives'
import logo from  "../../Pages/Pictures/logo.jpg"

const focusAreas = [
  'Business Strategy',
  'Leadership Development',
  'Sustainable Growth',
]

const serviceCards = [
  {
    number: '01',
    title: 'Strategic Planning',
    description:
      'Set clear priorities and develop practical strategies that move your organisation forward.',
  },
  {
    number: '02',
    title: 'Team & Leadership',
    description:
      'Build stronger leaders and teams through effective communication and accountability.',
  },
  {
    number: '03',
    title: 'Systems & Operations',
    description:
      'Improve organisational performance through effective systems and processes.',
  },
]

function Home() {
  return (
    <>
      {/* Hero */}

<section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_45%,#f5ebdd_0%,#ffffff_55%)]">
  <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:py-16">

    {/* Hero Content */}
    <div className="relative z-10">
      <Reveal delay={0.1}>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B7791F]/25 bg-[#FAF6EF] px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#A36A18]">
          <Sparkles size={14} />
          BUSINESS CONSULTING & ADVISORY
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-[#14213E] sm:text-5xl lg:text-[58px]">
          Building better businesses
          <span className="block text-amber-600">
            for the future.
          </span>
        </h1>
      </Reveal>

      <Reveal delay={0.3}>
        <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600">
          We help businesses and organisations plan better, develop
          stronger teams, improve performance and achieve lasting growth.
        </p>
      </Reveal>

      <Reveal delay={0.4}>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#14213E] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#B7791F]"
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#14213E] transition-all duration-200 hover:border-[#B7791F] hover:text-[#A36A18]"
          >
            Explore Services <ArrowRight size={15} />
          </Link>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-md border border-amber-600 bg-[#FAF6EF] px-5 py-3 text-sm font-semibold text-[#A36A18] transition-all duration-200 hover:border-[#B7791F] hover:bg-[#F5EBDD]"
          >
            <CalendarDays size={16} />
            Upcoming Events
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {focusAreas.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600"
            >
              <CheckCircle2 size={15} className="text-[#B7791F]" />
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </div>

    {/* Hero Image */}
    <Reveal delay={0.3}>
      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="overflow-hidden rounded-xl border border-[#B7791F]/20 bg-white p-2 shadow-[0_24px_65px_-30px_rgba(20,33,62,0.28)]">
          <img
            src={logo}
            alt="DORiSA Consult professional consulting"
            className="h-[320px] w-full rounded-lg object-cover sm:h-[410px]"
          />

          <div className="absolute inset-x-2 bottom-2 rounded-b-lg bg-gradient-to-t from-[#14213E]/95 via-[#14213E]/50 to-transparent px-5 pb-5 pt-20 text-white">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#D6A653]">
              DORiSA CONSULT
            </p>
            <p className="mt-2 max-w-sm text-lg font-semibold leading-snug sm:text-xl">
              Better decisions. Stronger organisations.
            </p>
          </div>
        </div>

        <div className="absolute -left-3 top-8 hidden rounded-lg border border-[#B7791F]/20 bg-white px-4 py-3 shadow-lg sm:block">
          <p className="text-[10px] font-medium text-slate-500">
            OUR APPROACH
          </p>
          <p className="mt-1 text-xs font-bold tracking-wide text-[#14213E]">
            Clarity. Strategy. Growth.
          </p>
          <div className="mt-2 h-0.5 w-10 bg-[#B7791F]" />
        </div>
      </div>
    </Reveal>

  </div>
</section>


      {/* Services */}
      <Reveal className="px-5 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#c77618]">
                WHAT WE DO
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101629] sm:text-4xl">
                Practical solutions. Meaningful results.
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                We help organisations address challenges, improve performance
                and build for sustainable success.
              </p>
            </div>

            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#b6630b] transition hover:gap-3"
              to="/services"
            >
              All services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {serviceCards.map((service, index) => (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
              >
                <span className="text-xs font-bold tracking-widest text-[#c77618]">
                  {service.number}
                </span>

                <h3 className="mt-4 text-base font-bold text-[#14213e]">
                  {service.title}
                </h3>

                <p className="mt-2 text-[13px] leading-6 text-slate-600">
                  {service.description}
                </p>

                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#b6630b] transition-all group-hover:gap-3"
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal className="bg-[#14213e] px-5 py-10 text-white sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-amber-300">
              LET'S WORK TOGETHER
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to move your organisation forward?
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#c77618] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#14213e]"
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>

      {/* About */}
      <Reveal className="px-5 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-9 lg:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#c77618]">
              WHO WE ARE
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#101629] sm:text-4xl">
              Building people.
              <span className="block text-[#c77618]">
                Transforming institutions.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              DORiSA Consult is a management consultancy rooted in Ghana
              and Africa, helping individuals and institutions harness
              their potential, improve performance and achieve sustainable
              results through people-centred, globally relevant solutions.
            </p>

            <Link
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#b6630b] transition hover:gap-3"
              to="/about"
            >
              About DORiSA <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative">
            <img
              alt="Professionals in a collaborative business discussion"
              className="h-[300px] w-full rounded-xl object-cover sm:h-[380px]"
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85"
            />

            <div className="absolute bottom-4 right-4 rounded-lg bg-[#c77618] px-4 py-3 text-white shadow-lg">
              <p className="text-lg font-bold">Africa-rooted.</p>
              <p className="text-xs font-medium">Globally connected.</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Events */}
      <Reveal className="bg-[#f7f8fa] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#c77618]">
              EVENTS & ENGAGEMENTS
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101629] sm:text-3xl">
              Knowledge. Conversations. Opportunities.
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Connect, exchange ideas and grow with our community.
            </p>
          </div>

          <Link
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#14213e] transition hover:border-[#c77618] hover:text-[#c77618]"
            to="/events"
          >
            Explore Events <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Home