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
      aria-label={`Cuenta atrás para ${pluginName}`}
      className="mb-4 w-full rounded-2xl border border-[#e11d48]/40 bg-[#0a0a0c]/90 px-4 py-3 text-center backdrop-blur-md"
    >
      {timeLeft.finished ? (
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fb7185]">
          ¡{pluginName} ya está disponible!
        </p>
      ) : (
        <>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
            Falta
          </p>

          <div className="my-2 grid grid-cols-4 gap-1.5">
            {[
              { v: pad(timeLeft.days), u: 'D' },
              { v: pad(timeLeft.hours), u: 'H' },
              { v: pad(timeLeft.minutes), u: 'M' },
              { v: pad(timeLeft.seconds), u: 'S' },
            ].map((slot) => (
              <div
                key={slot.u}
                className="rounded-lg border border-white/10 bg-zinc-950/90 py-1.5"
              >
                <span className="block font-mono text-base font-bold leading-none text-white">
                  {slot.v}
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                  {slot.u}
                </span>
              </div>
            ))}
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fb7185]">
            para el lanzamiento de <span className="font-bold text-white">{pluginName}</span>
          </p>
        </>
      )}
    </section>
  )
}
