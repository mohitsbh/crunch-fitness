'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Eye, EyeOff } from 'lucide-react'
import { BRAND, LINKS } from '@/lib/data'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  const handleLogin = () => {
    window.open(LINKS.memberLogin, '_blank', 'noopener noreferrer')
  }

  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-crunch-black pt-20 pb-16">
        <div className="w-full max-w-md mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <Link href="/">
              <Image
                src={BRAND.logo}
                alt="Crunch Fitness"
                width={140}
                height={47}
                className="h-10 w-auto mx-auto mb-6"
              />
            </Link>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
              Welcome Back
            </h1>
            <p className="text-crunch-muted text-sm">
              Log in to manage your Crunch membership
            </p>
          </div>

          <div className="bg-crunch-card border border-crunch-border rounded-xl p-6 sm:p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-white/80 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white/80 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-crunch-black border border-crunch-border rounded-lg px-4 py-3 pr-10 text-white text-sm focus:outline-none focus:border-crunch-red transition-colors"
                    placeholder="••••••••"
                  />
                  <button
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-crunch-muted hover:text-white transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button
                onClick={handleLogin}
                className="w-full font-bold py-3 px-6 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
              >
                Log In
              </button>
              <div className="text-center pt-2">
                <a
                  href={LINKS.memberLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-crunch-muted hover:text-crunch-yellow transition-colors"
                >
                  Forgot password?
                </a>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-crunch-muted">
              Don&apos;t have an account?{' '}
              <Link href="/join" className="text-crunch-yellow font-bold hover:underline">
                Join Now
              </Link>
            </p>
            <p className="text-xs text-crunch-muted mt-2">
              Or log in at{' '}
              <a href={LINKS.memberLogin} target="_blank" rel="noopener noreferrer" className="text-crunch-yellow hover:underline">
                members.crunch.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
