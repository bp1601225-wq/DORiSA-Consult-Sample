
import { ArrowUpRight, CalendarDays, Clock3, Bell } from 'lucide-react'
import { Link } from 'react-router'
import {  Reveal } from '../PagePrimitives'
import StayConnected from './StayConnected'

function Events() {
  return (
    <>


  <Reveal className="bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#B7791F]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A36A18]">
                DORiSA CONSULT / EVENTS & FORUMS
              </p>
            </div>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#14213E] sm:text-5xl lg:text-[58px]">
              Bringing people together.
              <span className="text-amber-600"> Inspiring progress.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-500">
              Explore opportunities to learn, connect and exchange ideas.
              DORiSA Consult events create meaningful conversations that
              encourage professional development and sustainable growth.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#B7791F] pb-2 text-xs font-semibold text-[#14213E] transition-colors hover:text-[#B7791F]"
            >
              Enquire about our events
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-[#F5EBDD] p-8 sm:min-h-[300px]">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full border border-[#B7791F]/20" />
            <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full border border-[#B7791F]/20" />

            <div className="relative text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#14213E] text-[#C18A32]">
                <CalendarDays size={27} />
              </span>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A36A18]">
                CONNECT · LEARN · GROW
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#14213E]">
                Every conversation
                <br />
                creates possibility.
              </h2>
            </div>
          </div>
        </div>
      </Reveal>

<StayConnected />


      <Reveal className="bg-[#FAF6EF] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#14213E] text-[#C18A32]">
              <CalendarDays size={24} />
            </span>

            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A36A18]">
              EVENTS & PROGRAMMES
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14213E] sm:text-4xl">
              Upcoming events will be announced here.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
              We are preparing new opportunities for conversation, learning
              and professional development. Check back here for announcements,
              event schedules and registration details.
            </p>
          </div>

          <div className="mt-12 grid gap-4 border-y border-[#14213E]/10 py-7 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-3">
              <CalendarDays className="text-[#B7791F]" size={19} />
              <span className="text-xs font-medium text-[#14213E]">
                Event Announcements
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Clock3 className="text-[#B7791F]" size={19} />
              <span className="text-xs font-medium text-[#14213E]">
                Programme Schedules
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Bell className="text-[#B7791F]" size={19} />
              <span className="text-xs font-medium text-[#14213E]">
                Registration Updates
              </span>
            </div>
          </div>
        </div>
      </Reveal>



      <Reveal className="bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A36A18]">
              STAY CONNECTED
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#14213E]">
              Be part of the conversation.
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">
              Have an enquiry about our events, forums or upcoming programmes?
              Our team would be pleased to hear from you.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 bg-[#14213E] px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#B7791F]"
          >
            Contact DORiSA
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </Reveal>
    </>
  )
}

export default Events
