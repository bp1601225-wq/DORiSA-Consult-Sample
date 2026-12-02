import { ArrowUpRight } from 'lucide-react'
import { PageIntro, Reveal } from '../PagePrimitives'

function Contact() {
  return (
    <>
      <PageIntro
        description="Whether you are looking to strengthen your strategy, develop your team, improve your systems, or pursue new opportunities, our team is ready to have a conversation."
        eyebrow="CONTACT US"
        title="Let's discuss what's next for your organization."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl bg-[#f7f8fa] p-7 sm:p-10">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">
              START A CONVERSATION
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-[#101629]">
              We would be pleased to hear from you.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Tell us a little about your organization, your current challenge, or the opportunity
              you are exploring. We would be pleased to discuss how DORiSA Consult can support your
              next step.
            </p>
            <p className="mt-6 text-sm leading-6 text-slate-500">
              Every conversation begins with understanding your objectives, challenges, and
              priorities.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-8 lg:pl-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">EMAIL</p>
              <a className="mt-2 block text-xl font-bold text-[#101629]" href="mailto:info@dorisaconsult.com">
                info@dorisaconsult.com
              </a>
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">PHONE</p>
              <a className="mt-2 block font-semibold text-[#101629]" href="tel:+233243704298">
                +233 24 370 4298
              </a>
              <a className="mt-1 block font-semibold text-[#101629]" href="tel:+233209122063">
                +233 20 912 2063
              </a>
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#c77618]">LOCATION</p>
              <p className="mt-2 font-semibold text-[#101629]">Accra, Ghana</p>
            </div>
            <a
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[#101629] px-6 py-3.5 font-bold text-white transition hover:bg-[#c77618]"
              href="mailto:info@dorisaconsult.com"
            >
              Discuss your objectives <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </Reveal>
    </>
  )
}

export default Contact
