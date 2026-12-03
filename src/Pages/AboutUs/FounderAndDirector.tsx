
import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
} from 'lucide-react'
import { PageIntro, Reveal } from '../PagePrimitives'
import DorisAryee from "../../../src/Pages/Pictures/DorisAryee.jpeg"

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

function FounderAndDirector() {
  return (
    <>
      <PageIntro
        description="Experience, expertise and a deep commitment to developing people and transforming institutions."
        eyebrow="LEADERSHIP"
        title="Meet the leadership behind DORiSA Consult."
      />

      {/* Founder profile */}
      <Reveal className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-[0.78fr_1.22fr]">

            {/* Portrait */}
            <div className="relative min-h-[380px] overflow-hidden bg-[#14213e] sm:min-h-[480px]">
              <img
                alt="Portrait of Dr. Doris Aryee"
                className="absolute inset-0 h-full w-full object-cover object-center"
                src={DorisAryee}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080f20]/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 border border-white/25 bg-[#14213e]/80 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-amber-400" />
                  Founder & Executive Director (20+ years of experience)
                </span>
              </div>
            </div>

            {/* Biography */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#c77618]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
                  Leadership & Experience
                </p>
              </div>

              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-[#14213e] sm:text-4xl">
                Dr. Doris Aryee
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Founder & Executive Director, DORiSA Consult
              </p>

              <div className="my-6 h-px w-full bg-slate-200" />

              <div className="space-y-4 text-[13px] leading-[1.9] text-slate-600">
                <p>
                  Dr. Doris Aryee is a Chartered Administrator, Management
                  Expert, Counselling Psychologist, and Lecturer with over
                  20 years of experience spanning academia, industry, and
                  organizational development.
                </p>

                <p>
                  She is the Founder and Executive Director of DORiSA Consult,
                  a management consultancy driven by a vision to build
                  people-centered institutions that lead with purpose,
                  deliver with integrity, and grow through transformation.
                </p>

                <p>
                  Dr. Aryee is a Full-time Lecturer at Pentecost University,
                  Faculty of Business Administration, Department of Management
                  Studies. She has served as a Course Facilitator for the
                  Association of Business Executives (ABE), UK Programme
                  for over 12 years.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <p className="text-2xl font-semibold tracking-tight text-[#14213e]">
                    20+
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                    Years of experience
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-semibold tracking-tight text-[#14213e]">
                    12+
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                    Years in ABE facilitation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Education and expertise */}
      <Reveal className=" px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-9 max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#c77618]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">
                Professional Profile
              </p>
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#14213e]">
              Knowledge, qualifications & expertise.
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              A multidisciplinary professional background supporting
              strategic leadership, organisational development and
              institutional transformation.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">

            {/* Education */}
            <section className="shadow-lg  bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3 pb-5">
                <span className="grid size-10 place-items-center bg-[#14213e] text-amber-300">
                  <GraduationCap size={19} />
                </span>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#c77618]">
                    Academic & Professional
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#14213e]">
                    Educational Background
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {education.map((item, index) => (
                    
                  <div key={item} className="flex gap-3">
                    
                    <span className="mt-0.5 text-[10px] font-semibold tabular-nums text-[#c77618]">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <p className="text-[12px] leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

            </section>

            {/* Expertise */}
            <section className="shadow-lg p-6 sm:p-7">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
                <span className="grid size-10 place-items-center bg-[#14213e] text-amber-300">
                  <BriefcaseBusiness size={18} />
                </span>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#c77618]">
                    Professional Capabilities
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#14213e]">
                    Areas of Expertise
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {expertise.map((item, _index) => (
                  <div
                    key={item}
                    className="group flex items-start gap-2.5 p-3 transition-colors  hover:bg-white"
                  >
                    <Award
                      size={14}
                      className="mt-0.5 shrink-0 text-[#c77618]"
                    />
                    <span className="text-[11px] font-medium leading-5 text-slate-600 transition-colors group-hover:text-[#14213e]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </Reveal>

      {/* Closing statement */}
  
    </>
  )
}

export default FounderAndDirector
