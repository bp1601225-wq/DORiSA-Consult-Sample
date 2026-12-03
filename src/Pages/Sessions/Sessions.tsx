
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  CalendarDays,
  Building2,
  Video,
} from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'

const videoUrl = 'https://www.youtube-nocookie.com/embed/LmCbPHZah3U?rel=0'

const sessionInfo = [
  { label: 'PROGRAMME', value: 'Business Advocacy Forum', icon: Video },
  { label: 'EDITION', value: '4th Edition', icon: CalendarDays },
  { label: 'PRESENTED BY', value: 'DORiSA Consult', icon: Building2 },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

function Sessions() {
  return (
    <>
      <PageIntro
        eyebrow="DORiSA CONSULT / MEDIA CENTRE"
        title="Ideas That Inspire. Meaningful Growth. Conversations That Matter."
        description="Welcome to the DORiSA Consult Media Centre — a platform for insightful conversations, business perspectives and practical knowledge. Explore our business forums, hear from industry experts and discover discussions shaping entrepreneurship and sustainable business growth."
      />

      {/* Media Centre Introduction */}
    
<Reveal className="bg-[#F5EBDD] px-5 py-10 sm:px-8 lg:px-12">
  <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
    <div className="border-l-[3px] border-[#B7791F] pl-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A36A18]">
        OUR MEDIA CENTRE
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#14213E] sm:text-2xl">
        Knowledge. Perspective. Growth.
      </h2>
    </div>

    <p className="max-w-md text-xs leading-6 text-[#596273]">
      Strategic consulting for sustainable growth. Sharing ideas,
      experiences and perspectives that help organisations move forward.
    </p>
  </div>
</Reveal>


      {/* Featured Session */}
      <main className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
                  LATEST SESSION
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#14213e] sm:text-3xl">
                  Watch Our Latest Forum
                </h2>
                <p className="mt-2 max-w-lg text-xs leading-6 text-slate-500">
                  Conversations that bring business ideas, professional
                  experience and practical perspectives into focus.
                </p>
              </div>

              <span className="w-fit border border-[#c77618]/30 bg-[#c77618]/[0.05] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#a85f13]">
                04 / FOURTH EDITION
              </span>
            </div>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Video */}
            <Reveal>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="min-w-0"
              >
                <div className="overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
                  <div className="aspect-video w-full">
                    <iframe
                      className="h-full w-full"
                      src={videoUrl}
                      title="4th Edition – Business Advocacy Forum"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#c77618]">
                      FEATURED VIDEO
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[#14213e]">
                      4th Edition – Business Advocacy Forum
                    </h3>
                  </div>

                  <a
                    href="https://www.youtube.com/watch?v=LmCbPHZah3U"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#14213e] transition-colors hover:text-[#c77618]"
                  >
                    Watch full video
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>
            </Reveal>

            {/* Session Details */}
            <Reveal>
              <motion.aside
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="flex h-full flex-col border-t border-slate-200 pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c77618]">
                  ABOUT THE SESSION
                </p>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-[#14213e]">
                  Funding Your Growth: Loans, Grants & Investor Readiness in Ghana.
                </h3>

                <p className="mt-4 text-xs leading-6 text-slate-500">
                  Our Business Advocacy Forum & Counselling Series brings
                  together business owners, professionals and industry
                  experts to share ideas, discuss challenges and explore
                  practical ways to help businesses grow.
                </p>

                <div className="mt-7 border-y border-slate-200">
                  {sessionInfo.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 border-b border-slate-100 py-4 last:border-0"
                      >
                        <span className="grid size-9 shrink-0 place-items-center bg-[#c77618]/[0.08] text-[#c77618]">
                          <Icon size={15} />
                        </span>

                        <div>
                          <p className="text-[9px] font-semibold tracking-[0.14em] text-slate-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#14213e]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <a
                  href="https://www.youtube.com/watch?v=LmCbPHZah3U"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 bg-[#14213e] px-5 py-3 text-[10px] font-bold text-white transition-colors hover:bg-[#c77618] hover:text-[#14213e]"
                >
                  <Play size={13} fill="currentColor" />
                  WATCH FULL VIDEO
                  <ArrowUpRight size={13} />
                </a>
              </motion.aside>
            </Reveal>
          </div>
        </div>
      </main>

      {/* YouTube Invitation */}
      <Reveal className="bg-[#faf9f6] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
              MORE FROM DORiSA CONSULT
            </p>

            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#14213e] sm:text-3xl">
              Want to watch our previous sessions?
            </h2>

            <p className="mt-3 max-w-xl text-xs leading-6 text-slate-600">
              We've shared more conversations and insights from our previous
              forums. Visit our YouTube channel to watch them and keep up
              with our latest videos.
            </p>
          </div>

          <motion.a
            href="https://www.youtube.com/@DORiSAConsult-v2q"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#14213e] px-6 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#c77618] hover:text-[#14213e]"
          >
            Visit Our YouTube Channel
            <ArrowUpRight size={15} />
          </motion.a>
        </div>
      </Reveal>

      {/* Closing CTA */}
      <Reveal className="bg-white px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c77618]">
              CONTINUE THE CONVERSATION
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#14213e]">
              Ideas are powerful. Action makes the difference.
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 border-b border-[#c77618] pb-2 text-xs font-semibold text-[#14213e] transition-colors hover:text-[#c77618]"
          >
            Connect with DORiSA
            <ArrowRight size={15} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Sessions
