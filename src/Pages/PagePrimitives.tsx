import type { ReactNode } from 'react'

import { motion, useAnimation, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}


export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: false,
    amount: 0.12,
  })

  const controls = useAnimation()

  useEffect(() => {
    controls.start(
      isInView
        ? {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.65,
              delay,
              ease: 'easeOut',
            },
          }
        : {
            opacity: 0,
            y: 24,
            transition: {
              duration: 0.4,
              ease: 'easeIn',
            },
          },
    )
  }, [isInView, controls, delay])

  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={controls}
    >
      {children}
    </motion.section>
  )
}


export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <Reveal className="bg-[radial-gradient(ellipse_at_80%_50%,#fff5df_0%,#ffffff_55%)] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1320px] border-l-4 border-blue-700 pl-5 sm:pl-7 rounded-lg bg-white/50 backdrop-blur-sm">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c77618]">
          {eyebrow}
        </p>

        <h1 className="mt-2 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-[#101629] sm:text-3xl lg:text-4xl">
          {title}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          {description}
        </p>
      </div>
    </Reveal>
  )
}
