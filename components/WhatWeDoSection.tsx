type Practice = { name: string; desc: string; tags: string[]; sautra?: boolean }

const practices: Practice[] = [
  { name: 'AI Engineering', desc: 'Efficient models, agents, and applied machine learning, built to run where they are needed.', tags: ['Efficient models', 'Agents', 'Applied ML'] },
  { name: 'Evaluation + Benchmarking', desc: 'Real-task benchmarks and human evaluation that show how systems behave before they ship.', tags: ['Real-task benchmarks', 'Human evaluation', 'Responsible AI'] },
  { name: 'African Language Technology', desc: 'Multilingual, low-resource, and speech systems for languages most AI leaves behind.', tags: ['Multilingual', 'Low-resource', 'Speech'], sautra: true },
  { name: 'Proprietary Products', desc: 'Our own tools, models, and technology initiatives, shaped by research and real use.', tags: ['Tools', 'Models', 'Initiatives'], sautra: true }
]

const capabilities = ['ASR', 'TTS', 'Speech-to-speech', 'Voice agents']


export default function WhatWeDoSection() {
  return (
    <section className="platform section-pad" id="platform">
      <div className="section-kicker"><b>02</b>What we do</div>
      <div className="platform-head" data-aos="fade-up">
        <h2>Research-driven AI<br /><em>for the real world.</em></h2>
        <p>Wavira brings AI engineering, rigorous evaluation, African language technologies, and proprietary products together under one technical practice.</p>
      </div>

      <div className="wwd-practices" data-aos="fade-up">
        {practices.map((p, i) => (
          <article className={`wwd-practice${p.sautra ? ' is-sautra' : ''}`} key={p.name}>
            <span className="wwd-practice-num">0{i + 1}</span>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <ul className="wwd-tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
            {p.sautra && <a className="wwd-practice-link" href="#sautra-voice">Powers Sautra Voice <span aria-hidden="true">↓</span></a>}
          </article>
        ))}
      </div>

      <div className="wwd-bridge" aria-hidden="true"><span /><b>Where it comes together</b><span /></div>

      <a className="sv-intro" id="sautra-voice" href="/sautra" data-aos="fade-up">
        <div className="sv-intro-brand">
          <img src="/assets/brand/sautra/sautra-symbol-violet.svg" alt="" />
          <div><span>Our voice product</span><strong>Sautra Voice</strong></div>
        </div>
        <div className="sv-intro-copy">
          <h3>Speech intelligence <em>for every voice.</em></h3>
          <p>Speech technology for African languages and other underserved linguistic environments.</p>
          <ul aria-label="Capabilities">{capabilities.map(c => <li key={c}>{c}</li>)}</ul>
        </div>
        <span className="sv-intro-cta">Explore Sautra Voice <span className="arrow-icon" aria-hidden="true" /></span>
      </a>
    </section>
  )
}
