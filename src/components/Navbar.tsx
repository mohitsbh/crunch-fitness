'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, BRAND } from '@/lib/data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-crunch-black/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex-shrink-0">
            <Image
              src={BRAND.logo}
              alt="Crunch Fitness"
              width={120}
              height={40}
              className="h-8 w-auto lg:h-10"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-white/80 hover:text-crunch-yellow transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-semibold text-white/80 hover:text-crunch-yellow transition-colors"
            >
              Login
            </Link>
            <Link
              href="/free-trial"
              className="text-sm font-bold px-4 py-2 border-2 border-crunch-red text-crunch-red rounded hover:bg-crunch-red hover:text-white transition-all"
            >
              Free Trial
            </Link>
            <Link
              href="/join"
              className="text-sm font-bold px-5 py-2 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
            >
              Join Now
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-crunch-black/98 backdrop-blur-md border-t border-crunch-border">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-base font-semibold text-white/80 hover:text-crunch-yellow transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-crunch-border space-y-3">
              <Link
                href="/login"
                className="block text-center text-sm font-semibold text-white/80 hover:text-crunch-yellow py-2"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/free-trial"
                className="block text-center text-sm font-bold px-4 py-2 border-2 border-crunch-red text-crunch-red rounded"
                onClick={() => setMobileOpen(false)}
              >
                Free Trial
              </Link>
              <Link
                href="/join"
                className="block text-center text-sm font-bold px-5 py-2 bg-crunch-red text-white rounded"
                onClick={() => setMobileOpen(false)}
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
