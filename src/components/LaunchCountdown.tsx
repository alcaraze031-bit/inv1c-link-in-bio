'use client'

import { useEffect, useState } from 'react'

interface LaunchCountdownProps {
  targetDate: string
  pluginName?: string
}

export function LaunchCountdown({
  targetDate,
  pluginName = 'TeamsPlugin',
}: LaunchCountdownProps) {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    finished: false,
  })

  useEffect(() => {
    setMounted(true)
    const target = new Date(targetDate).getTime()

    const tick = () => {
      const diff = target - Date.now()
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff / 3_600_000) % 24),
        minutes: Math.floor((diff / 60_000) % 60),
        seconds: Math.floor((diff / 1_000) % 60),
        finished: false,
      })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  if (!mounted) return null

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section
      aria-label={`${pluginName} launch countdown`}
      className="relative mb-5 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11]/85 p-4 text-center shadow-[0_0_30px_-10px_rgba(225,29,72,0.35)] backdrop-blur-xl"
    >
      {/* Subtle top crimson glow line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e11d48]/80 to-transparent" />

      {timeLeft.finished ? (
        <div className="py-1">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#fb7185]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#e11d48]" />
            Live Now
          </p>
          <p className="mt-1 text-sm font-bold tracking-wide text-white">
            {pluginName} is out now!
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e11d48] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e11d48]" />
            </span>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-400">
              Launching Soon · <span className="text-white">{pluginName}</span>
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { v: pad(timeLeft.days), u: 'Days' },
              { v: pad(timeLeft.hours), u: 'Hrs' },
              { v: pad(timeLeft.minutes), u: 'Min' },
              { v: pad(timeLeft.seconds), u: 'Sec' },
            ].map((slot) => (
              <div
                key={slot.u}
                className="flex flex-col items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] py-2.5 shadow-inner"
              >
                <span className="font-mono text-xl font-bold tabular-nums leading-none text-white">
                  {slot.v}
                </span>
                <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                  {slot.u}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-zinc-400">
            Until <span className="font-semibold text-[#fb7185]">{pluginName}</span> drops · Jan 10, 2027
          </p>
        </>
      )}
    </section>
  )
}
