
import { motion } from 'framer-motion'
import logo from "../../images/image.png"

export default function UnderMaintenance() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-12 text-[#071B36]">

      {/* Animated background glows */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-amber-400/15 blur-[120px]"
      />

      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-blue-200/50 blur-[120px]"
      />

      {/* Decorative floating dots */}
      <motion.div
        animate={{ y: [0, -18, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[15%] top-[25%] h-2 w-2 rounded-full bg-amber-400"
      />

      <motion.div
        animate={{ y: [0, 16, 0], opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[18%] bottom-[25%] h-3 w-3 rounded-full bg-[#071B36]/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">

        {/* Animated logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Pulsing glow */}
            <motion.div
              animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.15, 0.35, 0.15] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-amber-400/40 blur-3xl"
            />

            <img
              src={logo}
              alt="DORiSA Consult"
              className="relative z-10 h-24 w-auto object-contain sm:h-28"
            />
          </motion.div>
        </motion.div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-500">
            We're making improvements
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight sm:text-6xl md:text-7xl">
            We'll be back
            <br />
            <span className="text-amber-500">better than ever.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            Our website is currently undergoing scheduled improvements.
            We apologise for any inconvenience this may cause and appreciate
            your patience and understanding.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#071B36]/70">
            DORiSA Consult remains committed to serving you. We look forward
            to welcoming you back very soon.
          </p>
        </motion.div>

        {/* Animated maintenance status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <span className="relative flex h-3 w-3">
            <motion.span
              animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-amber-400"
            />
            <span className="relative m-auto h-2 w-2 rounded-full bg-amber-500" />
          </span>

          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#071B36]/70">
            Website maintenance in progress
          </span>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-24 text-xs text-slate-400"
        >
          © {new Date().getFullYear()} DORiSA Consult. All rights reserved.
        </motion.footer>

      </div>
    </main>
  )
}
