import { ArrowUpRight, User2 } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '../PagePrimitives'

export default function StayConnected() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101B32] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28">

      {/* Circular motion decorations */}
      <div className="pointer-events-none absolute -right-32 -top-36 h-[480px] w-[480px] rounded-full border border-amber-500/15 animate-[spin_35s_linear_infinite]" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-[370px] w-[370px] rounded-full border border-amber-500/20 animate-[spin_28s_linear_infinite_reverse]" />
      <div className="pointer-events-none absolute -right-8 -top-12 h-[260px] w-[260px] rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-[1320px]">

        {/* Eyebrow */}
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-9 bg-amber-600" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-500">
              Stay Connected
            </span>
          </div>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

          {/* Main content */}
          <Reveal>
            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                Let's shape the future of your organization{' '}
                <span className="text-amber-500">together.</span>
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                Follow DORiSA Consult for thoughtful insights, professional
                perspectives, upcoming events, and conversations focused on
                strategy, people, systems, and sustainable growth.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 bg-amber-600 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-amber-500"
                >
                  Let's Talk
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-amber-500 hover:text-amber-500"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Brand identity */}
          <Reveal>
            <div className="relative border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-amber-500/50 animate-[spin_12s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border border-white/15" />
                {/* <span className="text-2xl font-bold tracking-tight">
                  D<span className="text-amber-500">.</span>
                </span> */}
                <User2 />
              </div>

              <h3 className="text-3xl font-bold tracking-tight">
                DORiSA <span className="text-amber-500">Consult</span>
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Strategy, People, Systems & Growth.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bottom statement */}
        <Reveal>
          <div className="mt-20 flex flex-col gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium tracking-wide text-slate-400">
              Building organizations that <span className="text-amber-500">last.</span>
            </p>

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              DORiSA Consult © {new Date().getFullYear()}
            </span>
          </div>
        </Reveal>

      </div>
    </section>
  )
}