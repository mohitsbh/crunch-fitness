import Image from 'next/image'
import { VALUES, TIMELINE, PARTNER_LOGOS, BRAND } from '@/lib/data'

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            More Than a <span className="text-gradient">Gym</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            A community built on respect, powered by passion, and driven by results.
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Our <span className="text-gradient">Story</span>
            </h2>
            <p className="text-sm sm:text-base text-crunch-muted leading-relaxed mb-4">
              No judgments means room for everyone, regardless of shape, size, age, race, gender or
              fitness level. No matter your workout of choice, we want you to feel good while reaching
              your goals. Join the fun.
            </p>
            <p className="text-sm sm:text-base text-crunch-muted leading-relaxed mb-4">
              We started modestly as one small gym in a humble basement studio in New York City&apos;s
              Greenwich Village in 1989. It was a welcoming place for a diverse group of people to get
              fit. Today, that single location has grown into a global movement with 500+ clubs across
              the United States and beyond.
            </p>
            <p className="text-sm sm:text-base text-crunch-muted leading-relaxed mb-4">
              The {BRAND.tagline} philosophy is at the heart of everything we do. There are no
              judgments here — no too much or not enough. No glares of disapproval. Here we keep open
              minds. We are nurturers. We seek only to encourage, empower and entertain.
            </p>
            <p className="text-sm sm:text-base text-crunch-muted leading-relaxed">
              Crunch Fitness Tulsa Midtown opened in 2024 to bring that same energy, equipment, and
              community to the heart of Tulsa. We&apos;re proud to be part of this neighborhood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8 text-center card-hover"
              >
                <Image src={v.image} alt={v.title} width={80} height={80} className="mx-auto mb-4" />
                <h3 className="text-lg font-black text-white mb-2">{v.title}</h3>
                <p className="text-sm text-crunch-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-10">
              Our <span className="text-gradient">Timeline</span>
            </h2>
            <div className="relative">
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-crunch-border -translate-x-1/2" />
              <div className="space-y-10">
                {TIMELINE.map((t, idx) => (
                  <div
                    key={t.year}
                    className={`relative flex flex-col sm:flex-row items-start gap-4 sm:gap-8 ${
                      idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    <div className="hidden sm:block sm:w-1/2" />
                    <div className="absolute left-4 sm:left-1/2 w-3 h-3 bg-crunch-yellow rounded-full -translate-x-1/2 mt-1.5 z-10" />
                    <div className="sm:w-1/2 pl-10 sm:pl-0">
                      <span className="text-crunch-yellow font-black text-xl">{t.year}</span>
                      <h3 className="text-white font-bold text-base mt-1">{t.title}</h3>
                      <p className="text-sm text-crunch-muted mt-1 leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl sm:text-8xl font-black text-crunch-yellow leading-none mb-4">
            &ldquo;
          </div>
          <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-relaxed mb-4">
            {BRAND.tagline} isn&apos;t just a slogan. It&apos;s how we operate every single day.
          </blockquote>
          <p className="text-crunch-muted text-sm">— Crunch Fitness</p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">As Featured In</h2>
          <p className="text-crunch-muted text-sm mb-10">
            Crunch has been recognized by leading publications worldwide.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner}
                className="bg-crunch-card border border-crunch-border rounded-lg px-6 py-4 text-crunch-muted font-bold text-sm sm:text-base"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
