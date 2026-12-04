'use client'

import { useState, type FormEvent } from 'react'

// Set NEXT_PUBLIC_WAITLIST_ENDPOINT to any endpoint that accepts a JSON POST
// (Formspree, a Google Apps Script, your own API route, etc.).
// Until it is set, submitting opens a pre-filled email to the team instead.
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT
const FALLBACK_EMAIL = 'hello@wavira.ai'

type Status = 'idle' | 'sending' | 'done' | 'mailto' | 'error'

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>

    if (!ENDPOINT) {
      const body = [`Name: ${data.name || '-'}`, `Email: ${data.email}`, `I am: ${data.role || '-'}`, `Languages I need: ${data.languages || '-'}`].join('\n')
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent('Sautra Voice waitlist')}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, source: 'sautra-waitlist' }) })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done' || status === 'mailto') {
    const viaEmail = status === 'mailto'
    return (
      <div className="svp-form svp-form-done" role="status">
        <span className="svp-done-mark" aria-hidden="true"><i /><i /><i /></span>
        <h3>{viaEmail ? 'Almost there.' : 'You’re on the list.'}</h3>
        <p>{viaEmail
          ? <>Send the email we just opened to finish joining. If nothing opened, write to <a href={`mailto:${FALLBACK_EMAIL}?subject=Sautra%20Voice%20waitlist`}>{FALLBACK_EMAIL}</a>.</>
          : 'Thank you. We’ll be in touch as Sautra Voice opens up, starting with the people and languages who told us they need it.'}</p>
      </div>
    )
  }

  return (
    <form className="svp-form" onSubmit={onSubmit}>
      <div className="svp-field-row">
        <label className="svp-field"><span>Name</span><input name="name" autoComplete="name" placeholder="Your name" /></label>
        <label className="svp-field"><span>Email <b aria-hidden="true">*</b></span><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
      </div>
      <label className="svp-field">
        <span>I’m joining as</span>
        <select name="role" defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Developer or builder</option>
          <option>Researcher</option>
          <option>Organisation or business</option>
          <option>Language community member</option>
          <option>Just curious</option>
        </select>
      </label>
      <label className="svp-field"><span>Which languages do you need?</span><input name="languages" placeholder="e.g. Swahili, Yorùbá, Luganda" /></label>
      <button className="svp-submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Joining…' : 'Join the waitlist'} <span className="arrow-icon" aria-hidden="true" />
      </button>
      {status === 'error' && <p className="svp-form-error" role="alert">Something went wrong. Please try again, or email us at {FALLBACK_EMAIL}.</p>}
      <p className="svp-form-note">No spam. We’ll only write about Sautra Voice access and updates.</p>
    </form>
  )
}
