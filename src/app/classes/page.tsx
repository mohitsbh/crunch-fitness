'use client'

import { useState } from 'react'
import Image from 'next/image'
import { CLASSES, TRAINERS, WEEKLY_SCHEDULE, LINKS } from '@/lib/data'

const FILTERS = ['All', 'Cardio', 'Strength', 'Mind & Body'] as const

export default function ClassesPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const filtered = CLASSES.filter(
    (c) => activeFilter === 'All' || c.type === activeFilter
  )

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-crunch-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            Classes For <span className="text-gradient">Every Body</span>
          </h1>
          <p className="text-crunch-muted text-lg max-w-2xl mx-auto">
            From high-energy cardio to restorative yoga, find the class that moves you.
          </p>
        </div>
      </section>

      <section className="bg-crunch-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  activeFilter === f
                    ? 'bg-crunch-red text-white'
                    : 'bg-crunch-card text-crunch-muted border border-crunch-border hover:border-crunch-red hover:text-crunch-red'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((cls) => (
              <div
                key={cls.name}
                className="bg-crunch-card border border-crunch-border rounded-xl overflow-hidden card-hover"
              >
                <div className="h-2" style={{ background: cls.color }} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-black text-white">{cls.name}</h3>
                    <div className="flex gap-2">
                      <span className="text-xs font-bold px-2 py-1 rounded bg-crunch-dark text-crunch-yellow">
                        {cls.duration}
                      </span>
                      <span className="text-xs font-bold px-2 py-1 rounded bg-crunch-dark text-white/60">
                        {cls.level}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <Image
                      src={TRAINERS.find((t) => t.name === cls.instructor)?.avatar || 'https://i.pravatar.cc/300?img=60'}
                      alt={cls.instructor}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <span className="text-sm text-crunch-muted">{cls.instructor}</span>
                  </div>
                  <p className="text-sm text-crunch-muted mb-1">{cls.schedule}</p>
                  <p className="text-sm text-crunch-muted mb-4 leading-relaxed">{cls.description}</p>
                  <a
                    href={LINKS.classes}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-bold px-5 py-2 bg-crunch-red text-white rounded hover:bg-red-600 transition-all"
                  >
                    Book Class
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-crunch-black py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-center mb-4">
            Weekly <span className="text-gradient">Schedule</span>
          </h2>
          <p className="text-crunch-muted text-center mb-12">
            Plan your week and find the class that fits your schedule.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left text-sm font-black text-crunch-yellow px-3 py-3 border-b border-crunch-border">
                    Time
                  </th>
                  {DAYS.map((d) => (
                    <th
                      key={d}
                      className="text-center text-sm font-black text-crunch-yellow px-3 py-3 border-b border-crunch-border"
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEEKLY_SCHEDULE.map((row) => (
                  <tr key={row.time}>
                    <td className="text-sm font-bold text-white/80 px-3 py-3 border-b border-crunch-border whitespace-nowrap">
                      {row.time}
                    </td>
                    {DAYS.map((d) => {
                      const dayKey = d.toLowerCase() as keyof typeof row
                      const cell = row[dayKey] as string
                      return (
                        <td
                          key={d}
                          className={`text-center text-xs px-2 py-3 border-b border-crunch-border ${
                            cell ? 'text-crunch-yellow font-semibold' : 'text-crunch-muted'
                          }`}
                        >
                          {cell || '—'}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
