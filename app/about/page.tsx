import type { Metadata } from "next";
import MotionRuntime from "../../components/MotionRuntime";
import { SiteFooter, SiteNav } from "../../components/SiteChrome";
import { BrandMotion } from "../../components/BrandMotion";
import "../detail-pages.css";

export const metadata: Metadata = {
  title: "About Wavira — AI engineering and research",
  description:
    "Wavira is an AI research and engineering company building AI for African languages and real-world, low-resource settings. Meet the team.",
};

const capabilities = [
  [
    "AI engineering",
    "Machine learning systems, language technologies, agents, and applied AI for difficult real-world problems.",
    "/#platform",
    "What we do",
  ],
  [
    "Research + evaluation",
    "We study how AI systems perform, design benchmarks, and evaluate with communities and domain context in mind.",
    "/research",
    "The Research Lab",
  ],
  [
    "Our own products",
    "We build our own technology, starting with Sautra Voice: speech intelligence for African languages first.",
    "/sautra",
    "Sautra Voice",
  ],
  [
    "Real-world practice",
    "We care about the distance between a promising result and a system people can actually use and trust.",
    "/#approach",
    "How we work",
  ],
];

const principles = [
  [
    "Academic in our methods",
    "We stay close to current literature, core machine-learning and statistical methods, and the evidence needed to know whether a system works.",
  ],
  [
    "Practical in our ambition",
    "We don’t make tools for the sake of novelty. Every project starts from a real need and a careful question.",
  ],
  [
    "Grounded in people",
    "The communities and domains a system serves help define what “good” means, and they test it with us.",
  ],
];

type Member = {
  name: string;
  role: string;
  photo?: string;
  photoClass?: string;
  bio: string[];
  focus: string[];
  link?: [string, string];
};

// To add a photo, put the image in public/assets/team/ and set `photo`. Without one, the card shows initials.
const team: Member[] = [
  {
    name: "Oche Ankeli",
    role: "Founder + CEO",
    photo: "/assets/team/oche-ankeli.jpeg",
    photoClass: "is-oche",
    bio: [
      "AI engineer, NLP researcher, and machine learning engineer working across community-centred AI evaluation, bias evaluation of LLMs, and research-led product development.",
      "Experience includes funded community projects connected to Masakhane and Gates Foundation initiatives, collaborations with researchers across Mila, Stanford, McGill, and Microsoft Research Africa, and talks or accepted work across NeurIPS, EACL, LREC, Deep Learning Indaba, and AfriLang AI.",
    ],
    focus: ["NLP", "Community-centred evaluation", "LLM bias"],
    link: ["/research#publications", "Publications"],
  },
  {
    name: "Samuel Babalola",
    role: "Co-founder + CTO",
    photo: "/assets/team/samuel-babalola.jpeg",
    photoClass: "is-samuel",
    bio: [
      "AI engineer and machine learning researcher building AI systems that stay reliable in real-world, low-resource settings, with research spanning robustness under distribution shift, reinforcement learning, computer vision, audio and acoustic ML, and AI for health.",
      "Experience includes leading research teams at Ruzivo Research Lab and ML Collective, with work published in PMLR and Springer Nature and accepted at AfriLang AI, BMVC, ICICT, CPHIA, and Deep Learning Indaba, alongside selected talks at PyCon Tanzania and the Google Developer Groups APAC AI for Science DevFest.",
    ],
    focus: [
      "Robustness",
      "Reinforcement learning",
      "Audio ML",
      "AI for health",
    ],
    link: ["/research#publications", "Publications"],
  },
  {
    name: "Grace Idoko",
    role: "Growth Marketing Lead",
    photo: "/assets/team/grace-idoko.jpg",
    photoClass: "is-grace",
    bio: [
      "Software engineer, content creator, and content manager working across technology, digital storytelling, brand communication, and content strategy.",
      "Experience includes content production and media coverage for the African Business Heroes Grand Finale, and founding and hosting the She Is Africa Podcast, a platform amplifying African voices and stories. Experienced in managing digital content, developing engaging narratives, and leveraging storytelling to build communities, strengthen brand presence, and drive audience engagement.",
    ],
    focus: ["Content strategy", "Digital storytelling", "Brand + community"],
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const journey = [
  ["01", "Who we are", "#who"],
  ["02", "What we do", "#what"],
  ["03", "How we think", "#think"],
  ["04", "The team", "#team"],
  ["05", "Build with us", "#build"],
];

export default function AboutPage() {
  return (
    <main className="dp about-page">
      <MotionRuntime />
      <SiteNav />

      <section className="dp-hero section-pad">
        <div className="dp-hero-copy" data-aos="fade-up">
          <p className="eyebrow">About Wavira</p>
          <h1>
            Research deeply.
            <br />
            <em>Build what matters.</em>
          </h1>
          <p className="lede">
            Wavira is an AI research and engineering company. We build AI for
            African languages and real-world, low-resource settings, from our
            lab’s research to products like Sautra Voice.
          </p>
          <div className="actions">
            <a className="button button-lime" href="#team">
              Meet the team <span className="arrow-icon" aria-hidden="true" />
            </a>
            <a className="text-link" href="/#work-with-us">
              Work with us <span className="arrow-icon" aria-hidden="true" />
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
        <BrandMotion className="dp-hero-motion" />
      </section>

      <section className="dp-intro section-pad" id="who">
        <div className="section-kicker">
          <b>01</b>Who we are
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            One organisation.
            <br />
            <em>Several ways to make intelligence useful.</em>
          </h2>
          <p>
            We’re not only a voice AI company, a software agency, or a detached
            research lab. We bring AI engineering, evaluation, product thinking,
            and research together, so technical work can move from difficult
            questions into systems with real-world value.
          </p>
        </div>
      </section>

      <section className="dp-caps section-pad" id="what">
        <div className="section-kicker">
          <b>02</b>What we do
        </div>
        <div className="dp-cap-grid">
          {capabilities.map(([title, desc, href, label], i) => (
            <a
              className="dp-cap"
              href={href}
              key={title}
              data-aos="fade-up"
              data-aos-delay={i * 70}
            >
              <span className="dp-cap-n">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="dp-cap-link">
                {label} <span className="arrow-icon" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="dp-think section-pad" id="think">
        <div className="section-kicker">
          <b>03</b>How we think
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            Three habits
            <br />
            <em>behind everything we make.</em>
          </h2>
          <p>
            We’re young builders with deep research zeal: academic in our
            methods, practical in our ambition.
          </p>
        </div>
        <ol className="dp-principles">
          {principles.map(([title, desc], i) => (
            <li key={title} data-aos="fade-up" data-aos-delay={i * 80}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="dp-team section-pad" id="team">
        <div className="section-kicker">
          <b>04</b>The team
        </div>
        <div className="dp-split" data-aos="fade-up">
          <h2>
            A small team
            <br />
            <em>with a research habit.</em>
          </h2>
          <p>
            Engineers, researchers, and storytellers who care about technical
            depth, community-centred evaluation, and useful systems.
          </p>
        </div>
        <div className="dp-team-grid">
          {team.map((m, i) => (
            <article
              className="dp-member"
              key={m.name}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className={`dp-member-photo ${m.photoClass ?? ""}`}>
                {m.photo ? (
                  <img src={m.photo} alt={`${m.name}, ${m.role} at Wavira`} />
                ) : (
                  <span className="dp-initials" aria-hidden="true">
                    {initials(m.name)}
                  </span>
                )}
              </div>
              <div className="dp-member-head">
                <span className="dp-member-role">{m.role}</span>
                <h3>{m.name}</h3>
                <ul className="dp-member-focus" aria-label="Focus areas">
                  {m.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="dp-member-bio">
                {m.bio.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              {m.link && (
                <a className="dp-member-link" href={m.link[0]}>
                  {m.link[1]} <span className="arrow-icon" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="dp-cta section-pad" id="build">
        <div className="section-kicker">
          <b>05</b>Build with us
        </div>
        <div className="dp-cta-grid">
          <div data-aos="fade-up">
            <h2>
              Good questions.
              <br />
              <em>Serious engineering.</em>
            </h2>
            <p>
              We’re open to research collaborations, evaluation partnerships,
              Sautra Voice development, and technically ambitious projects
              grounded in real needs.
            </p>
            <div className="actions">
              <a className="button button-dark" href="mailto:hello@wavira.ai">
                Start a conversation{" "}
                <span className="arrow-icon" aria-hidden="true" />
              </a>
              <a className="text-link" href="/sautra">
                Join the Sautra Voice waitlist{" "}
                <span className="arrow-icon" aria-hidden="true" />
              </a>
            </div>
          </div>
          <ul className="dp-status" data-aos="fade-up" data-aos-delay="100">
            <li>
              <span>Research collaborations</span>
              <b>Open</b>
            </li>
            <li>
              <span>Evaluation partnerships</span>
              <b>Open</b>
            </li>
            <li>
              <span>Sautra Voice early access</span>
              <b>Waitlist open</b>
            </li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
