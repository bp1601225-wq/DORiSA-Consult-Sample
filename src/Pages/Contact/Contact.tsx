
import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  MessageCircle,
  CheckCircle2,
  BriefcaseBusiness,
  ChevronDown,
  RotateCcw,
} from 'lucide-react'
import { Reveal } from '../PagePrimitives'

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

const initialForm = {
  name: '',
  email: '',
  phone: '',
  organisation: '',
  service: 'General Enquiry',
  preferredContact: 'Email',
  timeline: 'Not yet decided',
  message: '',
}

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

const inputClass =
  'w-full rounded-md border border-white/[0.07] bg-[#080e1b] px-3.5 py-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600 hover:border-white/[0.14] focus:border-amber-400/50 focus:bg-[#0c1425] focus:ring-1 focus:ring-amber-400/10'

const labelClass =
  'mb-2 block text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400'

  function updateField(field: keyof typeof form, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
    setSubmitted(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Website Enquiry: ${form.service}`,
    )

    const body = encodeURIComponent(
      `NEW WEBSITE ENQUIRY\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone || 'Not provided'}\n` +
      `Organisation: ${form.organisation || 'Not provided'}\n` +
      `Service: ${form.service}\n` +
      `Preferred Contact: ${form.preferredContact}\n` +
      `Timeline: ${form.timeline}\n\n` +
      `MESSAGE:\n${form.message}`,
    )

    window.location.href =
      `mailto:info@dorisaconsult.com?subject=${subject}&body=${body}`

    setSubmitted(true)
  }

  function resetForm() {
    setForm(initialForm)
    setSubmitted(false)
  }

  return (
    <>
      {/* Introduction */}
      <section className="bg-[#f8f8f6] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-[1fr_260px] md:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c77618]">
                  CONTACT DORiSA CONSULT
                </p>

                <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#14213e] sm:text-4xl">
                  Let's start a conversation that moves your organisation forward.
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                  Whether you are seeking professional advice, organisational
                  support, training or a strategic partnership, we welcome
                  the opportunity to understand your needs.
                </p>
              </div>

              <div className="border-l-2 border-[#c77618] py-1 pl-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  DORiSA Consult
                </p>
                <p className="mt-2 text-lg font-semibold text-[#14213e]">
                  Insight. Strategy. Growth.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Building People. Transforming Institutions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main contact area */}
      <main className="bg-[#050918] px-5 py-12 text-white sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1100px]">

          <Reveal>
            <div className="mb-9">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                WE ARE HERE TO HELP
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Tell us what you have in mind.
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-6 text-slate-400">
                Share your enquiry with us. The more we understand your
                objectives, the better we can direct your request.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">

            {/* Contact information */}
            <Reveal>
              <aside className="h-full border-t border-white/15 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">
                  CONTACT INFORMATION
                </p>

                <h3 className="mt-3 max-w-xs text-xl font-semibold leading-snug">
                  Connect with our team directly.
                </h3>

                <p className="mt-3 max-w-sm text-xs leading-6 text-slate-400">
                  Choose the contact method that works best for you.
                  We welcome enquiries from individuals, businesses
                  and institutions.
                </p>

                <div className="mt-7 space-y-5">
                  {contactDetails.map((item) => {
                    const Icon = item.icon

                    const content = (
                      <div className="group flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center bg-white/[0.06] text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-[#101629]">
                          <Icon size={15} />
                        </span>

                        <span className="min-w-0">
                          <span className="block text-[9px] font-semibold tracking-[0.14em] text-slate-500">
                            {item.label}
                          </span>
                          <span className="mt-1 block break-words text-xs font-semibold text-white">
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

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    PREFER WHATSAPP?
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    You can also send us a direct WhatsApp message.
                  </p>

                  <a
                    href="https://wa.me/233243704298"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-400 transition-colors hover:text-white"
                  >
                    <MessageCircle size={15} />
                    Chat with us on WhatsApp
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </aside>
            </Reveal>

            {/* Enquiry form */}
         
{/* Enquiry form */}
<Reveal>
  <section className="border border-white/[0.10] bg-[#0b1222] p-5 text-white sm:p-7 lg:p-8">
    <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
          ENQUIRY FORM
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
          How can we support you?
        </h3>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Tell us a little about what you need and how we can help.
        </p>
      </div>

      <span className="text-[10px] text-slate-500">
        * Required fields
      </span>
    </div>

    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div>
        <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-400">
          <BriefcaseBusiness size={13} />
          Your details
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="contact-name">
              Full name *
            </label>
            <input
              id="contact-name"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-email">
              Email address *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-phone">
              Phone number
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+233 ..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-organisation">
              Organisation
            </label>
            <input
              id="contact-organisation"
              autoComplete="organization"
              value={form.organisation}
              onChange={(e) => updateField('organisation', e.target.value)}
              placeholder="Company or institution"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-5">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-400">
          Your enquiry
        </p>

        <div className="space-y-4">
          <div>
            <label className={labelClass} htmlFor="contact-service">
              Area of interest *
            </label>
            <div className="relative">
              <select
                id="contact-service"
                required
                value={form.service}
                onChange={(e) => updateField('service', e.target.value)}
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
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="contact-method">
                Preferred response method
              </label>
              <div className="relative">
                <select
                  id="contact-method"
                  value={form.preferredContact}
                  onChange={(e) => updateField('preferredContact', e.target.value)}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  <option>Email</option>
                  <option>Phone</option>
                  <option>WhatsApp</option>
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="contact-timeline">
                Expected timeline
              </label>
              <div className="relative">
                <select
                  id="contact-timeline"
                  value={form.timeline}
                  onChange={(e) => updateField('timeline', e.target.value)}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  <option>Not yet decided</option>
                  <option>Immediately</option>
                  <option>Within one month</option>
                  <option>Within three months</option>
                  <option>More than three months</option>
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className={labelClass} htmlFor="contact-message">
                Tell us about your needs *
              </label>
              <span className="text-[9px] text-slate-500">
                {form.message.length}/1500
              </span>
            </div>

            <textarea
              id="contact-message"
              required
              rows={5}
              maxLength={1500}
              value={form.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder="Describe your enquiry, objectives or the support you are looking for..."
              className={`${inputClass} min-h-[125px] resize-y leading-6`}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-5">
        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-2 bg-amber-400 px-5 py-3.5 text-xs font-bold text-[#101629] transition-colors hover:bg-amber-300"
        >
          Prepare and send enquiry
          <Send
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>

        {submitted && (
          <div className="mt-3 flex items-start gap-2 border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-emerald-300">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
            <p className="text-[10px] leading-5">
              Your email application should open with your enquiry prepared.
              Review it and press Send to submit.
            </p>
          </div>
        )}

        <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="max-w-sm text-[10px] leading-5 text-slate-500">
            Your details will be used to respond to your enquiry.
          </p>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-slate-400 transition-colors hover:text-amber-400"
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
            <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-white">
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
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-400 transition-colors hover:text-white"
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
