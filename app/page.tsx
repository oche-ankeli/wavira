'use client'

import MotionRuntime from '../components/MotionRuntime'
import { SiteFooter, SiteNav } from '../components/SiteChrome'
import { BrandMotion } from '../components/BrandMotion'
import ApproachSection from '../components/ApproachSection'
import WhatWeDoSection from '../components/WhatWeDoSection'
import WorkWithUsSection from '../components/WorkWithUsSection'

// The homepage journey, shown as an index in the hero. Keep in sync with the numbered section kickers.
const journey = [['01', 'The gap', '#gap'], ['02', 'What we do', '#platform'], ['03', 'How we work', '#approach'], ['04', 'Research', '#research'], ['05', 'Our ambition', '#global'], ['06', 'Work with us', '#work-with-us']]

const research = ['Low-resource speech', 'Multilingual AI', 'Agentic voice pipelines', 'Community-centered evaluation', 'Cultural, qualitative + quantitative metrics', 'Small + efficient deployment', 'Responsible AI']

export default function Home() {
  return <main>
    <MotionRuntime />
    <SiteNav />

    <section className="hero section-pad" id="top">
      <div className="hero-bg" /><div className="hero-copy reveal">
        <img className="hero-brand-icon" src="/assets/brand/wavira-icon.svg" alt="" aria-hidden="true" />
        <p className="eyebrow">Wavira — AI engineering + research</p>
        <h1>Engineering intelligence<br /><em>into the real world.</em></h1>
        <p className="lede">Wavira is an AI research and engineering company. We build our own products, like Sautra Voice for African languages, and help teams research, engineer, and evaluate AI that holds up in the real world.</p>
        <div className="actions"><a className="button button-lime" href="#platform">What we do <span className="arrow-icon" aria-hidden="true" /></a><a className="text-link" href="#work-with-us">Work with us <span className="arrow-icon" aria-hidden="true" /></a></div>
        <nav className="hero-index" aria-label="On this page">{journey.map(([n, label, href]) => <a key={href} href={href}><b>{n}</b>{label}</a>)}</nav>
      </div>
      <div className="hero-art"><img className="hero-image" src="/assets/images/hero/hero-woman.jpeg" alt="A human profile surrounded by flowing voice signals" /></div>
    </section>

    <section className="problem section-pad" id="gap"><div className="section-kicker"><b>01</b>The gap</div><div className="problem-grid" data-aos="fade-up"><h2>The real world<br /><em>is not a benchmark.</em></h2><div><p className="big-copy">AI systems have to work beyond the demo: across real users, complex environments, changing contexts, and the software people already rely on.</p><p className="muted">That takes more than an API call. It takes research, engineering, evaluation, and the discipline to build for what happens outside the lab.</p></div></div></section>

    <WhatWeDoSection />

    <ApproachSection />

    <section className="research section-pad" id="research"><div className="research-visual research-image-panel" data-aos="fade-right"><img src="/assets/images/home/wavira-engineering-team.jpg" alt="Two professionals collaborating on software code in a technology workspace" /><div className="research-image-overlay"><span>Wavira Research Lab</span><strong>Evidence before spectacle.</strong></div><div className="research-image-caption">Photo: Mizunokozuki / Pexels</div></div><div className="research-copy" data-aos="fade-left"><div className="section-kicker"><b>04</b>Wavira Research Lab</div><h2>Research that<br /><em>becomes capability.</em></h2><p>Our lab investigates applied AI, evaluation, African language technologies, and responsible systems—then turns useful findings into practical engineering work.</p><div className="research-list">{research.map(x => <span key={x}><i className="research-marker" aria-hidden="true" />{x}</span>)}</div><div className="evaluation-note"><span className="evaluation-label">Evaluation note</span><strong>Test the work people actually need.</strong><p>We design evaluations around real tasks, local languages, deployment conditions, and domain expertise—not just clean test sets. We also measure failure modes, cost, latency, and where a smaller model is enough.</p><div className="evaluation-metrics"><span>Real tasks</span><span>Local experts</span><span>Refreshed tests</span><span>Cost + latency</span></div></div><a className="research-lab-link" href="/research">Explore Wavira Research Lab <span className="arrow-icon" aria-hidden="true" /></a></div></section>

    <section className="global section-pad" id="global"><div className="global-copy" data-aos="fade-up"><div className="section-kicker"><b>05</b>Our ambition</div><h2>Built for many contexts.<br /><em>Designed for a wider world.</em></h2><p>Our work begins with real-world constraints, including multilingual and underserved environments, but the ambition is global: useful technology that travels.</p><a className="text-link" href="#work-with-us">Work with Wavira <span className="arrow-icon" aria-hidden="true" /></a></div><div className="global-art" data-aos="fade-left"><BrandMotion /><div className="network-caption"><span /> a distributed intelligence layer</div></div></section>

    <WorkWithUsSection />

    <section className="vision" id="vision"><div className="section-kicker">The vision</div><h2 data-aos="fade-up">More useful intelligence.<br />More capable products.<br /><em>A more connected world.</em></h2></section>

    <section className="contact section-pad" id="contact"><div className="contact-mark" aria-hidden="true"><span /><span /><span /></div><div className="section-kicker">Start a conversation</div><h2 data-aos="fade-up">Research, engineer,<br /><em>and build with us.</em></h2><p>Bring us a difficult AI problem, a research question, an engineering challenge, or an idea for a new product.</p><div className="actions"><a className="button button-lime" href="mailto:hello@wavira.ai">Work with us <span className="arrow-icon" aria-hidden="true" /></a><a className="button button-outline" href="/sautra">Explore Sautra Voice <span className="arrow-icon" aria-hidden="true" /></a></div></section>

    <SiteFooter />
  </main>
}
