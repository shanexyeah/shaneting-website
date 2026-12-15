import Link from 'next/link';
import { TAGLINE, pageMeta } from '../lib/seo';

export const metadata = pageMeta({
  title: `Book Shane Ting | ${TAGLINE}`,
  description: 'Check Shane Ting\'s availability for your conference, association, team or graduate program. Every enquiry gets a personal reply.',
  path: '/contact',
});

export default function Contact() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Let&apos;s talk</p>
          <h1>Check availability<br />for your <em>next event.</em></h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              {/*
                Formspree setup (free):
                1. Go to https://formspree.io and sign up.
                2. Create a new form → copy your form ID.
                3. Replace YOUR_FORM_ID below.
              */}
              <form
                className="contact-form"
                action="https://formspree.io/f/xeewvwvg"
                method="POST"
              >
                <div className="form-field">
                  <label htmlFor="name">Your Name</label>
                  <input id="name" name="name" type="text" required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" required />
                </div>
                <div className="form-field">
                  <label htmlFor="org">Organisation / Event</label>
                  <input id="org" name="organization" type="text" />
                </div>
                <div className="form-field">
                  <label htmlFor="audience">Audience</label>
                  <select id="audience" name="audience" defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option>Conference / Association</option>
                    <option>Company / Team</option>
                    <option>Graduate program</option>
                    <option>School / Community club</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="date">Approximate Event Date</label>
                  <input id="date" name="date" type="text" placeholder="e.g. March 2027" />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Tell me about your event</label>
                  <textarea id="message" name="message" rows={5} required />
                </div>
                <button
                  type="submit"
                  className="btn btn-dark"
                  style={{border:'none', cursor:'pointer', alignSelf:'flex-start'}}
                >
                  Send Enquiry →
                </button>
              </form>
            </div>

            <div className="contact-info">
              <h3>What happens next?</h3>
              <p>
                I personally read every enquiry. You&apos;ll hear back within
                1–2 business days with availability and next steps.
              </p>
              <p>
                Prefer email?{' '}
                <a
                  href="mailto:shane@shaneting.com"
                  style={{fontWeight:600, textDecoration:'underline', textUnderlineOffset:'3px'}}
                >
                  shane@shaneting.com
                </a>
              </p>
              <br />
              <h3>What I speak on</h3>
              <p><Link href="/keynotes#play-the-first-note" className="text-link">Play the First Note: Performing Under Pressure</Link></p>
              <p><Link href="/keynotes#the-ask" className="text-link">The Ask: Backing Yourself in Front of Clients</Link></p>
              <p><Link href="/keynotes#say-it-in-the-room" className="text-link">Say It in the Room</Link></p>
              <p><Link href="/keynotes#your-first-note" className="text-link">Your First Note: Speaking Up Early</Link></p>
              <p><Link href="/#workshops" className="text-link">Workshops: storytelling and communicating with confidence</Link></p>
              <p><Link href="/graduate-programs" className="text-link">Graduate programs</Link></p>
              <p><Link href="/schools-community" className="text-link">Schools &amp; Community talks</Link></p>
              <p>Custom topics for corporate events.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
