'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Dumbbell, Sparkles, Users, Shirt } from 'lucide-react'
import { LOCATION, LINKS } from '@/lib/data'

const TRIAL_BENEFITS = [
  { icon: Dumbbell, label: 'Full Gym Access', desc: 'All cardio, strength, and machine equipment' },
  { icon: Users, label: '1 Group Class', desc: 'Try any group fitness class free' },
  { icon: Sparkles, label: 'CrunchONE Kickoff', desc: 'Personalized session with a trainer' },
  { icon: Shirt, label: 'Locker Room Access', desc: 'Showers, lockers, and sauna included' },
]

export default function FreeTrialPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!form.name || !form.email) return
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            Try Crunch <span className="text-gradient">Free</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto mb-8">
            No commitment. No judgment. Just 7 days of full access to Crunch Fitness Tulsa Midtown.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Check size={16} className="text-crunch-yellow" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Check size={16} className="text-crunch-yellow" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Check size={16} className="text-crunch-yellow" />
              <span>All amenities included</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              {submitted ? (
                <div className="bg-crunch-card border border-crunch-yellow/30 rounded-xl p-8 text-center">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-2xl font-black text-white mb-2">You&apos;re In!</h3>
                  <p className="text-crunch-muted mb-4">
                    Welcome to Crunch Fitness Tulsa Midtown. Check your email for your free trial pass.
                  </p>
                  <Link
                    href="/"
                    className="inline-block font-bold px-6 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                  >
                    Back to Home
                  </Link>
                </div>
              ) : (
                <div className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
                  <h3 className="text-xl font-black text-white mb-6">Start Your Free Trial</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-white/80 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white/80 mb-2">Email</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white/80 mb-2">Phone (optional)</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                        placeholder="(539) 314-0130"
                      />
                    </div>
                    <button
                      onClick={handleSubmit}
                      className="w-full font-bold py-3 px-6 bg-crunch-red text-white rounded hover:bg-red-600 transition-all mt-2"
                    >
                      Start Free Trial
                    </button>
                    <p className="text-xs text-crunch-muted text-center">
                      By signing up, you agree to our{' '}
                      <a href={LINKS.terms} target="_blank" rel="noopener noreferrer" className="text-crunch-yellow hover:underline">Terms</a>
                      {' '}and{' '}
                      <a href={LINKS.privacy} target="_blank" rel="noopener noreferrer" className="text-crunch-yellow hover:underline">Privacy Policy</a>.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-black text-white mb-6">What You&apos;ll Get</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRIAL_BENEFITS.map((b) => {
                  const Icon = b.icon
                  return (
                    <div key={b.label} className="bg-crunch-card border border-crunch-border rounded-xl p-5 card-hover">
                      <Icon size={24} className="text-crunch-red mb-3" />
                      <h4 className="text-white font-bold text-sm mb-1">{b.label}</h4>
                      <p className="text-crunch-muted text-xs">{b.desc}</p>
                    </div>
                  )
                })}
              </div>
              <div className="mt-8 bg-crunch-card border border-crunch-border rounded-xl p-6">
                <h4 className="text-white font-bold mb-2">📍 Visit Us</h4>
                <p className="text-sm text-crunch-muted">{LOCATION.address}</p>
                <p className="text-sm text-crunch-muted mt-1">{LOCATION.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
