'use client'

import { useEffect, useState } from 'react'

export type ThemeKey = 'speech' | 'translation' | 'bias'
export type Publication = {
  title: string
  authors: string[]
  venue: string
  year: number
  theme: ThemeKey
  summary: string
  href: string
}

const THEME_LABEL: Record<ThemeKey, string> = { speech: 'Speech recognition', translation: 'Translation', bias: 'Bias + evaluation' }

/** Filterable publication list. Theme cards elsewhere on the page link to #pub-<theme> to pre-select a filter. */
export default function Publications({ items, team }: { items: Publication[]; team: string[] }) {
  const [filter, setFilter] = useState<ThemeKey | 'all'>('all')

  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#pub-(speech|translation|bias)$/)
      if (m) setFilter(m[1] as ThemeKey)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const shown = filter === 'all' ? items : items.filter(p => p.theme === filter)
  const count = (k: ThemeKey) => items.filter(p => p.theme === k).length
  const tabs: [ThemeKey | 'all', string, number][] = [['all', 'All', items.length], ...(Object.keys(THEME_LABEL) as ThemeKey[]).map(k => [k, THEME_LABEL[k], count(k)] as [ThemeKey, string, number])]

  return (
    <div className="dp-pubs">
      <div className="dp-pub-filters" role="group" aria-label="Filter publications by theme">
        {tabs.map(([key, label, n]) => (
          <button key={key} type="button" aria-pressed={filter === key} className={filter === key ? 'is-active' : ''} onClick={() => setFilter(key)}>
            {label} <span>{n}</span>
          </button>
        ))}
      </div>

      <ol className="dp-pub-list">
        {shown.map(p => (
          <li key={p.href} className={`dp-pub theme-${p.theme}`}>
            <div className="dp-pub-meta"><b>{p.year}</b><span>{p.venue}</span></div>
            <div className="dp-pub-body">
              <span className="dp-pub-theme">{THEME_LABEL[p.theme]}</span>
              <h3><a href={p.href} target="_blank" rel="noopener noreferrer">{p.title}</a></h3>
              <p className="dp-pub-authors">
                {p.authors.map((a, i) => <span key={a}>{team.some(t => a.includes(t)) ? <b>{a}</b> : a}{i < p.authors.length - 1 ? ', ' : ''}</span>)}
              </p>
              <p className="dp-pub-summary">{p.summary}</p>
            </div>
            <a className="dp-pub-link" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Read paper: ${p.title}`}>Read paper <span aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ol>
    </div>
  )
}
