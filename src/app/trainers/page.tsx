import Image from 'next/image'
import Link from 'next/link'
import { TRAINERS, LINKS } from '@/lib/data'

export default function TrainersPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            Meet Your <span className="text-gradient">Coaches</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            Dedicated trainers committed to helping you reach your personal best.
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
          {TRAINERS.map((trainer, idx) => (
            <div
              key={trainer.name}
              className={`flex flex-col lg:flex-row items-start gap-8 lg:gap-12 ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:w-1/3 flex-shrink-0">
                <Image
                  src={trainer.avatar}
                  alt={trainer.name}
                  width={300}
                  height={300}
                  className="rounded-2xl w-full max-w-sm mx-auto border-2 border-crunch-border"
                />
              </div>
              <div className="lg:w-2/3">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-white">{trainer.name}</h2>
                  <span className="px-3 py-1 bg-crunch-yellow/10 border border-crunch-yellow/30 text-crunch-yellow text-xs font-bold rounded-full">
                    {trainer.role}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-crunch-muted leading-relaxed mb-4">
                  {trainer.bio}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {trainer.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="px-3 py-1 bg-crunch-card border border-crunch-border text-white/60 text-xs font-bold rounded"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-crunch-yellow font-semibold mb-6">
                  {trainer.instagram}
                </p>
                <Link
                  href="/contact"
                  className="inline-block text-sm font-bold px-6 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                >
                  Train With {trainer.name.replace('Coach ', '')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-crunch-black py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Become a Trainer at <span className="text-gradient">Crunch</span>
          </h2>
          <p className="text-crunch-muted text-lg mb-8 max-w-2xl mx-auto">
            Passionate about fitness? Join the Crunch team and help members across Tulsa reach their
            potential in a supportive, judgment-free environment.
          </p>
          <a
            href={LINKS.careers}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bold px-8 py-3 border-2 border-crunch-red text-crunch-red rounded hover:bg-crunch-red hover:text-white transition-all"
          >
            View Careers
          </a>
        </div>
      </section>
    </>
  )
}
