
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  CalendarDays,
  Building2,
  Video,
  LoaderCircle,
} from 'lucide-react'
import { Link } from 'react-router'
import { PageIntro, Reveal } from '../PagePrimitives'
import { useSessionStore } from '../../Zustand/SessionZuts'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

function getYoutubeEmbedUrl(value: string) {
  try {
    const url = new URL(value)
    const videoId =
      url.hostname === 'youtu.be'
        ? url.pathname.slice(1)
        : url.searchParams.get('v') ||
          url.pathname.match(/\/embed\/([^/]+)/)?.[1]

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
      : ''
  } catch {
    return ''
  }
}

function formatSessionDate(value: string) {
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-GB')
}

function Sessions() {

  const sessions = useSessionStore((state) => state.Sessions)
 
 
  const fetchSessions = useSessionStore((state) => state.FetchSessions)
 
  const [loading, setLoading] = useState(true)
 
  const session = sessions[0]
  
  const sessionDetails = session?.details?.[0]
 
  const videoUrl = session?.YoutubeLink
    ? getYoutubeEmbedUrl(session.YoutubeLink)
    : ''
  const sessionInfo = sessionDetails
    ? [
        { label: 'PROGRAMME', value: sessionDetails.ProgrameName, icon: Video },
        { label: 'EDITION', value: sessionDetails.Edition, icon: CalendarDays },
        {
          label: 'PRESENTED BY',
          value: sessionDetails.PoweredBy,
          icon: Building2,
        },
        {
          label: 'DATE',
          value: formatSessionDate(sessionDetails.Date),
          icon: CalendarDays,
        },
      ]
    : []

  useEffect(() => {
    let active = true

    async function loadSessions() {
      try {
        await fetchSessions()
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadSessions()

    return () => {
      active = false
    }
  }, [fetchSessions])


return (
  <>
    <PageIntro
      eyebrow="DORiSA CONSULT / MEDIA CENTRE"
      title="Ideas That Inspire. Meaningful Growth. Conversations That Matter."
      description="Welcome to the DORiSA Consult Media Centre — a platform for insightful conversations, business perspectives and practical knowledge. Explore our business forums, hear from industry experts and discover discussions shaping entrepreneurship and sustainable business growth."
    />

    {/* Media Centre Introduction */}
    <Reveal className="bg-[#F0F5FA] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="border-l-[3px] border-amber-600 pl-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600">
            OUR MEDIA CENTRE
          </p>

          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#14213e] sm:text-2xl">
            Knowledge. Perspective. Growth.
          </h2>
        </div>

        <p className="max-w-md text-xs leading-6 text-slate-600">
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
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600">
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

            {session && (
              <span className="w-fit border border-amber-600/25 bg-amber-600/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-amber-600">
                {sessionDetails?.Edition || 'FEATURED SESSION'}
              </span>
            )}
          </div>
        </Reveal>

        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-slate-500">
            <LoaderCircle
              size={30}
              className="animate-spin text-amber-600"
              aria-hidden="true"
            />
            <p className="text-sm">Loading the latest session...</p>
          </div>
        ) : !session ? (
          <div className="flex min-h-56 items-center justify-center border border-slate-200 bg-[#F0F5FA] px-6 text-center">
            <p className="text-sm text-slate-500">
              No sessions are available at the moment.
            </p>
          </div>
        ) : (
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
                <div className="overflow-hidden border border-slate-200 bg-[#F0F5FA] shadow-sm">
                  {videoUrl ? (
                    <div className="aspect-video w-full">
                      <iframe
                        className="h-full w-full"
                        src={videoUrl}
                        title={session.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center text-sm text-slate-500">
                      Video unavailable
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-amber-600">
                      FEATURED VIDEO
                    </p>

                    <h3 className="mt-1 text-sm font-semibold text-[#14213e]">
                      {session.title}
                    </h3>
                  </div>

                  {session.YoutubeLink && (
                    <a
                      href={session.YoutubeLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#14213e] transition-colors hover:text-amber-600"
                    >
                      Watch full video
                      <ArrowUpRight size={13} />
                    </a>
                  )}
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
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600">
                  ABOUT THE SESSION
                </p>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-[#14213e]">
                  {session.title}
                </h3>

                <p className="mt-4 text-xs leading-6 text-slate-500">
                  {session.description}
                </p>

                <div className="mt-7 border-y border-slate-200">
                  {sessionInfo.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 border-b border-slate-100 py-4 last:border-0"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#E8F0F8] text-amber-600">
                          <Icon size={15} />
                        </span>

                        <div>
                          <p className="text-[9px] font-semibold tracking-[0.14em] text-slate-400">
                            {item.label}
                          </p>

                          <p className="mt-1 text-xs font-semibold text-[#14213e]">
                            {item.value || '—'}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {session.YoutubeLink && (
                  <a
                    href={session.YoutubeLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-sm bg-[#14213e] px-5 py-3 text-[10px] font-bold text-white transition-colors hover:bg-amber-600"
                  >
                    <Play size={13} fill="currentColor" />
                    WATCH FULL VIDEO
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </motion.aside>
            </Reveal>
          </div>
        )}
      </div>
    </main>

    {/* YouTube Invitation */}
    <Reveal className="bg-[#F0F5FA] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-7 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600">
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
          className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#14213e] px-6 py-4 text-xs font-semibold text-white transition-colors hover:bg-amber-600"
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
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600">
            CONTINUE THE CONVERSATION
          </p>

          <h2 className="mt-2 text-xl font-semibold text-[#14213e]">
            Ideas are powerful. Action makes the difference.
          </h2>
        </div>

        <Link
          to="/contact"
          className="inline-flex w-fit items-center gap-2 border-b border-amber-600 pb-2 text-xs font-semibold text-[#14213e] transition-colors hover:text-amber-600"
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
