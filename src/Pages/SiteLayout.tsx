import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router'
import logo from  "../Pages/Pictures/logo.jpg"

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'About Us', to: '/about' },
  { label: 'Speakers & Profiles', to: '/speakers-profiles' },
  { label: 'Sessions', to: '/sessions' },
  { label: 'Events', to: '/events' },
  // { label: 'Daily Quotes', to: '/daily-motivational-quotes' },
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
      <div className="min-h-screen bg-white text-[#101629]">

        {/* Top bar */}
        <header className="relative z-20">
          <div className="flex items-center justify-between bg-[#14213e] px-4 py-2 text-[11px] font-medium text-white sm:px-6">
            <p>Empowering People. Growing Businesses.</p>
            <p className="hidden text-[10px] tracking-[0.15em] sm:block">
              INSIGHT. STRATEGY. GROWTH.
            </p>
          </div>

          {/* Navigation */}
          <nav className="border-b border-slate-100 bg-white">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

              <Link
                className="flex shrink-0 items-center gap-2"
                to="/"
                aria-label="DORiSA Consult home"
              >
                <img src={logo} alt="DORiSA Consult Logo" className="h-8 w-auto" />
         
              </Link>

           <div className="hidden  gap-6 xl:flex flex items-center">
  {navigation.map((item) => {
    const isActive = location.pathname === item.to
return (
  <Link
    key={item.to}
    to={item.to}
    className={`group relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors duration-200 ${
      isActive
        ? 'text-amber-500'
        : 'text-slate-600 hover:text-amber-600'
    }`}
  >
    {item.label}

    <span
      className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-amber-500 transition-all duration-300 ease-in-out ${
        isActive ? 'w-full' : 'w-0 group-hover:w-full'
      }`}
    />
  </Link>
)
  })}
</div>


{/* Emptyu space */}
<div>



</div>

{/* 




<Link
  to="/contact"
  className="inline-flex items-center gap-2 rounded-md bg-[#c77618] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#a85f10]"
>
  Let's Talk
  <ArrowUpRight size={14} />
</Link> */}

              <button
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                className="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-[#14213e] xl:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                type="button"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {/* Mobile navigation */}
            <AnimatePresence initial={false}>
              {menuOpen && (
                <motion.div
                  animate={{ opacity: 1, height: 'auto' }}
                  className="grid gap-0.5 overflow-hidden border-t border-slate-100 px-4 py-2 xl:hidden"
                  exit={{ opacity: 0, height: 0 }}
                  initial={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {navigation.map((item) => (
                    <Link
                      key={item.to}
                      className={`rounded-md px-3 py-2 text-[13px] font-medium transition-colors hover:bg-amber-50 hover:text-[#b6630b] ${
                        location.pathname === item.to
                          ? 'bg-amber-50 text-[#b6630b]'
                          : 'text-slate-700'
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

        {/* Page content */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[60vh]"
            exit={{ opacity: 0, y: -5 }}
            initial={{ opacity: 0, y: 8 }}
            key={location.pathname}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>

        {/* Footer */}


<footer className="border-t border-[#243451] bg-[#14213e] px-5 py-7 text-white sm:px-8 lg:px-12">
  <div className="mx-auto flex max-w-[1320px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

    {/* Brand */}
    <div className="max-w-xs">
      <Link
        className="text-sm font-extrabold tracking-[0.08em] text-white transition-colors hover:text-amber-500"
        to="/"
      >
        DORiSA <span className="text-amber-600">CONSULT</span>
      </Link>

      <p className="mt-2 text-[11px] leading-5 text-slate-300">
        Building People. Transforming Institutions. Connecting Africa to the World.
      </p>
    </div>

    {/* Links */}
    <div className="flex flex-col items-start gap-3 sm:items-end">
      <Link
        className="group inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-amber-500"
        to="/contact"
      >
        Connect with DORiSA
        <ArrowUpRight
          size={14}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>

      <Link
        className="text-[10px] font-medium tracking-wide text-slate-400 transition-colors hover:text-amber-500"
        to="/admin-login"
      >
        Admin
      </Link>
    </div>

  </div>

  {/* Copyright */}
  <div className="mx-auto mt-6 flex max-w-[1320px] flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
    <p className="text-[10px] text-slate-400">
      © {new Date().getFullYear()} DORiSA Consult. All rights reserved.
    </p>

    <p className="text-[10px] font-medium tracking-wide text-slate-300">
      Leadership <span className="mx-1.5 text-amber-600">·</span>
      Growth <span className="mx-1.5 text-amber-600">·</span>
      Transformation
    </p>
  </div>
</footer>


      </div>
    </MotionConfig>
  )
}

export default SiteLayout