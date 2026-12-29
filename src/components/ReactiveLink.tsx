'use client'

import { useRef, useState } from 'react'

type ReactiveLinkVariant = 'social' | 'action' | 'featured'

type ReactiveLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  external?: boolean
  variant?: ReactiveLinkVariant
  indexLabel?: string
}

const VARIANT_STYLES: Record<ReactiveLinkVariant, string> = {
  social:
    'border-red-500/30 bg-neutral-950/75 hover:border-red-400/80 hover:bg-red-950/35 active:border-red-300 active:bg-red-950/55 shadow-[inset_3px_0_0_rgba(239,68,68,0.45)]',
  action:
    'border-red-500/45 bg-neutral-950/85 hover:border-red-400 hover:bg-red-950/45 active:border-red-300 active:bg-red-900/50 shadow-[0_0_20px_rgba(220,38,38,0.16),inset_4px_0_0_rgba(248,113,113,0.75)]',
  featured:
    'border-red-400/80 bg-gradient-to-r from-red-700/90 via-red-600/90 to-red-800/90 hover:border-red-200 active:scale-[0.985] shadow-[0_0_34px_rgba(220,38,38,0.45)]',
}

export default function ReactiveLink({
  href,
  children,
  className = '',
  external = true,
  variant = 'social',
  indexLabel,
}: ReactiveLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const gx = ((e.clientX - rect.left) / rect.width) * 100
    const gy = ((e.clientY - rect.top) / rect.height) * 100

    if (e.pointerType === 'touch') {
      setTilt({ rx: 0, ry: 0, gx, gy, active: true })
      return
    }

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 10,
      gx,
      gy,
      active: true,
    })
  }

  const onLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
  }

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onPointerMove={onMove}
      onPointerDown={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      className={`group relative overflow-hidden select-none rounded-xl border backdrop-blur-md transition-all duration-200 touch-manipulation active:scale-[0.985] ${VARIANT_STYLES[variant]} ${className}`}
      style={{
        transform:
          tilt.rx !== 0 || tilt.ry !== 0
            ? `perspective(720px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.008 : 1})`
            : undefined,
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(125px circle at ${tilt.gx}% ${tilt.gy}%, rgba(248, 113, 113, 0.22), transparent 72%)`,
        }}
      />
      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full group-active:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-red-300/20 to-transparent skew-x-[-22deg]" />
      <span className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-red-400/50 transition-colors group-hover:border-red-200" />
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-red-400/40 transition-colors group-hover:border-red-200" />

      <span className="relative z-10 flex items-center justify-between gap-3 w-full">
        {indexLabel && (
          <span className="font-mono text-[10px] tracking-widest text-red-300/65 group-hover:text-red-200">
            {indexLabel}
          </span>
        )}
        <span className="flex-1 flex items-center justify-center gap-2">
          {children}
        </span>
        <span className="font-mono text-xs text-red-300/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
          ↗
        </span>
      </span>
    </a>
  )
}
