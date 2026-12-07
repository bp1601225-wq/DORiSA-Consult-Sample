
import { useForm } from 'react-hook-form'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  MessageCircle,
  BriefcaseBusiness,
  ChevronDown,
  RotateCcw,
} from 'lucide-react'
import { Reveal } from '../PagePrimitives'
import { useContactStore } from '../../Zustand/ContactZuts'
import type { ContactUsType } from '../../../GlobalTypes'

const services = [
  'Business & Strategy Consulting',
  'Human Resource Management',
  'Leadership & Organisational Development',
  'Training & Capacity Building',
  'Executive Coaching & Counselling',
  'Business Advocacy & Institutional Support',
  'Partnership Opportunities',
  'General Enquiry',
  'Other',
]

const contactDetails = [
  {
    label: 'EMAIL',
    value: 'info@dorisaconsult.com',
    detail: 'Send us an email',
    icon: Mail,
    href: 'mailto:info@dorisaconsult.com',
  },
  {
    label: 'PHONE',
    value: '+233 24 370 4298',
    detail: 'Speak with our team',
    icon: Phone,
    href: 'tel:+233243704298',
  },
  {
    label: 'LOCATION',
    value: 'Accra, Ghana',
    detail: 'Our business location',
    icon: MapPin,
  },
  {
    label: 'WEBSITE',
    value: 'www.dorisaconsult.com',
    detail: 'Explore DORiSA Consult',
    icon: Globe,
    href: 'https://dorisaconsult.com',
  },
]

const inputClass =
  'w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 text-xs text-[#14213e] outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/10'

const labelClass =
  'mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600'

function Contact() {
  const createContact = useContactStore((state) => state.CreateContacts)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactUsType>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      organisation: '',
      service: 'General Enquiry',
      preferredContact: 'Email',
      timeline: 'Flexible',
      message: '',
    },
  })

  const message = watch('message')

  async function onSubmit(data: ContactUsType) {
    const created = await createContact(data)

    if (created) {
      reset()
    }
  }

  function resetForm() {
    reset()
  }

  return (
    <>
      {/* Introduction */}
<section className="relative overflow-hidden border-l-7 rounded-2xl m-5 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
  <div className="mx-auto max-w-[1100px]">
    <Reveal>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">

        {/* Main Content */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-amber-600" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700">
              Contact DORiSA Consult
            </p>
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#14213e] sm:text-5xl lg:text-[56px]">
            Let's talk about
            <span className="text-amber-600"> what comes next </span>
            for your organisation.
          </h1>

          <p className="mt-6 max-w-xl text-[14px] leading-8 text-slate-600 sm:text-[15px]">
            Tell us what your organisation needs. Whether it is business
            advice, training, people development or a potential partnership,
            we are ready to listen and explore how we can support you.
          </p>
        </div>

        {/* Brand Panel */}
        <div className="relative border-t border-[#14213e]/15 pt-7 lg:ml-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Our approach
          </span>

          <p className="mt-4 text-2xl font-semibold tracking-tight text-[#14213e]">
            Insight.
            <br />
            Strategy.
            <br />
            <span className="text-amber-600">Growth.</span>
          </p>

          <div className="mt-6 h-[2px] w-12 bg-amber-600" />

          <p className="mt-5 max-w-[220px] text-xs leading-6 text-slate-500">
            Building People. Transforming Institutions.
          </p>
        </div>

      </div>
    </Reveal>
  </div>
</section>

      {/* Main contact area */}
      <main className="bg-white px-5 py-12 text-[#14213e] sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="mb-9">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600">
                WE ARE HERE TO HELP
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Tell us what you have in mind.
              </h2>

              <p className="mt-3 max-w-xl text-xs leading-6 text-slate-500">
                Share your enquiry with us. The more we understand your
                objectives, the better we can direct your request.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            {/* Contact information */}
            <Reveal>
              <aside className="h-full border-t border-slate-200 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-600">
                  CONTACT INFORMATION
                </p>

                <h3 className="mt-3 max-w-xs text-xl font-semibold leading-snug">
                  Connect with our team directly.
                </h3>

                <p className="mt-3 max-w-sm text-xs leading-6 text-slate-500">
                  Choose the contact method that works best for you.
                  We welcome enquiries from individuals, businesses
                  and institutions.
                </p>

                <div className="mt-7 space-y-5">
                  {contactDetails.map((item) => {
                    const Icon = item.icon

                    const content = (
                      <div className="group flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#14213e]/[0.05] text-amber-600 transition-colors group-hover:bg-[#14213e] group-hover:text-white">
                          <Icon size={15} />
                        </span>

                        <span className="min-w-0">
                          <span className="block text-[9px] font-semibold tracking-[0.14em] text-slate-400">
                            {item.label}
                          </span>

                          <span className="mt-1 block break-words text-xs font-semibold text-[#14213e]">
                            {item.value}
                          </span>

                          <span className="mt-1 block text-[10px] text-slate-500">
                            {item.detail}
                          </span>
                        </span>
                      </div>
                    )

                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    )
                  })}
                </div>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                    PREFER WHATSAPP?
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    You can also send us a direct WhatsApp message.
                  </p>

                  <a
                    href="https://wa.me/233243704298"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-600 transition-colors hover:text-[#14213e]"
                  >
                    <MessageCircle size={15} />
                    Chat with us on WhatsApp
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </aside>
            </Reveal>

            {/* Enquiry form */}
            <Reveal>
              <section className="border border-slate-200  p-5 sm:p-7 lg:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                      ENQUIRY FORM
                    </p>

                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#14213e]">
                      How can we support you?
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Tell us a little about what you need and how we can help.
                    </p>
                  </div>

                  <span className="text-[10px] text-slate-500">
                    * Required fields
                  </span>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 space-y-5"
                >
                  {/* Your details */}
                  <div>
                    <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-600">
                      <BriefcaseBusiness size={13} />
                      Your details
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>
                          Full name *
                        </label>

                        <input
                          {...register('name', {
                            required: 'Full name is required',
                          })}
                          autoComplete="name"
                          placeholder="Your full name"
                          className={inputClass}
                        />

                        {errors.name && (
                          <p className="mt-1 text-[10px] text-red-600">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelClass}>
                          Email address *
                        </label>

                        <input
                          type="email"
                          {...register('email', {
                            required: 'Email address is required',
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: 'Enter a valid email address',
                            },
                          })}
                          autoComplete="email"
                          placeholder="you@example.com"
                          className={inputClass}
                        />

                        {errors.email && (
                          <p className="mt-1 text-[10px] text-red-600">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelClass}>
                          Phone number
                        </label>

                        <input
                          type="tel"
                          {...register('phone', {
                            pattern: {
                              value: /^\+?(?=(?:\D*\d){7,15}\D*$)[\d\s().-]+$/,
                              message: 'Enter a valid phone number',
                            },
                          })}
                          autoComplete="tel"
                          placeholder="+233 ..."
                          className={inputClass}
                        />

                        {errors.phone && (
                          <p className="mt-1 text-[10px] text-red-600">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelClass}>
                          Organisation
                        </label>

                        <input
                          {...register('organisation')}
                          autoComplete="organization"
                          placeholder="Company or institution"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Your enquiry */}
                  <div className="border-t border-slate-200 pt-5">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-600">
                      Your enquiry
                    </p>

                    <div className="space-y-4">
                      <div>
                        <label className={labelClass}>
                          Area of interest *
                        </label>

                        <div className="relative">
                          <select
                            {...register('service', {
                              required: 'Please select an area of interest',
                            })}
                            className={`${inputClass} appearance-none pr-10`}
                          >
                            {services.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </select>

                          <ChevronDown
                            size={15}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />
                        </div>

                        {errors.service && (
                          <p className="mt-1 text-[10px] text-red-600">
                            {errors.service.message}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>
                            Preferred response method *
                          </label>

                          <div className="relative">
                            <select
                              {...register('preferredContact', {
                                required: 'Please select a response method',
                              })}
                              className={`${inputClass} appearance-none pr-10`}
                            >
                              <option value="Email">Email</option>
                              <option value="Phone">Phone</option>
                              <option value="WhatsApp">WhatsApp</option>
                            </select>

                            <ChevronDown
                              size={15}
                              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Expected timeline *
                          </label>

                          <div className="relative">
                            <select
                              {...register('timeline', {
                                required: 'Please select your expected timeline',
                              })}
                              className={`${inputClass} appearance-none pr-10`}
                            >
                              <option value="Immediately">Immediately</option>
                              <option value="Within one month">Within one month</option>
                              <option value="Within three months">Within three months</option>
                              <option value="Within six months">Within six months</option>
                              <option value="More than six months">More than six months</option>
                              <option value="Flexible">Flexible</option>
                            </select>

                            <ChevronDown
                              size={15}
                              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <label className={labelClass}>
                            Tell us about your needs *
                          </label>

                          <span className="text-[9px] text-slate-400">
                            {message?.length || 0}/1500
                          </span>
                        </div>

                        <textarea
                          {...register('message', {
                            required: 'Please describe your enquiry',
                            maxLength: {
                              value: 1500,
                              message: 'Maximum 1500 characters',
                            },
                          })}
                          rows={5}
                          maxLength={1500}
                          placeholder="Describe your enquiry, objectives or the support you are looking for..."
                          className={`${inputClass} min-h-[125px] resize-y leading-6`}
                        />

                        {errors.message && (
                          <p className="mt-1 text-[10px] text-red-600">
                            {errors.message.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="border-t border-slate-200 pt-5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex w-full items-center justify-center gap-2 bg-[#14213e] px-5 py-3.5 text-xs font-bold text-white transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit enquiry'}

                      <Send
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>

                    <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="max-w-sm text-[10px] leading-5 text-slate-500">
                        Your details will be used to respond to your enquiry.
                      </p>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-slate-500 transition-colors hover:text-amber-600"
                      >
                        <RotateCcw size={12} />
                        Clear form
                      </button>
                    </div>
                  </div>
                </form>
              </section>
            </Reveal>
          </div>

          {/* Closing statement */}
          <Reveal>
            <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-[#14213e]">
                  DORiSA Consult
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Building People. Transforming Institutions.
                </p>
              </div>

              <p className="text-[10px] text-slate-500">
                © {new Date().getFullYear()} DORiSA Consult. All rights reserved.
              </p>

              <a
                href="/"
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 transition-colors hover:text-[#14213e]"
              >
                BACK TO HOME
                <ArrowRight size={12} />
              </a>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  )
}

export default Contact
