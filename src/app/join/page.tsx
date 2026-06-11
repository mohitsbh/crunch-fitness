'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, ChevronDown, CreditCard, Calendar, Shield } from 'lucide-react'
import { MEMBERSHIP_PLANS, FAQS, LINKS } from '@/lib/data'

export default function JoinPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>('PEAK')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const plan = MEMBERSHIP_PLANS.find((p) => p.name === selectedPlan) || MEMBERSHIP_PLANS[0]

  const handleContinue = () => {
    if (step === 1 && selectedPlan) setStep(2)
    else if (step === 2 && form.name && form.email) setStep(3)
  }

  const handleSubmit = () => {
    window.open(LINKS.join, '_blank', 'noopener noreferrer')
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            Join <span className="text-gradient">Crunch</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            Select your plan and get started today. No long-term contracts.
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-8 lg:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step >= s ? 'bg-crunch-red text-white' : 'bg-crunch-card text-crunch-muted border border-crunch-border'
                }`}>
                  {s}
                </div>
                <span className={`text-xs font-semibold hidden sm:block ${step >= s ? 'text-white' : 'text-crunch-muted'}`}>
                  {s === 1 ? 'Plan' : s === 2 ? 'Info' : 'Confirm'}
                </span>
                {s < 3 && <div className="w-8 sm:w-12 h-px bg-crunch-border" />}
              </div>
            ))}
          </div>

          {submitted ? (
            <div className="bg-crunch-card border border-crunch-yellow/30 rounded-xl p-8 sm:p-12 text-center max-w-lg mx-auto">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-black text-white mb-2">Welcome to Crunch!</h3>
              <p className="text-crunch-muted mb-2">
                You&apos;ve selected the <span className="text-crunch-yellow font-bold">{selectedPlan}</span> plan.
              </p>
              <p className="text-crunch-muted text-sm mb-6">
                You&apos;ll be redirected to complete your membership setup.
              </p>
              <Link
                href="/"
                className="inline-block font-bold px-6 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-8">
                    {MEMBERSHIP_PLANS.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => setSelectedPlan(p.name)}
                        className={`relative text-left bg-crunch-card rounded-xl p-5 sm:p-6 border-2 transition-all ${
                          selectedPlan === p.name
                            ? 'border-crunch-red glow-yellow'
                            : 'border-crunch-border hover:border-crunch-red/50'
                        }`}
                      >
                        {p.featured && (
                          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-crunch-red text-white text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider">
                            Most Popular
                          </div>
                        )}
                        <h3 className="text-lg font-black text-white mb-1">{p.name}</h3>
                        <div className="mb-3">
                          <span className="text-2xl font-black text-white">{p.price}</span>
                          <span className="text-crunch-muted text-xs">/{p.per}</span>
                        </div>
                        <ul className="space-y-1.5">
                          {p.features.slice(0, 4).map((f) => (
                            <li key={f.name} className="flex items-start gap-1.5 text-xs text-crunch-muted">
                              <Check size={12} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                              <span>{f.name}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    ))}
                  </div>
                  <div className="text-center">
                    <button
                      onClick={handleContinue}
                      className="font-bold px-10 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                    >
                      Continue with {selectedPlan}
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="max-w-lg mx-auto">
                  <div className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
                    <h3 className="text-lg font-black text-white mb-1">Your Information</h3>
                    <p className="text-sm text-crunch-muted mb-6">
                      Selected plan: <span className="text-crunch-yellow font-bold">{selectedPlan}</span>
                    </p>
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
                        <label className="block text-sm font-bold text-white/80 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                          placeholder="(539) 314-0130"
                        />
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => setStep(1)}
                          className="flex-1 font-bold py-3 px-6 border-2 border-crunch-border text-crunch-muted rounded hover:text-white hover:border-white/30 transition-all"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleContinue}
                          className="flex-1 font-bold py-3 px-6 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                        >
                          Continue
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="max-w-lg mx-auto">
                  <div className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
                    <h3 className="text-lg font-black text-white mb-1">Almost Done!</h3>
                    <p className="text-sm text-crunch-muted mb-6">Review your selection</p>

                    <div className="bg-crunch-black border border-crunch-border rounded-lg p-4 mb-6 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-crunch-muted">Plan</span>
                        <span className="text-white font-bold">{selectedPlan}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-crunch-muted">Price</span>
                        <span className="text-crunch-yellow font-bold">{plan.price}/{plan.per}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-crunch-muted">Name</span>
                        <span className="text-white">{form.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-crunch-muted">Email</span>
                        <span className="text-white">{form.email}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      className="w-full font-bold py-3 px-6 bg-crunch-red text-white rounded hover:bg-red-600 transition-all mb-3"
                    >
                      Complete Sign Up
                    </button>
                    <button
                      onClick={() => setStep(2)}
                      className="w-full font-bold py-3 px-6 border-2 border-crunch-border text-crunch-muted rounded hover:text-white hover:border-white/30 transition-all"
                    >
                      Back
                    </button>
                    <p className="text-xs text-crunch-muted text-center mt-4">
                      By joining, you agree to our{' '}
                      <a href={LINKS.terms} target="_blank" rel="noopener noreferrer" className="text-crunch-yellow hover:underline">Terms</a>
                      {' '}and{' '}
                      <a href={LINKS.privacy} target="_blank" rel="noopener noreferrer" className="text-crunch-yellow hover:underline">Privacy Policy</a>.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
