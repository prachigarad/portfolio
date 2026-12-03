import { useState } from 'react';
import { Check, Clock, Contact as ContactIcon, Copy, Loader2, Mail, Phone, Send } from 'lucide-react';
import useClock from '../hooks/useClock';
import { downloadVCard } from '../utils/vcard';
import { Github, Linkedin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { profile } from '../data/profile';

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID; // optional: formspree.io form id

export default function Contact() {
  const clock = useClock('Asia/Kolkata');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' }); // 'website' = honeypot
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const mailto = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  // Sends directly via Formspree when VITE_FORMSPREE_ID is set; otherwise opens the email app.
  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // bots fill the hidden field
    if (!FORM_ID) return mailto();
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '', website: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section alt">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Let’s work together" subtitle="Open to frontend opportunities. Reach out through any channel below." />
        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="glass contact-row">
              <Mail size={20} />
              <div><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              <button className="icon-btn" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={17} /> : <Copy size={17} />}</button>
            </div>
            <div className="glass contact-row">
              <Phone size={20} />
              <div><span>Phone</span><a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a></div>
            </div>
            <div className="glass contact-row">
              <Linkedin size={20} />
              <div><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">prachi-garad-1b465427a</a></div>
            </div>
            <div className="glass contact-row">
              <Github size={20} />
              <div><span>GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/{profile.githubUser}</a></div>
            </div>
            <div className="contact-extra">
              <span className="clock"><Clock size={15} /> Local time in Pune: <strong>{clock} IST</strong></span>
              <button className="btn secondary sm" onClick={downloadVCard}><ContactIcon size={16} /> Save my contact</button>
            </div>
            <p className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="glass contact-form" onSubmit={onSubmit}>
              <label>Name<input name="name" value={form.name} onChange={onChange} required autoComplete="name" /></label>
              <label>Email<input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" /></label>
              <label>Message<textarea name="message" rows={5} value={form.message} onChange={onChange} required /></label>
              <input name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              <button className="btn primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? <><Loader2 size={17} className="spin" /> Sending…</> : <><Send size={17} /> {FORM_ID ? 'Send message' : 'Open in email app'}</>}
              </button>
              <p className="form-status" role="status" aria-live="polite">
                {status === 'sent' && 'Thanks! Your message was sent. I will get back to you soon.'}
                {status === 'error' && <>Something went wrong. <button type="button" className="link-btn" onClick={mailto}>Email me instead</button>.</>}
              </p>
              {!FORM_ID && <p className="form-note">Submitting opens your email app with this message addressed to me; nothing is sent until you press send there.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
