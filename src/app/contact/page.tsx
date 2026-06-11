'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Building2, Newspaper, Briefcase, Shield } from 'lucide-react'
import { LOCATION, SOCIALS, LINKS } from '@/lib/data'

const CONTACT_CATEGORIES = [
  { icon: Building2, label: 'Contact the Gym' },
  { icon: Building2, label: 'Franchise Opportunities', href: LINKS.careers },
  { icon: Newspaper, label: 'Press & Media Inquiries', href: LINKS.careers },
  { icon: Briefcase, label: 'Careers', href: LINKS.careers },
  { icon: Shield, label: 'Corporate Memberships', href: LINKS.join },
  { icon: Shield, label: 'Privacy', href: LINKS.privacy },
] as const

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Contact the Gym')

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            We&apos;re Here <span className="text-gradient">For You</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            You ask. We answer. Let Crunch do some heavy lifting!
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {CONTACT_CATEGORIES.map((cat) => {
              const Icon = cat.icon
              if ('href' in cat && cat.href) {
                return (
                  <a
                    key={cat.label}
                    href={cat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-crunch-card border border-crunch-border rounded-full text-sm font-bold text-crunch-muted hover:border-crunch-red hover:text-crunch-red transition-all"
                  >
                    <Icon size={14} />
                    {cat.label}
                  </a>
                )
              }
              return (
                <button
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat.label
                      ? 'bg-crunch-red text-white'
                      : 'bg-crunch-card border border-crunch-border text-crunch-muted hover:border-crunch-red hover:text-crunch-red'
                  }`}
                >
                  <Icon size={14} />
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              {submitted ? (
                <div className="bg-crunch-card border border-crunch-yellow/30 rounded-xl p-8 text-center">
                  <div className="text-4xl mb-3">✓</div>
                  <h3 className="text-xl font-black text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-crunch-muted">
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-2">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-crunch-card border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-yellow transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-2">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-crunch-card border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-yellow transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-2">Phone (optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-crunch-card border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-yellow transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-2">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="w-full bg-crunch-card border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-yellow transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center gap-2 w-full font-bold py-3 px-6 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </div>
              )}
            </div>

            <div className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
              <h3 className="text-xl font-black text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/80 font-semibold">Address</p>
                    <p className="text-sm text-crunch-muted">{LOCATION.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/80 font-semibold">Phone</p>
                    <a
                      href={`tel:${LOCATION.phone}`}
                      className="text-sm text-crunch-muted hover:text-crunch-yellow transition-colors"
                    >
                      {LOCATION.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/80 font-semibold">Email</p>
                    <a
                      href={`mailto:${LOCATION.email}`}
                      className="text-sm text-crunch-muted hover:text-crunch-yellow transition-colors"
                    >
                      {LOCATION.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/80 font-semibold">Hours</p>
                    {LOCATION.hoursStructured.map((h) => (
                      <p key={h.day} className="text-sm text-crunch-muted">
                        {h.day}: {h.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-crunch-border">
                <p className="text-sm text-white/80 font-semibold mb-3">Follow Us</p>
                <div className="flex items-center gap-4">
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
            </div>
          </div>
        </div>
      </section>

      <section className="bg-crunch-black">
        <div className="w-full h-[400px]">
          <iframe
            src={`https://www.google.com/maps?q=${encodeURIComponent(LOCATION.address)}&output=embed`}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Crunch Fitness Tulsa Midtown Location"
          />
        </div>
      </section>
    </>
  )
}
