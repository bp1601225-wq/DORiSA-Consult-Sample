import { PageIntro, Reveal } from '../PagePrimitives'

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

function SpeakersAndProfile() {
  return (
    <>
      <PageIntro
        description="Experience, expertise and a deep commitment to developing people and transforming institutions."
        eyebrow="LEADERSHIP"
        title="Meet the leadership behind DORiSA Consult."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <article className="grid overflow-hidden rounded-[2rem] bg-[#f7f8fa] lg:grid-cols-[0.7fr_1.3fr]">
            <img
              alt="Placeholder portrait for Dr. Doris Aryee"
              className="h-[360px] w-full object-cover lg:h-full"
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85"
            />
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">
                STRATEGY • LEADERSHIP • TRANSFORMATION
              </p>
              <h2 className="mt-4 text-3xl font-black text-[#101629]">DR. DORIS ARYEE</h2>
              <p className="mt-1 font-semibold text-slate-500">Founder &amp; Executive Director</p>
              <p className="mt-6 leading-7 text-slate-600">
                Dr. Doris Aryee is a Chartered Administrator, Management Expert, Counselling
                Psychologist, and Lecturer with over 20 years of experience spanning academia,
                industry, and organizational development.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                She is the Founder and Executive Director of DORiSA Consult, a management
                consultancy driven by a vision to build people-centered institutions that lead with
                purpose, deliver with integrity, and grow through transformation.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                Dr. Aryee is a Full-time Lecturer at Pentecost University, Faculty of Business
                Administration, Department of Management Studies. She has served as a Course
                Facilitator for the Association of Business Executives (ABE), UK Programme for over
                12 years.
              </p>
            </div>
          </article>
        </div>
      </Reveal>

      <Reveal className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black text-[#101629]">Educational Background</h2>
            <ul className="mt-6 space-y-3">
              {education.map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-slate-600" key={item}>
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-[#d8780b]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#101629]">Areas of Expertise</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {expertise.map((item) => (
                <span
                  className="rounded-full border border-slate-200 bg-[#f7f8fa] px-4 py-2 text-sm font-semibold text-slate-700"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </>
  )
}

export default SpeakersAndProfile
