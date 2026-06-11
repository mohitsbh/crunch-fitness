import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, MapPin, Check } from 'lucide-react'
import { STATS, AMENITIES, MEMBERSHIP_PLANS, CLASSES, TESTIMONIALS, BRAND, LOCATION, LINKS, SOCIALS, CRUNCHISMS } from '@/lib/data'

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BRAND.heroImage})` }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter leading-none mb-6">
            <span className="text-gradient">TRAIN WITHOUT<br />JUDGMENT</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 font-semibold mb-8">
            Tulsa&apos;s Premier Gym — Memberships from $9.99/mo
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/free-trial"
              className="w-full sm:w-auto text-center font-bold px-8 py-3 border-2 border-crunch-red text-crunch-red rounded hover:bg-crunch-red hover:text-white transition-all text-sm sm:text-base"
            >
              Start Free Trial
            </Link>
            <Link
              href="/join"
              className="w-full sm:w-auto text-center font-bold px-8 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all text-sm sm:text-base"
            >
              Join Now
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-4 sm:left-8 flex items-center gap-2 text-sm text-white/60">
          <MapPin size={14} />
          <span>5103 E 21st St, Tulsa OK</span>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <ChevronDown size={24} className="text-crunch-yellow" />
        </div>
      </section>

      <section className="bg-crunch-dark border-y border-crunch-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-crunch-yellow">{stat.number}</div>
                <div className="text-sm text-crunch-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(CRUNCHISMS as unknown as any[]).map((crunchism: any, i: number) => (
        <section key={i} className={`${i % 2 === 0 ? 'bg-crunch-black' : 'bg-crunch-dark'} py-20 lg:py-28`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block text-crunch-red font-black text-sm uppercase tracking-[0.2em] mb-3">Crunchism {crunchism.index}</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
                {crunchism.titlePart1 ? (
                  <>{crunchism.titlePart1}<span className="text-gradient">{crunchism.titlePart2}</span></>
                ) : crunchism.titleBefore ? (
                  <>{crunchism.titleBefore}<span className="text-crunch-red">{crunchism.titleHash}</span>{crunchism.titleAfter}</>
                ) : (
                  crunchism.title
                )}
              </h2>
              <p className="text-crunch-muted text-lg max-w-2xl mx-auto">{crunchism.desc}</p>
            </div>
            {crunchism.features ? (
              <div className={`grid gap-4 ${crunchism.features.length > 3 ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 max-w-4xl mx-auto' : 'grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto'}`}>
                {crunchism.features.map((f: any) => (
                  <div key={f.label} className="bg-crunch-card border border-crunch-border rounded-xl p-5 text-center card-hover">
                    {f.emoji && <div className="text-3xl mb-2">{f.emoji}</div>}
                    <p className="text-white font-bold text-xs sm:text-sm">{f.label}</p>
                  </div>
                ))}
              </div>
            ) : crunchism.categories ? (
              <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
                {crunchism.categories.map((cat: string) => (
                  <span key={cat} className="px-5 py-2.5 bg-crunch-card border border-crunch-border rounded-full text-white font-bold text-sm hover:border-crunch-red hover:text-crunch-red transition-all">
                    {cat}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ))}

      <section className="bg-crunch-dark py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-4">
            Everything You <span className="text-gradient">Need</span>
          </h2>
          <p className="text-crunch-muted text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            Premium equipment, expert trainers, and amenities designed to help you reach your goals.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {AMENITIES.map((amenity) => (
              <div
                key={amenity.label}
                className="card-hover bg-crunch-card border border-crunch-border rounded-xl p-4 sm:p-6 hover:border-crunch-yellow cursor-default"
              >
                <div className="text-2xl sm:text-3xl mb-3">{amenity.icon}</div>
                <h3 className="text-white font-bold text-sm sm:text-base mb-1">{amenity.label}</h3>
                <p className="text-crunch-muted text-xs sm:text-sm leading-relaxed">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-dark py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-4">
            Plans That <span className="text-gradient">Fit You</span>
          </h2>
          <p className="text-crunch-muted text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            Choose the membership that matches your fitness journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-crunch-card rounded-xl p-6 sm:p-8 border-2 card-hover ${
                  plan.featured
                    ? 'border-crunch-yellow glow-yellow'
                    : 'border-crunch-border hover:border-crunch-yellow/50'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-crunch-yellow text-crunch-black text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-black text-white mb-1">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-crunch-muted text-sm">/{plan.per}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.slice(0, 6).map((feat) => (
                    <li key={feat.name} className="flex items-start gap-2 text-sm text-crunch-muted">
                      <Check size={16} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                      <span>{feat.name}</span>
                    </li>
                  ))}
                  <li className="text-xs text-crunch-muted pt-1">+ more features</li>
                </ul>
                <Link
                  href="/membership"
                  className="block text-center font-bold py-3 px-6 rounded bg-crunch-red text-white hover:bg-red-600 transition-all text-sm"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-4">
            Classes Built to <span className="text-gradient">Move You</span>
          </h2>
          <p className="text-crunch-muted text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            From high-intensity to mind-body, find the class that fits your vibe.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {CLASSES.slice(0, 3).map((cls) => (
              <div
                key={cls.name}
                className="bg-crunch-card rounded-xl overflow-hidden border border-crunch-border card-hover"
              >
                <div className="h-2" style={{ background: cls.color }} />
                <div className="p-6">
                  <h3 className="text-lg font-black text-white mb-2">{cls.name}</h3>
                  <p className="text-sm text-crunch-muted mb-1">{cls.instructor}</p>
                  <p className="text-sm text-crunch-muted mb-1">{cls.schedule}</p>
                  <span className="inline-block text-xs font-bold px-2 py-1 rounded bg-crunch-dark text-crunch-yellow mt-2">
                    {cls.duration}
                  </span>
                  <p className="text-sm text-crunch-muted mt-3 leading-relaxed">{cls.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/classes"
              className="inline-block font-bold px-8 py-3 border-2 border-crunch-red text-crunch-red rounded hover:bg-crunch-red hover:text-white transition-all"
            >
              View All Classes
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-crunch-dark py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-4">
            What Our <span className="text-gradient">Members Say</span>
          </h2>
          <p className="text-crunch-muted text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            Real stories from real members of Crunch Tulsa Midtown.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-crunch-card border border-crunch-border rounded-xl p-6 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-crunch-muted text-xs">Member since {t.memberSince}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FFD700">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-white/80 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-dark py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              See Crunch in <span className="text-gradient">Action</span>
            </h2>
            <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
              Experience the energy, the community, and the #NoJudgments vibe.
            </p>
          </div>
          <div className="aspect-video rounded-xl overflow-hidden border border-crunch-border">
            <iframe
              src={`https://www.youtube.com/embed/${BRAND.videoId}`}
              width="100%"
              height="100%"
              style={{ minHeight: 400 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Crunch Fitness Experience"
            />
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              Our <span className="text-gradient">Facility</span>
            </h2>
            <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
              Premium equipment, clean spaces, and an atmosphere built for results.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BRAND.galleryImages.map((img) => (
              <div key={img.alt} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-crunch-border group">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-crunch-black/0 group-hover:bg-crunch-black/30 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-yellow py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-crunch-black mb-4">
            Ready to Start?
          </h2>
          <p className="text-xl text-crunch-black/70 font-semibold mb-8">
            First month free for new members.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/join"
              className="w-full sm:w-auto text-center font-bold px-8 py-3 bg-crunch-black text-crunch-yellow rounded hover:bg-crunch-dark transition-all"
            >
              Join Today
            </Link>
            <Link
              href="/free-trial"
              className="w-full sm:w-auto text-center font-bold px-8 py-3 border-2 border-crunch-black text-crunch-black rounded hover:bg-crunch-black hover:text-crunch-yellow transition-all"
            >
              Get Free Trial
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
            <div className="lg:w-1/2 bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
              <h3 className="text-xl font-black text-white mb-4">Visit Us Today</h3>
              <div className="space-y-3 mb-6">
                <p className="flex items-start gap-2 text-sm text-crunch-muted">
                  <MapPin size={16} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                  <span>{LOCATION.address}</span>
                </p>
                <p className="flex items-center gap-2 text-sm text-crunch-muted">
                  <MapPin size={16} className="text-crunch-yellow flex-shrink-0" />
                  <a href={`tel:${LOCATION.phone}`} className="hover:text-crunch-yellow transition-colors">{LOCATION.phone}</a>
                </p>
              </div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Hours</h4>
              <div className="space-y-2 mb-6">
                {LOCATION.hoursStructured.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-crunch-muted">{h.day}</span>
                    <span className="text-white/80">{h.hours}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SOCIALS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-crunch-yellow hover:text-yellow-400 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SOCIALS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-crunch-yellow hover:text-yellow-400 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 rounded-xl overflow-hidden border border-crunch-border min-h-[300px]">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(LOCATION.address)}&output=embed`}
                width="100%"
                height="100%"
                style={{ minHeight: 300 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Crunch Fitness Tulsa Midtown Location"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
