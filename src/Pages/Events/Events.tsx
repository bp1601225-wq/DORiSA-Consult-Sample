
import { useEffect, useState } from 'react'
import {
ArrowUpRight,
CalendarDays,
Clock3,
Bell,
LoaderCircle,
ExternalLink,
ArrowRight,
CalendarCheck,
Sparkles,
} from 'lucide-react'
import { Link } from 'react-router'
import type { EventType } from '../../../GlobalTypes'
import { Reveal } from '../PagePrimitives'
import StayConnected from './StayConnected'
import { useEventStore } from '../../Zustand/EventsZuts'
import DisplayEventModalOnClick from './EventsModal'

function Events() {
const events = useEventStore((state) => state.Events)
const fetchEvents = useEventStore((state) => state.FetchEvents)
const [loading, setLoading] = useState(true)

const [ImageOpenModal, setImageOpenModal] = useState<boolean>(false)
const [storedImage, setStoredImage] = useState<string>("")

const upcomingEvent = events[0]
const otherEvents = events.slice(1)

// log stored image
console.log(`stored image is`, storedImage)

useEffect(() => {
let active = true

async function loadEvents() {
try {
await fetchEvents()
} finally {
if (active) setLoading(false)
}
}

void loadEvents()

return () => {
active = false
}
}, [fetchEvents])

function getEventImage(imageURL: string) {
const apiUrl = import.meta.env.VITE_API_URL
return apiUrl && imageURL ? `${apiUrl}/uploads/${imageURL}` : ''
}


function formatEventDate(value: string) {
if (!value) return 'Date to be announced'

const date = new Date(`${value}T00:00:00`)

return Number.isNaN(date.getTime())
? value
: date.toLocaleDateString('en-GB', {
day: 'numeric',
month: 'long',
year: 'numeric',
})
}

function getEventLinks(event: EventType) {
return event.Links?.flatMap((item) => item.LinkUrls || []) ?? []
}

return (
<>
{/* HERO */}
<section className="relative overflow-hidden bg-[#14213e] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
<div className="absolute -right-40 -top-40 size-[550px] rounded-full border border-white/[0.06]" />
<div className="absolute -right-20 -top-20 size-[380px] rounded-full border border-white/[0.06]" />
<div className="absolute -bottom-52 -left-32 size-[450px] rounded-full bg-amber-600/[0.07] blur-3xl" />

<div className="relative mx-auto grid max-w-[1150px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">



<Reveal>
  <div className="max-w-2xl">
    <div className="mb-8 flex items-center gap-3">
      <span className="h-px w-10 bg-amber-600" />
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-500">
        DORiSA CONSULT / EVENTS
      </p>
    </div>

    <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-6xl lg:text-[72px]">
      Ideas that
      <br />
      bring us
      <span className="text-amber-500"> together.</span>
    </h1>

    <p className="mt-7 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
      Meaningful conversations. Valuable connections. Practical
      insights. Discover events and forums designed to inspire
      progress and strengthen organisations.
    </p>

    <div className="mt-10 flex flex-wrap items-center gap-7">
      <a
        href="#upcoming"
        className="inline-flex items-center gap-3 bg-amber-600 px-7 py-4 text-xs font-bold text-white transition hover:bg-amber-700"
      >
        Explore upcoming events
        <ArrowUpRight size={16} />
      </a>

      <Link
        to="/contact"
        className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 transition hover:text-amber-500"
      >
        Talk to our team
        <ArrowRight size={15} />
      </Link>
    </div>
  </div>
</Reveal>

<Reveal>
  <div className="relative mx-auto w-full max-w-[440px]">
    <div className="relative overflow-hidden bg-[#1c2c4b] p-8 sm:p-11">
      <div className="absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />
      <div className="absolute -right-8 -top-8 size-40 rounded-full border border-white/10" />

      <div className="relative">
        <div className="flex items-center justify-between border-b border-white/10 pb-7">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
            THE DORiSA EXPERIENCE
          </span>
          <Sparkles size={20} className="text-amber-500" />
        </div>

        <div className="py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">
            CONNECT · LEARN · GROW
          </p>
<h2 className="mt-5 text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-1xl">
 United through meaningful events.
</h2>

<p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
  Join our business forums, training programmes and
  interactive sessions to share ideas, gain practical
  knowledge and connect with other professionals.
</p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
            INSIGHT. STRATEGY. GROWTH.
          </span>
          <ArrowUpRight size={18} className="text-amber-500" />
        </div>
      </div>
    </div>

    <div className="absolute -bottom-4 -left-4 h-20 w-20 border-b-2 border-l-2 border-amber-600" />
  </div>
</Reveal>
</div>
</section>

{/* UPCOMING EVENT */}

<section
id="upcoming"
className="bg-[#F8F7F4] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
>
<div className="mx-auto max-w-[1150px]">

{/* SECTION HEADING */}
<Reveal>
<div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#14213e]/10 pb-8 sm:flex-row sm:items-end">
<div>
<div className="mb-5 flex items-center gap-3">
  <span className="h-px w-9 bg-amber-600" />
  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700">
    MARK YOUR CALENDAR
  </p>
</div>

<h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#14213e] sm:text-5xl">
  Upcoming events<span className="text-amber-600">.</span>
</h2>
</div>

<p className="max-w-sm text-sm leading-7 text-slate-500">
A platform for fresh perspectives, meaningful conversations
and opportunities that move businesses forward.
</p>
</div>
</Reveal>

{/* EVENT CONTENT */}
{loading ? (
<div className="flex min-h-80 items-center justify-center gap-3 text-slate-500">
<LoaderCircle size={24} className="animate-spin text-amber-600" />
<span className="text-sm">Loading upcoming events...</span>
</div>
) : upcomingEvent ? (
<Reveal>
<article className="grid overflow-hidden bg-white lg:grid-cols-[1.15fr_0.85fr]">

{/* EVENT IMAGE */}
<div className="group relative min-h-[300px] overflow-hidden bg-[#14213e] sm:min-h-[430px]">
  {upcomingEvent.imageURL &&
  getEventImage(upcomingEvent.imageURL) ? (
    <img
      src={getEventImage(upcomingEvent.imageURL)}
      alt={upcomingEvent.EventTitle}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center text-amber-600">
      <CalendarDays size={70} strokeWidth={0.8} />
    </div>
  )}

  <div className="absolute inset-0 bg-gradient-to-t from-[#14213e]/70 via-transparent to-transparent" />

  <div className="absolute left-7 top-7">
    <span className="inline-flex items-center gap-2 bg-[#14213e] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
      <Sparkles size={13} className="text-amber-500" />
      Featured programme
    </span>
  </div>

  <div className="absolute bottom-8 left-7 right-7">
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
      DORiSA CONSULT
    </p>
    <p className="mt-2 max-w-md text-xl font-medium leading-snug text-white sm:text-2xl">
      Insight. Strategy. Growth.
    </p>
  </div>
</div>

{/* EVENT DETAILS */}
<div className="flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-12 lg:px-12">

  <div className="flex items-center gap-3">
    <span className="h-px w-7 bg-amber-600" />
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
      Next opportunity
    </p>
  </div>

  {/* DATE */}
  <div className="mt-8 flex items-center gap-4">
    <div className="flex size-12 shrink-0 items-center justify-center bg-[#F8F7F4] text-amber-700">
      <CalendarDays size={21} strokeWidth={1.6} />
    </div>

    <div>
      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
        Event date
      </p>
      <p className="mt-1 text-sm font-semibold text-[#14213e]">
        {formatEventDate(upcomingEvent.date)}
      </p>
    </div>
  </div>

  {/* TITLE */}
  <h3 className="mt-7 text-2xl font-semibold leading-[1.2] tracking-[-0.035em] text-[#14213e] sm:text-3xl">
    {upcomingEvent.EventTitle}
  </h3>

  {/* DESCRIPTION */}
  <p className="mt-5 whitespace-pre-line text-sm leading-7 text-slate-500">
    {upcomingEvent.description}
  </p>

  {/* EVENT LINKS */}
  {getEventLinks(upcomingEvent).length > 0 && (
    <div className="mt-7">
      <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
        Event resources
      </p>

      <div className="flex flex-wrap gap-3">
        {getEventLinks(upcomingEvent).map((url, index) => (
          <a
            key={`${url}-${index}`}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#14213e]/15 px-4 py-3 text-[11px] font-semibold text-[#14213e] transition hover:border-amber-600 hover:bg-amber-600 hover:text-white"
          >
            Resource {index + 1}
            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </div>
  )}

  {/* ACTIONS */}
  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-7">
    <Link
      to="/contact"
      className="inline-flex items-center gap-3 bg-[#14213e] px-6 py-4 text-xs font-bold text-white transition hover:bg-amber-600"
    >
      Enquire about this event
      <ArrowUpRight size={16} />
    </Link>
  </div>
</div>
</article>
</Reveal>
) : (
<div className="bg-white px-6 py-20 text-center">
<CalendarDays size={34} className="mx-auto text-amber-600" />
<p className="mt-4 text-sm text-slate-500">
No upcoming events are available at the moment.
</p>
</div>
)}

{/* INFORMATION STRIP */}
<div className="mt-12 grid gap-8 border-t border-[#14213e]/10 pt-8 sm:grid-cols-3">
{[
{
icon: CalendarCheck,
label: 'Event announcements',
description: 'Stay informed about upcoming programmes.',
},
{
icon: Clock3,
label: 'Programme schedules',
description: 'Know what to expect and when.',
},
{
icon: Bell,
label: 'Registration updates',
description: 'Keep up with important event information.',
},
].map((item) => {
const Icon = item.icon

return (
<div key={item.label} className="flex items-start gap-4">
  <div className="flex size-11 shrink-0 items-center justify-center bg-white text-amber-600">
    <Icon size={19} strokeWidth={1.6} />
  </div>

  <div>
    <h4 className="text-xs font-bold text-[#14213e]">
      {item.label}
    </h4>
    <p className="mt-2 text-xs leading-6 text-slate-500">
      {item.description}
    </p>
  </div>
</div>
)
})}
</div>

</div>
</section>


<StayConnected />

{/* OTHER EVENTS - THREE COLUMN GRID */}
<section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
<div className="mx-auto max-w-[1150px]">
<Reveal>
  <div className="mb-12">
    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700">
      MORE FROM DORiSA CONSULT
    </p>

    <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-[#14213e] sm:text-4xl">
        More events.
        <span className="block text-slate-400">
          More opportunities.
        </span>
      </h2>

      <p className="max-w-sm text-sm leading-7 text-slate-500">
        Explore our previous programmes, forums and opportunities
        to learn and connect.
      </p>
    </div>
  </div>
</Reveal>

{loading ? (
  <div className="flex min-h-48 items-center justify-center gap-3 text-slate-500">
    <LoaderCircle size={24} className="animate-spin text-amber-600" />
    <span className="text-sm">Loading events...</span>
  </div>
) : otherEvents.length ? (
  <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {otherEvents.map((event, index) => {
      const links = getEventLinks(event)
      const imageUrl = getEventImage(event.imageURL)

      return (
        <Reveal
          key={event.id?.toString() || `${event.EventTitle}-${index}`}
        >
          <article className="group flex h-full flex-col">
            <div className="relative aspect-[5/4] overflow-hidden bg-[#F0F2F5]"
            onClick={()=>{
                setImageOpenModal(true)
                setStoredImage(imageUrl)

                console.log(storedImage)
            }}
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={event.EventTitle}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-amber-600">
                  <CalendarDays size={42} strokeWidth={1} />
                </div>
              )}

              <div className="absolute bottom-0 left-0 bg-[#14213e] px-5 py-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white">
                  DORiSA PROGRAMME
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col pt-6">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-700">
                <CalendarDays size={14} />
                {formatEventDate(event.date)}
              </p>

              <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#14213e] transition-colors group-hover:text-amber-700">
                {event.EventTitle}
              </h3>

              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                {event.description}
              </p>

              <div className="mt-auto pt-6">
                {links.length > 0 ? (
                  <div className="flex flex-wrap gap-x-4 gap-y-3 border-t border-slate-100 pt-5">
                    {links.map((url, linkIndex) => (
                      <a
                        key={`${url}-${linkIndex}`}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213e] transition hover:text-amber-600"
                      >
                        Resource {linkIndex + 1}
                        <ExternalLink size={13} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="border-t border-slate-100 pt-5">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213e]">
                      DORiSA Consult
                      <ArrowRight size={14} className="text-amber-600" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      )
    })}
  </div>
) : (
  <div className="bg-[#F8F7F4] px-6 py-16 text-center">
    <CalendarDays size={32} className="mx-auto text-amber-600" />
    <p className="mt-4 text-sm text-slate-500">
      {events.length > 0
        ? 'There are no other events to display yet.'
        : 'No events are available at the moment.'}
    </p>
  </div>
)}
</div>
</section>

{/* CLOSING CTA */}
<section className="bg-[#14213e] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
<Reveal>
<div className="mx-auto flex max-w-[1150px] flex-col justify-between gap-8 sm:flex-row sm:items-center">
  <div>
    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-500">
      BE PART OF THE CONVERSATION
    </p>

    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
      Your next opportunity starts here.
    </h2>

    <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
      Connect with DORiSA Consult to learn more about our events,
      programmes and opportunities for collaboration.
    </p>
  </div>

  <Link
    to="/contact"
    className="inline-flex w-fit shrink-0 items-center gap-3 bg-amber-600 px-7 py-4 text-xs font-bold text-white transition hover:bg-amber-700"
  >
    Contact DORiSA
    <ArrowUpRight size={16} />
  </Link>
</div>
</Reveal>
</section>
{/* Display image Modal */}

{ImageOpenModal && (
    <DisplayEventModalOnClick
        imageURL={storedImage}
        onClose={() => setImageOpenModal(false)}
    />
)}
</>
)


}


export default Events
