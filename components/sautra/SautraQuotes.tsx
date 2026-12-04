'use client'

import { useEffect, useState } from 'react'

export type Quote = { text: string; name: string; role: string; cite: string }

const ROTATE_MS = 9000

/** Rotating quotes with a timed progress line; pauses on hover/focus, never auto-rotates for reduced motion. */
export default function SautraQuotes({ quotes }: { quotes: Quote[] }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(false)

  useEffect(() => { setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])

  const q = quotes[active]
  return (
    <div className={`svp-quotes${auto ? ' is-auto' : ''}`} style={{ ['--rotate-ms' as string]: `${ROTATE_MS}ms` }}>
      <span className="svp-quote-mark" aria-hidden="true">“</span>
      <figure className="svp-quote" key={active} aria-live={auto ? 'off' : 'polite'}>
        <blockquote><p>{q.text}</p></blockquote>
        <figcaption><b>{q.name}</b><span>{q.role}</span><cite>{q.cite}</cite></figcaption>
      </figure>
      <div className="svp-quote-nav" role="group" aria-label="Choose a quote">
        {quotes.map((x, i) => (
          <button
            key={x.name + i}
            type="button"
            aria-label={`Quote ${i + 1}: ${x.name}`}
            aria-pressed={i === active}
            className={i === active ? 'is-active' : ''}
            onClick={() => { setActive(i); setAuto(false) }}
          >
            <i key={i === active ? `on-${active}` : 'off'} onAnimationEnd={() => setActive(a => (a + 1) % quotes.length)} />
            <span>{x.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
