
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { PageIntro } from '../PagePrimitives'

const education = [
  'Doctorate in Business Administration (DBA)',
  'Master of Business Administration (MBA) – International Management',
  'Graduate and Postgraduate Diploma in Management Practice',
  'ACCA Part 1',
  'Professional qualifications in Human Resource Development, Marketing Management, Counselling & Psychology, Leadership & Governance, Credit Management, and Finance & Investment Analysis',
]

const expertise = [
  'Strategic Human Resource Management',
  'Organisational Development',
  'Strategic Leadership',
  'Operations & Performance Management',
  'Employee Relations',
  'Entrepreneurship',
  'Administration & General Management',
  'Counselling Psychology',
  'Occupational Health & Safety',
  'Management Consultancy',
]

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
}

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

function SpeakersAndProfile() {
  return (
    <>
      <PageIntro
        description="Experience, expertise and a deep commitment to developing people and transforming institutions."
        eyebrow="LEADERSHIP"
        title="Meet the leadership behind DORiSA Consult."
      />

      <section className="relative overflow-hidden bg-[#050918] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Background details */}
        <div className="pointer-events-none absolute -left-40 top-20 size-[400px] rounded-full bg-[#c77618]/10 blur-[130px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 size-[400px] rounded-full bg-blue-500/10 blur-[140px]" />

        <div className="relative mx-auto max-w-[1320px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-9 max-w-2xl"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#d58a32]">
              The person behind the vision
            </span>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Leadership shaped by experience, driven by purpose.
            </h2>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-2xl lg:grid-cols-[0.78fr_1.22fr]"
          >
            {/* Portrait */}
            <div className="group relative min-h-[420px] overflow-hidden lg:min-h-[600px]">
              <img
                alt="Portrait of Dr. Doris Aryee"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050918] via-transparent to-black/10" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute bottom-0 left-0 right-0 p-7 sm:p-9"
              >
                <div className="mb-3 h-1 w-12 rounded-full bg-[#c77618]" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Founder & Executive Director
                </p>
                <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Dr. Doris Aryee
                </h3>
              </motion.div>
            </div>

            {/* Biography */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d58a32]">
                <Sparkles size={15} />
                Strategy • Leadership • Transformation
              </div>

              <h2 className="mt-5 text-2xl font-bold leading-tight text-white sm:text-3xl">
                DR. DORIS ARYEE
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-400">
                Founder & Executive Director, DORiSA Consult
              </p>

              <div className="mt-7 space-y-5 text-sm leading-7 text-slate-300">
                <p>
                  Dr. Doris Aryee is a Chartered Administrator, Management
                  Expert, Counselling Psychologist, and Lecturer with over 20
                  years of experience spanning academia, industry, and
                  organizational development.
                </p>

                <p>
                  She is the Founder and Executive Director of DORiSA Consult,
                  a management consultancy driven by a vision to build
                  people-centered institutions that lead with purpose, deliver
                  with integrity, and grow through transformation.
                </p>

                <p>
                  Dr. Aryee is a Full-time Lecturer at Pentecost University,
                  Faculty of Business Administration, Department of Management
                  Studies. She has served as a Course Facilitator for the
                  Association of Business Executives (ABE), UK Programme for
                  over 12 years.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-2xl font-black text-amber-400">20+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Years of professional experience
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-2xl font-black text-amber-400">12+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Years as an ABE course facilitator
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Education and expertise */}
      <section className="relative overflow-hidden bg-[#080e1d] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12 max-w-2xl"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#d58a32]">
              Professional credentials
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              A foundation of knowledge and practical expertise.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              A combination of academic achievement, professional development
              and extensive experience across management disciplines.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-white/10 bg-[#0b1020] p-6 sm:p-8"
            >
              <div className="mb-7 flex items-center gap-4">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#c77618]/10 text-amber-400">
                  <GraduationCap size={21} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    Academic background
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Educational Background
                  </h3>
                </div>
              </div>

              <div className="space-y-0">
                {education.map((item, index) => (
                  <motion.div
                    key={item}
                    variants={fadeUp}
                    className="flex gap-4 border-b border-white/[0.07] py-4 last:border-0 last:pb-0"
                  >
                    <span className="mt-0.5 text-xs font-bold tabular-nums text-amber-500">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Expertise */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-white/10 bg-[#0b1020] p-6 sm:p-8"
            >
              <div className="mb-7 flex items-center gap-4">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#c77618]/10 text-amber-400">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    Professional capabilities
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Areas of Expertise
                  </h3>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {expertise.map((item, index) => (
                  <motion.div
                    key={item}
                    variants={fadeUp}
                    whileHover={{ y: -3, borderColor: 'rgba(199,118,24,0.5)' }}
                    transition={{ duration: 0.2 }}
                    className="group flex min-h-[68px] items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 transition-colors hover:bg-[#c77618]/[0.06]"
                  >
                    <span className="text-[10px] font-bold text-amber-500/80">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs font-medium leading-5 text-slate-300 transition-colors group-hover:text-white">
                      {item}
                    </p>
                    <ArrowUpRight
                      size={14}
                      className="ml-auto shrink-0 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-400"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#c77618]/20 bg-gradient-to-r from-[#c77618]/10 to-transparent p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <Award className="mt-1 shrink-0 text-amber-400" size={23} />
              <div>
                <h3 className="font-bold text-white">
                  Experience that inspires transformation.
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Bringing together knowledge, leadership and a commitment to
                  meaningful institutional growth.
                </p>
              </div>
            </div>

            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-amber-400 transition-colors hover:text-amber-300"
            >
              Connect with us
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default SpeakersAndProfile
