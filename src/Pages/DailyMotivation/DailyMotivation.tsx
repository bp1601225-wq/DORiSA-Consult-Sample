import { PageIntro, Reveal } from '../PagePrimitives'

const quoteImages = Array.from({ length: 11 }, (_, index) => index + 1)

function DailyMotivation() {
  return (
    <>
      <PageIntro
        description="A little inspiration for your day. Explore the DORiSA daily motivational quotes."
        eyebrow="DAILY MOTIVATIONAL QUOTES"
        title="Words to inspire meaningful growth."
      />
      <Reveal className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {quoteImages.map((quoteNumber) => (
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" key={quoteNumber}>
              <img
                alt={`DORiSA daily motivational quote ${quoteNumber}`}
                className="aspect-[4/5] w-full object-cover transition duration-500 hover:scale-[1.03]"
                loading="lazy"
                src={`/motivational_quotes/daily-${quoteNumber}.png`}
              />
              <figcaption className="px-5 py-4 text-sm font-bold text-slate-600">
                Daily inspiration {String(quoteNumber).padStart(2, '0')}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </>
  )
}

export default DailyMotivation
