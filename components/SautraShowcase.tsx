'use client'

import { useState, type KeyboardEvent } from 'react'

const steps = [
  { name: 'Listen', desc: 'Capture speech across accents, noise, and mixed languages.' },
  { name: 'Understand', desc: 'Turn speech into meaning: text, intent, and context.' },
  { name: 'Respond', desc: 'Answer in natural speech, in the listener’s language.' }
]

type System = { code: string; name: string; desc: string; input: string; output: string; steps: number[] }

const systems: System[] = [
  { code: 'ASR', name: 'Speech recognition', desc: 'Understand local speech, accents, and code-switching.', input: 'Speech', output: 'Text', steps: [0, 1] },
  { code: 'TTS', name: 'Text-to-speech', desc: 'Generate natural, expressive speech across languages.', input: 'Text', output: 'Speech', steps: [2] },
  { code: 'S2S', name: 'Speech-to-speech', desc: 'Carry meaning across languages without losing context.', input: 'Speech · one language', output: 'Speech · another', steps: [0, 1, 2] },
  { code: 'Conversational', name: 'Voice agents', desc: 'Build voice agents for practical workflows.', input: 'A spoken request', output: 'A spoken answer or action', steps: [0, 1, 2] }
]

// Deterministic bar heights so server and client render identically.
const bars = Array.from({ length: 56 }, (_, i) => Math.round(26 + 70 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))))

/** Interactive Sautra Voice capability explorer: pick a system, see what it takes in, puts out, and which stages it uses. */
export default function SautraShowcase() {
  const [active, setActive] = useState(0)
  const system = systems[active]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: systems.length - 1 }
    if (!(e.key in next)) return
    e.preventDefault()
    const i = (next[e.key] + systems.length) % systems.length
    setActive(i)
    document.getElementById(`sv-system-${i}`)?.focus()
  }

  return (
    <div className="sv-show" data-aos="fade-up">
      <div className="sv-show-copy">
        <div className="sv-show-brand">
          <img src="/assets/brand/sautra/sautra-symbol-violet.svg" alt="" />
          <div><span>Four capabilities</span><strong>One voice platform</strong></div>
        </div>
        <span className="sv-show-label" id="sv-systems-label">Choose a capability</span>
        <div className="sv-systems sv-systems-list" role="tablist" aria-orientation="vertical" aria-labelledby="sv-systems-label" onKeyDown={onKeyDown}>
          {systems.map((s, i) => (
            <button
              key={s.code}
              id={`sv-system-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="sv-console"
              tabIndex={i === active ? 0 : -1}
              className={`sv-system${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <b>{s.code}</b><span>{s.name}</span><i className="arrow-icon" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="sv-show-actions">
          <a className="button sv-button" href="mailto:hello@wavira.ai">Partner with Sautra Voice <span className="arrow-icon" aria-hidden="true" /></a>
        </div>
      </div>

      <div className="sv-console" id="sv-console" role="tabpanel" aria-labelledby={`sv-system-${active}`}>
        <div className="sv-console-top">
          <span className="sv-console-live"><i />Sautra Voice</span>
          <span>{system.code} · {system.name}</span>
        </div>

        <div className="sv-wave" aria-hidden="true">
          {bars.map((h, i) => <i key={i} style={{ ['--h' as string]: `${h}%`, animationDelay: `${(i % 10) * -0.13}s` }} />)}
        </div>

        <div className="sv-io" key={`io-${active}`}>
          <div><span>In</span><b>{system.input}</b></div>
          <i className="arrow-icon" aria-hidden="true" />
          <div><span>Out</span><b>{system.output}</b></div>
        </div>

        <ol className="sv-steps">
          {steps.map((s, i) => {
            const on = system.steps.includes(i)
            return (
              <li key={s.name} className={on ? 'is-on' : ''}>
                <span className="sv-step-dot" aria-hidden="true" />
                <b>{s.name}</b>
                <p>{s.desc}</p>
                <span className="visually-hidden">{on ? ' (used)' : ' (not used)'}</span>
              </li>
            )
          })}
        </ol>

        <p className="sv-console-desc" key={`d-${active}`}>{system.desc}</p>
      </div>
    </div>
  )
}
