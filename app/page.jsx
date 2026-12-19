import Link from 'next/link';
import TestimonialsSection, { findTestimonial } from './components/TestimonialsSection';
import ScrollReveal from './components/ScrollReveal';
import Carousel from './components/Carousel';
import VideoPoster from './components/VideoPoster';
import { TAGLINE, pageMeta } from './lib/seo';

export const metadata = pageMeta({
  title: 'Shane Ting | TEDx Speaker | Performance Under Pressure & Speaking Up',
  description: 'Australian TEDx speaker Shane Ting helps people perform under pressure and speak up: the pitch, the board presentation, the hard conversation with a client.',
});

const MOMENTS = [
  { moment: 'Presenting to senior people', keynote: 'Play the First Note', href: '/keynotes#play-the-first-note' },
  { moment: 'Pitching and client conversations', keynote: 'The Ask', href: '/keynotes#the-ask' },
  { moment: 'Speaking up and raising issues', keynote: 'Say It in the Room', href: '/keynotes#say-it-in-the-room' },
  { moment: 'A graduate\'s first year of speaking up', keynote: 'Your First Note', href: '/keynotes#your-first-note' },
];

// Storytelling workshop quotes shown beside the Communication Workshops service
const WORKSHOP_QUOTES = [
  { name: 'Amanda' },
  { name: 'Adam', text: 'I wanted something structured to tell me how to tell stories and that’s exactly what I got. I would recommend Shane to anyone who wants storytelling or public speaking.' },
];

const OFFERINGS = [
  {
    title: 'Keynote Speaking',
    body: 'Four keynotes on performing under pressure and speaking up, for conferences, all-hands, sales teams and graduate programs.',
    link: { href: '/keynotes', label: 'See the keynotes' },
    icon: <><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" /></>,
  },
  {
    title: 'Communication Workshops',
    body: 'Half-day and full-day workshops where teams practise the moments that matter to them: presenting with confidence, storytelling, speaking up in meetings, and difficult client and stakeholder conversations.',
    link: { href: '/contact', label: 'Enquire' },
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  },
  {
    title: '1:1 Coaching',
    body: 'Private coaching for founders, leaders and client-facing professionals who need to back themselves in the room that matters.',
    link: { href: '/contact', label: 'Enquire' },
    icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
  },
];

const TALKS = [
  { id: 'tvYKI7Rdvek', caption: 'TEDxYarram, full talk' },
  { id: 'WhESr1RYXNw', caption: 'TEDx University Of Sydney, full talk' },
  { id: '8mDYJ7fh6R4', caption: 'Vinh Giang\'s STAGE workshop, Melbourne' },
  { id: 'yuuRUg8szmM', caption: 'Knox Grammar School, Year 8 keynote' },
  { id: 'NDJPY77ACyA', caption: 'TARA Anglican School, Year 9 keynote' },
  { id: 'z2j07G0d57M', caption: 'Storytelling workshop, participant reactions' },
];

export default function Home() {
  return (
    <main>
      <ScrollReveal />

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-frame">
          <img className="hero-img" src="/hero.png" alt="Shane Ting standing alone on stage, facing an empty auditorium" />
          <div className="hero-content">
            <p className="eyebrow">{TAGLINE}</p>
            <h1>Perform under pressure. Before you feel ready.</h1>
            <p className="hero-sub">
              Keynotes and workshops that help people speak up, present and
              back themselves in the conversations that matter: the pitch, the
              board presentation, the question in a room full of directors, the
              hard conversation with a client.
            </p>
            <div className="btn-row">
              <a href="#watch" className="btn btn-light">Watch Shane live</a>
              <Link href="/contact" className="btn btn-ghost-light">Check availability</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MOMENTS STRIP ===== */}
      <section className="moments">
        <div className="container">
          <p className="eyebrow">Built for the moments that count</p>
          <div className="moments-grid">
            {MOMENTS.map((m) => (
              <Link key={m.href} href={m.href} className="moment-card">
                <span className="moment-title">{m.moment}</span>
                <span className="moment-keynote">{m.keynote} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SIGNATURE MOMENT ===== */}
      {/* Swap the photo for the TEDxYarram piano requests video once it's on YouTube */}
      <section className="first-note">
        <div className="container first-note-grid">
          <figure className="first-note-media" data-reveal>
            <img src="/tedx-yarram-requests.jpg" alt="Shane Ting at the piano on the TEDxYarram stage, with audience members beside him" />
            <figcaption>TEDxYarram, October 2026</figcaption>
          </figure>
          <div className="first-note-copy" data-reveal style={{ '--reveal-delay': '80ms' }}>
            <p className="eyebrow">The First Note</p>
            <h2 className="display-2">Live song requests. Played by ear.</h2>
            <p>
              Shane sits at the piano and asks the room for requests. He&apos;s
              never sure he knows the song. There&apos;s a moment before the first
              note where anything could go wrong, and sometimes it does.
            </p>
            <p>
              He plays anyway, wrong notes and all. It&apos;s performing under
              pressure, live, in front of the whole room. And everyone remembers it.
            </p>
          </div>
        </div>
      </section>

      {/* ===== TEDX TALK ===== */}
      <section className="intro" id="watch">
        <p className="eyebrow center">Watch Shane live</p>
        <h2 className="display-2 center">Shane at TEDxYarram</h2>
        <div className="intro-video" data-reveal>
          <VideoPoster id="tvYKI7Rdvek" title="Shane Ting | TEDxYarram" />
        </div>

        <div className="vinh-grid">
          <div className="vinh-copy" data-reveal>
            <p className="eyebrow">Vinh Giang&apos;s STAGE workshop</p>
            <figure className="vinh-quote">
              <blockquote>
                &ldquo;In the course of my entire career, I have never had
                someone come on stage where I have zero feedback. That is a
                testament to your commitment to mastery.&rdquo;
              </blockquote>
              <figcaption>Vinh Giang</figcaption>
            </figure>
            <p>
              Vinh Giang is a New York Times bestselling author and
              world-renowned speaker, with more than 20 million followers
              across platforms. Shane presented at Vinh&apos;s in-person STAGE
              workshop in Melbourne in 2026.
            </p>
            <a
              href="https://www.youtube.com/watch?v=8mDYJ7fh6R4&t=743s"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Hear him say it (12:23)
            </a>
          </div>
          <div className="vinh-video" data-reveal style={{ '--reveal-delay': '80ms' }}>
            <VideoPoster id="8mDYJ7fh6R4" title="Shane Ting | Vinh Giang's STAGE workshop, Melbourne 2026" />
          </div>
        </div>
      </section>

      {/* ===== WHY IT WORKS ===== */}
      <section className="why">
        <div className="container">
          <p className="eyebrow center">Why it works</p>
          <h2 className="display-2 center">The human part of the job</h2>
          <p className="why-lead">
            As AI takes on the routine work, what&apos;s left is the human part:
            making the call, pitching the idea, having the conversation. Nobody
            feels fully ready for those moments.
          </p>
          <p className="why-lead why-lead-strong">
            Most people know what good looks like. Doing it with the room
            watching is the hard part.
          </p>
          <div className="why-grid">
            <div className="why-card" data-reveal>
              <h3>The method: Fear + Action</h3>
              <p>You don&apos;t wait to feel ready. You act, and the confidence follows.</p>
            </div>
            <div className="why-card" data-reveal style={{ '--reveal-delay': '60ms' }}>
              <h3>Isn&apos;t this just motivation?</h3>
              <p>No. It&apos;s practical, not motivational. People leave with a way to act when they don&apos;t feel ready.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <TestimonialsSection
        heading={<>What organisers<br />and audiences say</>}
        names={['Prof Lee Baumgartner', 'Tommy', 'TARA Anglican School', 'Amelia', 'Amanda', 'Nick', 'Na’ama', 'Adam', 'Farris']}
      />

      {/* ===== OFFERINGS ===== */}
      <section className="offerings" id="workshops">
        <div className="container">
          <p className="eyebrow center">Services</p>
          <h2 className="display-2 center">How we work together</h2>
          <div className="offering-grid">
            {OFFERINGS.map((o, i) => (
              <div className="offering" key={o.title} data-reveal style={{ '--reveal-delay': `${i * 60}ms` }}>
                <span className="icon-chip">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{o.icon}</svg>
                </span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
                <Link href={o.link.href} className="text-link">{o.link.label}</Link>
              </div>
            ))}
          </div>
          <div className="workshop-quotes">
            <p className="eyebrow">From the storytelling workshops</p>
            <div className="workshop-quotes-grid">
              {WORKSHOP_QUOTES.map((q) => {
                const t = findTestimonial(q.name);
                return (
                  <figure className="keynote-quote" key={q.name}>
                    <blockquote>&ldquo;{q.text || t.quote}&rdquo;</blockquote>
                    <figcaption>{t.name}, {t.role}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TALKS ===== */}
      <section className="talks-strip dark">
        <div className="container split-head">
          <h2 className="display-2">Watch Shane<br />live on stage</h2>
          <p>
            Full talks from the TEDx stage, schools and workshops.{' '}
            <Link href="/talks" className="text-link">See all talks</Link>
          </p>
        </div>
        <Carousel label="talk" arrowsClass="container end" trackClass="talk-track">
          {TALKS.map((t) => (
            <a
              key={t.id}
              className="talk-card"
              href={`https://www.youtube.com/watch?v=${t.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={`https://img.youtube.com/vi/${t.id}/maxresdefault.jpg`} alt="" loading="lazy" />
              <span>{t.caption}</span>
            </a>
          ))}
        </Carousel>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="cta-band">
        <h2 className="display-2">Bring Shane to your stage</h2>
        <p>For conferences, associations, sales teams, leaders and graduate programs.</p>
        <Link href="/contact" className="btn btn-dark">Check availability</Link>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <section className="closing">
        <img className="closing-img" src="/tedx-stage.jpg" alt="Shane Ting on the TEDx stage" />
        <div className="closing-content">
          <h2 className="display-2">Got an event<br />coming up?</h2>
          <Link href="/contact" className="btn btn-light">Check availability</Link>
        </div>
      </section>
    </main>
  );
}
