const CONTACT = 'hello@wavira.ai'

// Each path maps a visitor's starting point to one stage of the Wavira approach.
const paths = [
  {
    stage: 'Research',
    have: 'A research question',
    we: 'The Wavira Research Lab investigates it: framing the problem, reviewing data and literature, and running the experiments that answer it.',
    get: ['Clear findings', 'Testable next steps'],
    subject: 'A research question'
  },
  {
    stage: 'Engineer',
    have: 'An engineering challenge',
    we: 'We design and build the models, agents, pipelines, and infrastructure, sized to your real constraints on compute, latency, and cost.',
    get: ['Working systems', 'Deployable infrastructure'],
    subject: 'An engineering challenge'
  },
  {
    stage: 'Evaluate',
    have: 'An AI system to evaluate',
    we: 'We test it on the tasks, languages, and conditions that matter to you, with human evaluation and honest failure analysis.',
    get: ['Real-task benchmarks', 'Failure + cost analysis'],
    subject: 'An AI system to evaluate'
  },
  {
    stage: 'Build',
    have: 'An idea for a product',
    we: 'We help take it from prototype to product, using the same research-to-product practice behind Sautra Voice.',
    get: ['Prototypes', 'Products shaped by evidence'],
    subject: 'An idea for a product'
  }
]

const mailto = (subject: string) => `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}`

export default function WorkWithUsSection() {
  return (
    <section className="wwu section-pad" id="work-with-us">
      <div className="section-kicker"><b>06</b>Work with us</div>
      <div className="wwu-head" data-aos="fade-up">
        <h2>Bring us the problem.<br /><em>We’ll bring the practice.</em></h2>
        <p>Most work with Wavira starts from one of four places. Find yours to see what we do and what you get.</p>
      </div>

      <div className="wwu-table" role="list">
        <div className="wwu-row wwu-labels" aria-hidden="true"><span>If you have…</span><span>What we do</span><span>What you get</span><span /></div>
        {paths.map((p, i) => (
          <a className={`wwu-row stage-${i + 1}`} role="listitem" href={mailto(p.subject)} key={p.stage} data-aos="fade-up" data-aos-delay={i * 60}>
            <div className="wwu-have"><span className="wwu-stage">0{i + 1} · {p.stage}</span><h3>{p.have}</h3></div>
            <p className="wwu-we">{p.we}</p>
            <ul className="wwu-get" aria-label="What you get">{p.get.map(g => <li key={g}>{g}</li>)}</ul>
            <span className="wwu-cta">Start here <span className="arrow-icon" aria-hidden="true" /></span>
          </a>
        ))}
      </div>

      <div className="wwu-unsure" data-aos="fade-up">
        <figure>
          <img src="/assets/images/home/wavira-workshop.jpg" alt="African professionals learning and working on laptops in a workshop" loading="lazy" />
          <figcaption>Photo: Jep Gambardella / Pexels</figcaption>
        </figure>
        <div>
          <h3>Not sure where your problem fits?</h3>
          <p>That’s normal. Tell us what you’re trying to do and we’ll help you find the right place to start.</p>
          <a className="button button-lime" href={mailto('Starting a conversation')}>Start a conversation <span className="arrow-icon" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
