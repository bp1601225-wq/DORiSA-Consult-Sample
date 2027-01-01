
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Globe2,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Reveal } from '../PagePrimitives'
import logo from '../Pictures/logo.jpg'
import { authClient, isAdminUser } from '../../lib/auth-client'

function AdminLogin() {
  const navigate = useNavigate()

  const { data: authSession, error: authSessionError , isPending} =
    authClient.useSession()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [redirectToDashboard, setRedirectToDashboard] = useState(false)


// const IsCheckingAdmin = isPending

// if (IsCheckingAdmin){
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FBF8F2]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#14213E]/15 border-t-amber-600" />
//           <p className="text-sm font-medium text-[#14213E]">
//             Loading...
//           </p>
//         </div>
//       </main>
//     )
// }

  useEffect(() => {
    if (!redirectToDashboard) return

    if (authSessionError) {
      // toast.error(authSessionError.message)
      
      setRedirectToDashboard(false)
      return
    }

    // check fror auth
//  IsCheckingAdmin

    if (authSession?.user && isAdminUser(authSession.user)) {
      navigate('/dashboard', { replace: true })
    }
  }, [redirectToDashboard, authSession, authSessionError, navigate])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        toast.error(error.message)
        return
      }

      const { data: session, error: sessionError } =
        await authClient.getSession()

      if (sessionError) {
        toast.error(sessionError.message)
        return
      }

      if (!session || !isAdminUser(session.user)) {
        await authClient.signOut()
        toast.error('Administrator access only')
        return
      }

      setRedirectToDashboard(true)

    }  catch (error) {
  if (!navigator.onLine) {
    toast.error('No internet connection. Check your network.')
  } else if (
    error instanceof Error &&
    (error.message.includes('fetch') ||
      error.message.includes('network'))
  ) {
    toast.error('Unable to connect to the server. Please try again later.')
  } else {
    toast.error('Something went wrong. Please try again.')
  }
} finally {
  setLoading(false)
}
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_0.95fr]">

      {/* BRAND SECTION */}
      <section className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#101a30] px-7 py-9 text-white sm:px-12 sm:py-12 lg:min-h-screen lg:px-16 lg:py-14 xl:px-20">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-[0.24]"
          style={{ backgroundImage: `url(${logo})` }}
        />

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-[#101a30]/90 via-[#101a30]/60 to-[#101a30]/85" />

        <div className="pointer-events-none absolute -right-40 -top-40 z-[2] h-[550px] w-[550px] rounded-full border border-white/[0.06]" />

        <div className="pointer-events-none absolute -right-20 -top-20 z-[2] h-[400px] w-[400px] rounded-full border border-white/[0.06]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 z-[2] h-[450px] w-[450px] rounded-full border border-amber-600/10" />

        <div className="pointer-events-none absolute bottom-0 right-0 z-[2] h-1/2 w-1/2 bg-gradient-to-tl from-amber-600/[0.07] to-transparent" />

        <Reveal className="relative z-10">
          <Link to="/" className="inline-flex flex-col">
            <span className="text-lg font-extrabold tracking-[0.12em]">
              DORiSA <span className="text-amber-600">CONSULT</span>
            </span>

            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-slate-400">
              Consulting · Development · Growth
            </span>
          </Link>
        </Reveal>

        <Reveal className="relative z-10 my-16 max-w-xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-amber-600" />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-600">
              Administration Portal
            </span>
          </div>

          <h1 className="max-w-lg text-4xl font-semibold leading-[1.15] tracking-[-0.045em] sm:text-5xl xl:text-[58px]">
            Your workspace.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-slate-300">
            Manage the DORiSA Consult website, oversee publications,
            organise business forums and handle incoming enquiries.
            Sign in to access your administrative tools and keep
            everything running smoothly.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              'Website Management',
              'Content Management',
              'Enquiry Management',
            ].map((item) => (
              <span
                key={item}
                className="border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-medium text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative z-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-amber-600/30 bg-amber-600/10 text-amber-600">
              <Globe2 size={17} />
            </div>

            <div>
              <p className="text-[11px] font-semibold text-white">
                Connecting Africa to the World
              </p>

              <p className="mt-1 text-[10px] text-slate-400">
                Professional excellence. Global perspective.
              </p>
            </div>
          </div>

          <span className="text-[10px] text-slate-500">
            DORiSA CONSULT
          </span>
        </Reveal>
      </section>

      {/* LOGIN SECTION */}
      <section className="relative flex min-h-[600px] items-center justify-center px-6 py-12 sm:px-12 lg:min-h-screen lg:px-16 xl:px-24">

        <Reveal className="w-full max-w-[390px]">

          <div className="mb-10">
            <div className="mb-8 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-amber-600" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">
                Administrator Sign In
              </span>
            </div>

            <h2 className="text-[38px] font-semibold leading-tight tracking-[-0.055em] text-[#14213e]">
              Welcome back<span className="text-amber-600">.</span>
            </h2>

            <p className="mt-3 text-[13px] leading-6 text-slate-500">
              Enter your details to access the DORiSA administration portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-semibold tracking-wide text-[#14213e]"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@dorisa.com"
                className="h-12 w-full border-b border-slate-300 bg-transparent px-0 text-[13px] text-[#14213e] outline-none transition-colors placeholder:text-slate-400 focus:border-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[11px] font-semibold tracking-wide text-[#14213e]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-12 w-full border-b border-slate-300 bg-transparent px-0 pr-12 text-[13px] text-[#14213e] outline-none transition-colors placeholder:text-slate-400 focus:border-amber-600"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-amber-600"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading || redirectToDashboard}
              className="group flex h-[50px] w-full items-center justify-between rounded-md bg-[#14213e] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {loading || redirectToDashboard
                  ? 'Signing in...'
                  : 'Sign in to Dashboard'}
              </span>

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

          </form>

          <div className="mt-8 flex items-start gap-2.5">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-amber-600" />

            <p className="text-[10px] leading-5 text-slate-500">
              Restricted access. Only authorised DORiSA Consult administrators
              can access this portal.
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-500 transition-colors hover:text-amber-600"
            >
              <ArrowLeft size={14} />
              Back to website
            </Link>

            <span className="text-[10px] text-slate-400">
              © {new Date().getFullYear()} DORiSA Consult
            </span>
          </div>

        </Reveal>
      </section>

    </main>
  )
}

export default AdminLogin
