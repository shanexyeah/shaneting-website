import Link from 'next/link';
import ScrollReveal from '../components/ScrollReveal';
import { TAGLINE, pageMeta } from '../lib/seo';

// Landing page for graduate program managers (linked from grad cold emails)
export const metadata = pageMeta({
  title: `Graduate Programs | Shane Ting | ${TAGLINE}`,
  description: 'A keynote and workshop that help graduates speak up from day one: in meetings, with partners and in front of clients.',
  path: '/graduate-programs',
});

const MOMENTS = [
  'Asking the question in a room of directors',
  'Presenting your work to a partner',
  'Pushing back on a client\'s assumption',
];

const FORMATS = [
  { title: 'The keynote', body: '60 minutes, built for induction or grad week.' },
  { title: 'The workshop (optional)', body: 'A half-day where grads practise their own speaking-up moments.' },
  { title: 'The live piano demonstration', body: 'I take song requests from the room and play them by ear, wrong notes and all. It\'s a live example of speaking up before you feel ready.' },
];

export default function GraduatePrograms() {
  return (
    <main>
      <ScrollReveal />
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Graduate Programs</p>
          <h1>Help your graduates <em>speak up from day one.</em></h1>
          <p className="page-hero-sub">
            In their first year, graduates hold back in meetings. They avoid
            asking questions and stay quiet in front of partners and clients.
            Not because they have nothing to say, but because they&apos;re
            afraid of saying it wrong.
          </p>
          <p className="page-hero-sub" style={{ marginTop: 16 }}>
            My keynote and workshop give them a practical way to speak up
            before they feel ready.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grad-grid">
          <div data-reveal>
            <img className="keynote-img" src="/keynote-your-first-note.jpg" alt="Shane Ting on the TEDxYarram stage in front of a slide reading FEAR" />
          </div>
          <div data-reveal style={{ '--reveal-delay': '80ms' }}>
            <div className="grad-block">
              <h2>The moments they hold back</h2>
              <ul className="keynote-moments">
                {MOMENTS.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
            <div className="grad-block">
              <h2>How it runs</h2>
              <ul className="grad-formats">
                {FORMATS.map((f) => (
                  <li key={f.title}><strong>{f.title}</strong>{f.body}</li>
                ))}
              </ul>
              <p className="grad-note">Ideal for February inductions and mid-year intakes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band" style={{ background: 'var(--light)' }}>
        <h2 className="display-2">It&apos;s practical, not motivational.</h2>
        <p>People leave with a way to speak up when they don&apos;t feel ready.</p>
        <Link href="/contact" className="btn btn-dark">Check availability for your next intake</Link>
      </section>
    </main>
  );
}
