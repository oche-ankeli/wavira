'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

type Stage = {
  title: string
  summary: string
  question: string
  detail: string
  outputs: string[]
}

const stages: Stage[] = [
  {
    title: 'Research',
    summary: 'Investigate difficult problems and emerging AI systems.',
    question: 'What is actually hard here?',
    detail: 'We start with the problem, not the model: the people, languages, constraints, and failure modes that decide whether a system will hold up outside the lab.',
    outputs: ['Problem framing', 'Data + literature review', 'Testable hypotheses']
  },
  {
    title: 'Engineer',
    summary: 'Design models, software, and intelligent infrastructure.',
    question: 'How do we make it work under real constraints?',
    detail: 'Efficient models, agents, and pipelines designed around compute, connectivity, latency, and cost, and around the software people already rely on.',
    outputs: ['Models + agents', 'Data pipelines', 'Deployable infrastructure']
  },
  {
    title: 'Evaluate',
    summary: 'Benchmark performance in the environments that matter.',
    question: 'Does it hold up where it counts?',
    detail: 'Real tasks, local experts, and refreshed tests, plus honest measures of failure modes, cost, latency, and where a smaller model is enough.',
    outputs: ['Real-task benchmarks', 'Human evaluation', 'Failure analysis']
  },
  {
    title: 'Build',
    summary: 'Turn technical insight into useful products and systems.',
    question: 'What should exist in the world?',
    detail: 'We ship what the evidence supports, then learn from real use. Every deployment raises new questions, and those send us back to research.',
    outputs: ['Products', 'Deployed systems', 'Field feedback']
  }
]

const STAGE_MS = 6500
const R = 78
const C = 2 * Math.PI * R
// Node positions on the loop, clockwise from the top.
const nodes = [[100, 22], [178, 100], [100, 178], [22, 100]]

export default function ApproachSection() {
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(false)
  const [userControlled, setUserControlled] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Only start cycling once the section is on screen, and never for reduced-motion users.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([entry]) => setAutoplay(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = autoplay && !userControlled

  const select = (index: number, focus = false) => {
    setUserControlled(true)
    setActive(index)
    if (focus) tabRefs.current[index]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: stages.length - 1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    select((keys[e.key] + stages.length) % stages.length, true)
  }

  const stage = stages[active]

  return (
    <section ref={sectionRef} id="approach" className={`approach section-pad${running ? ' is-running' : ''}`} style={{ ['--stage-ms' as string]: `${STAGE_MS}ms` }}>
      <div className="section-kicker"><b>03</b>How we work</div>
      <div className="approach-head" data-aos="fade-up">
        <div><h2>From research<br /><em>to useful systems.</em></h2></div>
        <div className="approach-aside">
          <p>One connected practice for moving from difficult questions to dependable technology.</p>
          <p className="approach-loop-note"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9" /><path d="M12.4 1.6v2.8H9.6" /></svg> Each stage feeds the next, and what we build feeds back into research.</p>
        </div>
      </div>

      <div className="approach-flow" data-aos="fade-up">
        <div className="approach-tabs" role="tablist" aria-label="The Wavira approach" onKeyDown={onKeyDown}>
          {stages.map((s, i) => (
            <button
              key={s.title}
              ref={el => { tabRefs.current[i] = el }}
              id={`approach-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="approach-panel"
              tabIndex={i === active ? 0 : -1}
              className={`approach-tab stage-${i + 1}${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
              onClick={() => select(i)}
            >
              <span className="approach-tab-bar" aria-hidden="true">
                <i key={i === active ? `run-${active}` : 'idle'} onAnimationEnd={() => setActive(a => (a + 1) % stages.length)} />
              </span>
              <span className="approach-tab-num">0{i + 1}</span>
              <span className="approach-tab-title">{s.title}</span>
              <span className="approach-tab-summary">{s.summary}</span>
            </button>
          ))}
        </div>

        <div className={`approach-panel stage-${active + 1}`} id="approach-panel" role="tabpanel" aria-labelledby={`approach-tab-${active}`}>
          <figure className="approach-cycle" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <circle className="approach-cycle-track" cx="100" cy="100" r={R} />
              <circle
                className="approach-cycle-progress"
                cx="100" cy="100" r={R}
                strokeDasharray={C}
                strokeDashoffset={C - (C / 4) * active}
                transform="rotate(-90 100 100)"
              />
              {nodes.map(([x, y], i) => (
                <g key={i} className={`approach-cycle-node stage-${i + 1}${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}>
                  <circle className="halo" cx={x} cy={y} r="11" />
                  <circle className="dot" cx={x} cy={y} r="5" />
                </g>
              ))}
            </svg>
            <img src="/assets/brand/wavira-icon.svg" alt="" />
            {stages.map((s, i) => <span key={s.title} className={`approach-cycle-label label-${i + 1}${i === active ? ' is-active' : ''}`}>{s.title}</span>)}
          </figure>

          <div className="approach-panel-copy" key={`copy-${active}`}>
            <span className="approach-panel-index">Stage 0{active + 1} <b>/ 0{stages.length}</b></span>
            <h3>{stage.question}</h3>
            <p>{stage.detail}</p>
          </div>

          <div className="approach-panel-outputs" key={`out-${active}`}>
            <span className="approach-panel-label">What comes out</span>
            <ul>{stage.outputs.map(o => <li key={o}>{o}</li>)}</ul>
            <button type="button" className="approach-next" onClick={() => select((active + 1) % stages.length)}>
              {active === stages.length - 1 ? 'Back to Research' : `Next: ${stages[active + 1].title}`} <span className="arrow-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
