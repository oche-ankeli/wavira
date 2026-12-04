import type { Metadata } from "next";
import MotionRuntime from "../../components/MotionRuntime";
import { SiteFooter, SiteNav } from "../../components/SiteChrome";
import Publications, {
  type Publication,
} from "../../components/research/Publications";
import "../detail-pages.css";

export const metadata: Metadata = {
  title:
    "Wavira Research Lab — Speech, translation, and evaluation for African languages",
  description:
    "The Wavira Research Lab studies how AI performs in African languages and low-resource settings: speech recognition, translation, and bias evaluation.",
};

// Team members' surnames, used to highlight them in author lists.
const TEAM = ["Ankeli", "Babalola"];

// Every link and figure below was checked against the paper's arXiv or ACL Anthology page (December 2026).
const publications: Publication[] = [
  {
    title:
      "Tone Generation in an Unsupported Language: Evaluating English-to-Limbum Translation with NLLB-200",
    authors: ["Samuel Babalola", "Oche David Ankeli", "Samiratu Ntohsi"],
    venue: "arXiv preprint",
    year: 2026,
    theme: "translation",
    summary:
      "Can a translation model learn to write tone in a language it never saw? Standard metrics barely notice tone errors: removing every tone mark changes chrF++ by just 1.9 points.",
    href: "https://arxiv.org/abs/2611.35646",
  },
  {
    title:
      "Text-Only Domain Adaptation for Low-Resource Medical ASR: Shallow Fusion and Density Ratio Rescoring for Hausa",
    authors: [
      "Oche David Ankeli",
      "Hassan Adelani Luqman",
      "Theodora Ngozi Egbunike",
      "Joshua Gottschalk",
      "Bonaventure F. P. Dossou",
    ],
    venue: "arXiv preprint",
    year: 2026,
    theme: "speech",
    summary:
      "Lightweight, text-only language-model fusion cut Hausa medical speech-recognition word error rate from 29.56% to about 23.3%, without collecting new domain-specific speech.",
    href: "https://arxiv.org/abs/2611.05744",
  },
  {
    title:
      "Embedding Initialization for Unseen Low-resource Languages in Multilingual NMT: A Case Study on Limbum-English Translation",
    authors: [
      "Samiratu Ntohsi",
      "Neza David Tuyishimire",
      "Anesu Kafesu",
      "Marvin Ogore",
      "Samuel Oluwajunwonlo Babalola",
      "Oche Ankeli",
    ],
    venue: "arXiv preprint",
    year: 2026,
    theme: "translation",
    summary:
      "A principled way to start a new language in NLLB-200. Fine-tuning lifted Limbum-to-English chrF2++ from 12.5 (zero-shot) to over 46, though no system yet preserves tonal diacritics.",
    href: "https://arxiv.org/abs/2608.07629",
  },
  {
    title:
      "AfriStereo: A Culturally Grounded Dataset for Evaluating Stereotypical Bias in Large Language Models",
    authors: [
      "Yann Le Beux",
      "Oluchi Audu",
      "Oche David Ankeli",
      "Dhananjay Balakrishnan",
      "Melissah Weya",
      "Marie Daniella Ralaiarinosy",
      "Ignatius Ezeani",
    ],
    venue: "LREC 2026",
    year: 2026,
    theme: "bias",
    summary:
      "An open-source dataset of 1,163 stereotypes gathered with communities in Senegal, Kenya, and Nigeria. Nine of eleven models tested showed statistically significant bias.",
    href: "https://aclanthology.org/2026.lrec-1.18/",
  },
  {
    title:
      "Enhancing Automatic Speech Recognition Models for Maternal and Reproductive Health: Fine-Tuning and Real-World Evaluation in Wolof",
    authors: [
      "Ertony Basilwango",
      "Yann Le Beux",
      "Oche David Ankeli",
      "Pierre Herve Berdys",
      "Dhananjay Balakrishnan",
    ],
    venue: "AfricaNLP 2026",
    year: 2026,
    theme: "speech",
    summary:
      "Domain fine-tuning halved word error rate on curated Wolof maternal-health speech (46.5% to 23.2%), but performance dropped on real community recordings, which is why we test in the field.",
    href: "https://aclanthology.org/2026.africanlp-main.27/",
  },
];

const themes = [
  {
    key: "speech",
    n: "01",
    title: "Speech recognition for low-resource languages",
    desc: "Making ASR work for specialised vocabularies, such as health, in languages with little speech data.",
    finding: "29.56% → 23.3%",
    findingLabel:
      "Hausa medical ASR word error rate, with text-only adaptation",
    langs: ["Hausa", "Wolof"],
  },
  {
    key: "translation",
    n: "02",
    title: "Translation for languages models have never seen",
    desc: "Extending multilingual models to unsupported languages, including the tone that carries meaning.",
    finding: "12.5 → 47.3",
    findingLabel: "Limbum-to-English chrF2++ after fine-tuning NLLB-200",
    langs: ["Limbum"],
  },
  {
    key: "bias",
    n: "03",
    title: "Bias + cultural evaluation",
    desc: "Measuring whether models reproduce stereotypes that matter in African contexts, with the communities who hold them.",
    finding: "9 of 11",
    findingLabel: "LLMs showed statistically significant stereotypical bias",
    langs: ["Senegal", "Kenya", "Nigeria"],
  },
];

const method = [
  [
    "Start with the task",
    "Define the decision, workflow, or interaction that matters.",
    "Hausa ASR was tested on 25 physician-reviewed medical prompts, read by speakers from six northern Nigerian states.",
  ],
  [
    "Bring in expertise",
    "Use community and domain knowledge to shape the test.",
    "In our Limbum work, a native speaker reviewed tone errors: only about one in five automatic mismatches was a genuine error.",
  ],
  [
    "Measure the trade-offs",
    "Report quality alongside cost, data, and effort.",
    "For Hausa, cheap text-only fusion gave most of the gain, with no new speech recordings needed.",
  ],
  [
    "Test in the real world",
    "Check whether benchmark gains survive real use.",
    "Our Wolof model was evaluated on 1,340 community-collected utterances, not just a clean test set.",
  ],
];

const agenda = [
  "Protected, refreshed benchmarks",
  "Small + efficient models",
  "Responsible deployment",
  "Community-defined quality",
];

const journey = [
  ["01", "The lab", "#lab"],
  ["02", "What we study", "#themes"],
  ["03", "How we evaluate", "#method"],
  ["04", "Publications", "#publications"],
  ["05", "Collaborate", "#collaborate"],
];

export default function ResearchPage() {
  return (
    <main className="dp research-page">
      <MotionRuntime />
      <SiteNav />

      <section className="dp-hero section-pad">
        <div className="dp-hero-copy" data-aos="fade-up">
          <p className="eyebrow">Wavira Research Lab</p>
          <h1>
            Research that makes AI
            <br />
            <em>work for more of the world.</em>
          </h1>
          <p className="lede">
            We study how AI performs in African languages and low-resource
            settings, in speech recognition, translation, and bias, and turn
            what we learn into systems that hold up beyond the lab.
          </p>
          <div className="actions">
            <a className="button button-lime" href="#publications">
              Read our publications{" "}
              <span className="arrow-icon" aria-hidden="true" />
            </a>
            <a
              className="text-link"
              href="mailto:hello@wavira.ai?subject=Research%20collaboration"
            >
              Collaborate with us{" "}
              <span className="arrow-icon" aria-hidden="true" />
            </a>
          </div>
          <nav className="hero-index" aria-label="On this page">
            {journey.map(([n, label, href]) => (
              <a key={href} href={href}>
                <b>{n}</b>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <aside
          className="dp-snapshot"
          data-aos="fade-left"
          aria-label="Lab at a glance"
        >
          <div className="dp-hero-photos">
            <figure className="dp-photo dp-photo-main">
              <img
                src="/assets/images/research/deep-learning-indaba.jpg"
                alt="Members of the Wavira team with fellow researchers"
              />
              <figcaption>Research collaboration</figcaption>
            </figure>
            <figure className="dp-photo dp-photo-inset">
              <img
                src="/assets/images/research/poster-session.jpg"
                alt="Presenting speech recognition research for African languages at a poster session"
              />
              <figcaption>Advancing low-resource languages</figcaption>
            </figure>
            <figure className="dp-photo dp-photo-inset dp-photo-inset-2">
              <img
                src="/assets/images/research/poster-presentation.jpg"
                alt="Samuel Babalola presenting a research poster"
              />
              <figcaption>Presenting at major conferences</figcaption>
            </figure>
          </div>
          <dl>
            <div>
              <dt>Venues</dt>
              <dd>NeurIPS · LREC · EACL · AfricaNLP · DLI</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Hausa · Wolof · Limbum</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="dp-intro section-pad" id="lab">
        <div className="section-kicker">
          <b>01</b>The lab
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            Research inside
            <br />
            <em>an engineering practice.</em>
          </h2>
          <p>
            The lab isn’t separate from what we build. It feeds three things
            across Wavira.
          </p>
        </div>
        <div className="dp-feeds">
          {[
            [
              "Questions",
              "for our engineers",
              "What will break when this meets real users, languages, and conditions?",
            ],
            [
              "Evidence",
              "for our products",
              "What actually works, for whom, and at what cost? Sautra Voice is built on it.",
            ],
            [
              "Methods",
              "for evaluation",
              "How to tell whether a system works in the environment it’s meant to serve.",
            ],
          ].map(([a, b, c], i) => (
            <article key={a} data-aos="fade-up" data-aos-delay={i * 80}>
              <span>0{i + 1}</span>
              <h3>
                {a} <em>{b}</em>
              </h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dp-themes section-pad" id="themes">
        <div className="section-kicker">
          <b>02</b>What we study
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            Three questions
            <br />
            <em>we keep asking.</em>
          </h2>
          <p>
            Each theme below comes from published work. Pick one to jump to its
            papers.
          </p>
        </div>
        <div className="dp-theme-grid">
          {themes.map((t, i) => (
            <a
              className={`dp-theme theme-${t.key}`}
              href={`#pub-${t.key}`}
              key={t.key}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <span className="dp-theme-n">{t.n}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <div className="dp-theme-finding">
                <strong>{t.finding}</strong>
                <span>{t.findingLabel}</span>
              </div>
              <ul>
                {t.langs.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <span className="dp-theme-cta">
                See the papers <span aria-hidden="true">↓</span>
              </span>
            </a>
          ))}
        </div>
        <p className="dp-agenda">
          <span>Also on our agenda</span>
          {agenda.map((a) => (
            <b key={a}>{a}</b>
          ))}
        </p>
      </section>

      <section className="dp-method section-pad" id="method">
        <div className="section-kicker">
          <b>03</b>How we evaluate
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            Evidence
            <br />
            <em>with context.</em>
          </h2>
          <p>
            Four steps, from the task a system must perform to what happens
            after it’s used. Each comes with a real example from our papers.
          </p>
        </div>
        <ol className="dp-steps">
          {method.map(([title, desc, example], i) => (
            <li key={title} data-aos="fade-up" data-aos-delay={i * 80}>
              <span className="dp-step-n">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="dp-step-eg">
                <b>In practice</b>
                <p>{example}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="dp-pubs-section section-pad" id="publications">
        <span id="pub-speech" className="dp-anchor" />
        <span id="pub-translation" className="dp-anchor" />
        <span id="pub-bias" className="dp-anchor" />
        <div className="section-kicker">
          <b>04</b>Publications
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            Published work
            <br />
            <em>by our team.</em>
          </h2>
          <p>
            Papers our researchers have authored or co-authored, with
            collaborators across institutions. Wavira team members are in bold.
          </p>
        </div>
        <Publications items={publications} team={TEAM} />
      </section>

      <section className="dp-cta section-pad" id="collaborate">
        <div className="section-kicker">
          <b>05</b>Collaborate
        </div>
        <div className="dp-cta-grid">
          <div data-aos="fade-up">
            <h2>
              Have a question
              <br />
              <em>worth testing?</em>
            </h2>
            <p>
              We work with researchers, language communities, and organisations
              on evaluation, datasets, and low-resource language technology.
              Where we can, we release our data and code.
            </p>
            <div className="actions">
              <a
                className="button button-dark"
                href="mailto:hello@wavira.ai?subject=Research%20collaboration"
              >
                Start a collaboration{" "}
                <span className="arrow-icon" aria-hidden="true" />
              </a>
              <a className="text-link" href="/sautra">
                See the research in Sautra Voice{" "}
                <span className="arrow-icon" aria-hidden="true" />
              </a>
            </div>
          </div>
          <ul className="dp-status" data-aos="fade-up" data-aos-delay="100">
            <li>
              <span>Publications</span>
              <b>{publications.length} papers, 2026</b>
            </li>
            <li>
              <span>Benchmarks</span>
              <b>In development</b>
            </li>
            <li>
              <span>Datasets + code</span>
              <b>Released with several papers</b>
            </li>
            <li>
              <span>Collaborations</span>
              <b>Open</b>
            </li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
