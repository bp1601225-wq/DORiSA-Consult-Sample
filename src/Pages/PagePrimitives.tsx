import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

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
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.12 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.section>
  )
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <Reveal className="bg-[radial-gradient(ellipse_at_80%_50%,#fff5df_0%,#ffffff_48%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-xs font-extrabold tracking-[0.24em] text-[#c77618]">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#101629] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{description}</p>
      </div>
    </Reveal>
  )
}
