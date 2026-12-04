'use client'

import { useEffect, useRef, useState } from 'react'

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string; note: string; source: string; href: string }

function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

function CountUp({ stat, run }: { stat: Stat; run: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(stat.value); return }
    let frame = 0
    const start = performance.now()
    const dur = 1800
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      setN(stat.value * (1 - Math.pow(1 - p, 4)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, stat.value])
  const shown = n.toLocaleString('en-US', { minimumFractionDigits: stat.decimals ?? 0, maximumFractionDigits: stat.decimals ?? 0 })
  return <>{stat.prefix}{shown}{stat.suffix}</>
}

/** Stat cards whose numbers count up the first time they scroll into view. */
export default function SautraStats({ stats }: { stats: Stat[] }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`svp-stats${seen ? ' is-seen' : ''}`}>
      {stats.map((s, i) => (
        <article className="svp-stat" key={s.label} style={{ ['--i' as string]: i }}>
          <strong aria-label={`${s.prefix ?? ''}${s.value.toLocaleString('en-US')}${s.suffix ?? ''}`}><CountUp stat={s} run={seen} /></strong>
          <h3>{s.label}</h3>
          <p>{s.note}</p>
          <a href={s.href} target="_blank" rel="noopener noreferrer">Source: {s.source}</a>
        </article>
      ))}
    </div>
  )
}
