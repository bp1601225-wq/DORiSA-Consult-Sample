import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'About Us', to: '/about' },
  { label: 'Speakers & Profiles', to: '/speakers-profiles' },
  { label: 'Sessions', to: '/sessions' },
  { label: 'Events', to: '/events' },
  { label: 'Daily Motivational Quotes', to: '/daily-motivational-quotes' },
]

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-white text-[#101629]">
        <header className="relative z-20">
          <div className="flex items-center justify-between bg-[#14213e] px-5 py-3 text-xs font-semibold tracking-wide text-white sm:px-8 lg:px-12">
            <p>Strategic Consulting for Sustainable Growth</p>
            <p className="hidden tracking-[0.2em] sm:block">INSIGHT. STRATEGY. GROWTH.</p>
          </div>
          <nav className="border-b border-slate-100 bg-white">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-12">
              <Link
                className="flex shrink-0 items-center gap-3"
                to="/"
                aria-label="DORiSA Consult home"
              >
                <span className="grid size-12 place-items-center rounded-full bg-[#14213e] text-lg font-black text-white">
                  D
                </span>
                <span className="text-sm font-extrabold leading-tight tracking-wide">
                  DORiSA
                  <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#c77618]">
                    CONSULT
                  </span>
                </span>
              </Link>

              <div className="hidden items-center gap-x-5 gap-y-2 xl:flex">
                {navigation.map((item) => (
                  <Link
                    key={item.to}
                    className={`whitespace-nowrap text-sm font-semibold transition hover:text-[#c77618] ${
                      location.pathname === item.to ? 'text-[#c77618]' : 'text-slate-700'
                    }`}
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <button
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 text-[#14213e] xl:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                type="button"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
            <AnimatePresence initial={false}>
              {menuOpen && (
                <motion.div
                  animate={{ opacity: 1, height: 'auto' }}
                  className="grid gap-1 overflow-hidden border-t border-slate-100 px-5 py-3 xl:hidden"
                  exit={{ opacity: 0, height: 0 }}
                  initial={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {navigation.map((item) => (
                    <Link
                      key={item.to}
                      className={`rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-amber-50 hover:text-[#b6630b] ${
                        location.pathname === item.to ? 'text-[#b6630b]' : 'text-slate-700'
                      }`}
                      to={item.to}
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[60vh]"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: 12 }}
            key={location.pathname}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>

        <footer className="bg-[#0d1427] px-5 py-10 text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <Link className="text-lg font-black tracking-wide" to="/">
                DORiSA CONSULT
              </Link>
              <p className="mt-2 text-sm text-slate-300">
                Building People. Transforming Institutions. Connecting Africa to the World.
              </p>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              Strategic consulting that develops people, strengthens institutions and creates
              meaningful opportunities for sustainable global impact.
            </p>
            <Link
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-amber-300"
              to="/contact"
            >
              Connect with DORiSA <ArrowUpRight size={16} />
            </Link>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default SiteLayout
