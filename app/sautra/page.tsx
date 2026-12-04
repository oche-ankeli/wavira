import type { Metadata } from 'next'
import MotionRuntime from '../../components/MotionRuntime'
import { SiteFooter, SiteNav } from '../../components/SiteChrome'
import SautraShowcase from '../../components/SautraShowcase'
import SautraStats, { type Stat } from '../../components/sautra/SautraStats'
import SautraQuotes, { type Quote } from '../../components/sautra/SautraQuotes'
import WaitlistForm from '../../components/sautra/WaitlistForm'
import './sautra.css'

export const metadata: Metadata = {
  title: 'Sautra Voice — Speech intelligence for every voice, built for African languages first',
  description: 'Sautra Voice is Wavira’s speech intelligence product for African languages and other underserved linguistic environments. Join the waitlist.',
  icons: { icon: '/assets/brand/sautra/sautra-app-icon-violet.png' }
}

// Greetings shown in the hero marquee. `lang` is the BCP-47 tag so screen readers pronounce them correctly.
const greetings = [
  ['Habari', 'Kiswahili', 'sw'], ['Báwo ni', 'Yorùbá', 'yo'], ['Sannu', 'Hausa', 'ha'], ['Ndewo', 'Igbo', 'ig'],
  ['ሰላም', 'Amharic', 'am'], ['Sawubona', 'isiZulu', 'zu'], ['Akwaaba', 'Twi', 'tw'], ['Nanga def', 'Wolof', 'wo'],
  ['Oli otya', 'Luganda', 'lg'], ['Muraho', 'Kinyarwanda', 'rw'], ['Mhoro', 'Shona', 'sn'], ['Mbote', 'Lingála', 'ln'],
  ['Akkam', 'Afaan Oromoo', 'om'], ['Dumela', 'Sesotho', 'st'], ['Molo', 'isiXhosa', 'xh'], ['Manao ahoana', 'Malagasy', 'mg']
]

const stats: Stat[] = [
  { value: 2000, suffix: '+', label: 'living languages in Africa', note: 'Ethnologue lists 2,167, more than a quarter of all the world’s living languages.', source: 'Ethnologue', href: 'https://www.ethnologue.com/region/Africa/' },
  { value: 1.5, decimals: 1, suffix: 'B', label: 'people across the continent', note: 'Africa’s population has passed 1.5 billion, and it is still growing.', source: 'UN Economic Commission for Africa (2024)', href: 'https://www.thestar.com.my/news/world/2024/07/14/strong-efforts-required-to-release-demographic-dividend-as-africa039s-population-crosses-15-bln-uneca' },
  { value: 19, prefix: '~', label: 'median age', note: 'The youngest continent: a generation that will build with, and expect, technology in its own languages.', source: 'UN World Population Prospects 2024, via Pew Research', href: 'https://www.pewresearch.org/short-reads/2026/05/19/5-facts-about-africas-population-growth/' },
  { value: 31, suffix: '%', label: 'of adults can’t read or write', note: 'Around 1 in 3 adults in sub-Saharan Africa. For them, speech is the interface that actually works.', source: 'UNESCO Institute for Statistics, via World Bank (2024)', href: 'https://data.worldbank.org/indicator/SE.ADT.LITR.ZS?locations=ZG' }
]

const commitments = [
  ['Speech as it is actually spoken', 'Accents, dialects, code-switching between languages mid-sentence, and the noise of real streets, markets, and clinics.'],
  ['Communities shape the data', 'Native speakers and local experts guide what we collect, how we label it, and what counts as quality or harm.'],
  ['Evaluated where it will be used', 'Real tasks and human judgement in each language, not just clean test sets built somewhere else.'],
  ['Small enough to reach people', 'Efficient models designed for low bandwidth and limited compute, so quality doesn’t depend on a data centre nearby.'],
  ['Voice where text falls short', 'For people who would rather speak than type, read, or switch into a language that isn’t theirs.']
]

const quotes: Quote[] = [
  { text: 'Language carries culture, and culture carries, particularly through orature and literature, the entire body of values by which we perceive ourselves and our place in the world.', name: 'Ngũgĩ wa Thiong’o', role: 'Kenyan novelist and scholar', cite: 'Decolonising the Mind, 1986' },
  { text: 'Among the Igbo the art of conversation is regarded very highly, and proverbs are the palm-oil with which words are eaten.', name: 'Chinua Achebe', role: 'Nigerian novelist', cite: 'Things Fall Apart, 1958' },
  { text: 'In Africa, when an old man dies, a library burns.', name: 'Amadou Hampâté Bâ', role: 'Malian writer and ethnologist', cite: 'Addressing UNESCO, 1960s (widely quoted form)' },
  { text: 'Until the lions have their own historians, the history of the hunt will always glorify the hunter.', name: 'Chinua Achebe', role: 'Citing an African proverb', cite: 'The Paris Review, 1994' }
]

const applications = [
  ['Health', 'Triage and referral support.', 'A caller explains a concern in their own language.'],
  ['Education', 'Learning and teacher support.', 'A learner asks a question by voice.'],
  ['Public services', 'Service and information access.', 'A resident asks what to do next.'],
  ['Field operations', 'Frontline workflows and support.', 'A worker records or retrieves information hands-free.']
]

const Arrow = () => <span className="arrow-icon" aria-hidden="true" />

export default function SautraPage() {
  return <main className="svp">
    <MotionRuntime />
    <SiteNav />

    {/* 1 — Hero */}
    <section className="svp-hero section-pad">
      <div className="svp-hero-glow" aria-hidden="true" />
      <div className="svp-hero-copy" data-aos="fade-up">
        <p className="svp-eyebrow"><img src="/assets/brand/sautra/sautra-symbol-violet.svg" alt="" />Sautra Voice <span>by Wavira</span></p>
        <h1>Speech intelligence<br /><em>for every voice.</em></h1>
        <p className="svp-lede">Voice AI built in Africa, for African languages first. Sautra Voice listens to people the way they actually speak: in their own languages, accents, and everyday mix of both.</p>
        <div className="svp-actions">
          <a className="svp-btn svp-btn-lime" href="#waitlist">Join the waitlist <Arrow /></a>
          <a className="svp-btn svp-btn-ghost" href="#product">See what it does <Arrow /></a>
        </div>
        <p className="svp-hero-note"><i aria-hidden="true" />Early access is opening in stages. Join now to be first in line.</p>
      </div>

      <div className="svp-emblem" aria-hidden="true">
        <span className="svp-ring r1" /><span className="svp-ring r2" /><span className="svp-ring r3" /><span className="svp-ring r4" />
        <svg className="svp-orbit" viewBox="0 0 400 400"><circle cx="200" cy="200" r="182" /></svg>
        <div className="svp-emblem-core"><img src="/assets/brand/sautra/sautra-symbol-violet.svg" alt="" /></div>
        <span className="svp-chip c1" lang="sw">Habari</span>
        <span className="svp-chip c2" lang="yo">Báwo ni</span>
        <span className="svp-chip c3" lang="zu">Sawubona</span>
        <span className="svp-chip c4" lang="am">ሰላም</span>
        <div className="svp-emblem-wave">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * -0.17}s` }} />)}</div>
      </div>
    </section>

    {/* Greeting marquee */}
    <div className="svp-marquee" aria-label="Greetings in some of Africa’s languages">
      <div className="svp-marquee-track">
        {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 || undefined}>{greetings.map(([word, name, lang]) => <li key={name}><b lang={lang}>{word}</b><span>{name}</span></li>)}</ul>)}
      </div>
    </div>

    {/* 2 — Why Africa first */}
    <section className="svp-why section-pad">
      <div className="svp-split" data-aos="fade-up">
        <div><p className="svp-kicker">Why Africa first</p><h2>Africa speaks.<br /><em>Most AI isn’t listening.</em></h2></div>
        <p>Only a very small number of the world’s 7,000+ languages are represented in today’s language technologies, and most African languages are among those left out. We think the next billion voice users deserve better than a translation layer.</p>
      </div>
      <SautraStats stats={stats} />
      <p className="svp-footnote">On language coverage: Joshi et al., <a href="https://aclanthology.org/2020.acl-main.560" target="_blank" rel="noopener noreferrer">“The State and Fate of Linguistic Diversity and Inclusion in the NLP World”</a>, ACL 2020.</p>
    </section>

    {/* 3 — What we're doing */}
    <section className="svp-commit section-pad">
      <div className="svp-split" data-aos="fade-up">
        <div><p className="svp-kicker">What we’re doing for African languages</p><h2>Built with the people<br /><em>who speak them.</em></h2></div>
        <p>Sautra Voice is not an English system with African languages bolted on. Every model starts from how people really speak, and is judged by the people who will use it.</p>
      </div>
      <ol className="svp-commit-list">
        {commitments.map(([title, desc], i) => (
          <li key={title} data-aos="fade-up" data-aos-delay={i * 70}>
            <span className="svp-commit-num">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="svp-commit-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </li>
        ))}
      </ol>
    </section>

    {/* 4 — Product */}
    <section className="sv-product section-pad" id="product">
      <div className="sv-product-head" data-aos="fade-up">
        <div><p className="svp-kicker">The product</p><h2>Listen. Understand.<br /><em>Respond.</em></h2></div>
        <p>Four capabilities in one voice platform: ASR, text-to-speech, speech-to-speech, and conversational agents, designed to move from research into tools people can use.</p>
      </div>
      <SautraShowcase />
    </section>

    {/* 5 — Quotes */}
    <section className="svp-voices section-pad">
      <p className="svp-kicker" data-aos="fade-up">Voices that guide us</p>
      <SautraQuotes quotes={quotes} />
    </section>

    {/* 6 — In practice */}
    <section className="svp-uses section-pad">
      <div className="svp-split" data-aos="fade-up">
        <div><p className="svp-kicker">Sautra Voice in practice</p><h2>Voice that<br /><em>closes a gap.</em></h2></div>
        <p>We focus on workflows where speech is the natural interface, and where working in a local language can change who gets access to help.</p>
      </div>
      <div className="svp-uses-grid">
        {applications.map(([name, use, scenario], i) => (
          <article className="svp-use" key={name} data-aos="fade-up" data-aos-delay={i * 70}>
            <span className="svp-use-num">0{i + 1}</span>
            <h3>{name}</h3>
            <p className="svp-use-what">{use}</p>
            <div className="svp-use-scene"><span className="svp-use-bubble" aria-hidden="true"><i /><i /><i /></span><p>{scenario}</p></div>
          </article>
        ))}
      </div>
    </section>

    {/* 7 — Waitlist */}
    <section className="svp-waitlist section-pad" id="waitlist">
      <div className="svp-waitlist-glow" aria-hidden="true" />
      <div className="svp-waitlist-copy" data-aos="fade-up">
        <p className="svp-kicker">Join the waitlist</p>
        <h2>Be first to build<br /><em>with Sautra Voice.</em></h2>
        <p>We’re opening access in stages to developers, researchers, organisations, and language communities. Tell us who you are and which languages you need, and help decide what we build next.</p>
        <ul className="svp-perks">
          <li>Early access to Sautra Voice models and tools</li>
          <li>A say in which languages and use cases come next</li>
          <li>Updates from the Wavira Research Lab</li>
        </ul>
      </div>
      <div data-aos="fade-up" data-aos-delay="100"><WaitlistForm /></div>
    </section>

    <SiteFooter />
  </main>
}
