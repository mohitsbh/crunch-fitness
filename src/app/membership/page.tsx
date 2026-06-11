'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Minus, ChevronDown } from 'lucide-react'
import { MEMBERSHIP_PLANS, FAQS } from '@/lib/data'

export default function MembershipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            Choose Your <span className="text-gradient">Plan</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            No hidden fees. No contracts. Just the tools you need to crush your goals.
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-crunch-card rounded-xl border-2 overflow-hidden ${
                  plan.featured
                    ? 'border-crunch-yellow glow-yellow scale-[1.02] lg:scale-105 z-10'
                    : 'border-crunch-border'
                }`}
              >
                {plan.featured && (
                  <div className="bg-crunch-yellow text-crunch-black text-xs font-black px-4 py-1.5 text-center uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-black text-white">{plan.name}</h3>
                  <div className="mt-2 mb-1">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-crunch-muted text-sm">/{plan.per}</span>
                  </div>
                  <p className="text-sm text-crunch-muted mb-6">{plan.description}</p>
                  <Link
                    href="/join"
                    className={`block text-center font-bold py-3 px-6 rounded transition-all text-sm mb-6 ${
                      plan.featured
                        ? 'bg-crunch-red text-white hover:bg-red-600'
                        : 'border-2 border-crunch-red text-crunch-red hover:bg-crunch-red hover:text-white'
                    }`}
                  >
                    Get Started
                  </Link>
                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat.name} className="flex items-start gap-3 text-sm">
                        {feat.included ? (
                          <Check size={16} className="text-crunch-yellow mt-0.5 flex-shrink-0" />
                        ) : (
                          <Minus size={16} className="text-crunch-muted mt-0.5 flex-shrink-0" />
                        )}
                        <span className={feat.included ? 'text-white/80' : 'text-crunch-muted'}>
                          {feat.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-center mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-crunch-muted text-center mb-12">
            Everything you need to know about your Crunch membership.
          </p>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-crunch-card border border-crunch-border rounded-xl overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="text-white font-bold text-sm sm:text-base pr-4">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-crunch-yellow flex-shrink-0 transition-transform duration-200 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-sm text-crunch-muted leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-yellow py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-crunch-black mb-3">
            Still Unsure?
          </h2>
          <p className="text-lg text-crunch-black/70 font-semibold mb-6">
            Try it free for 7 days — no commitment, no judgment.
          </p>
          <Link
            href="/free-trial"
            className="inline-block font-bold px-8 py-3 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </>
  )
}
