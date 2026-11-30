import { useState } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { Github, Linkedin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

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

  // No backend: opens the visitor's own email app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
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
            <p className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="glass contact-form" onSubmit={onSubmit}>
              <label>Name<input name="name" value={form.name} onChange={onChange} required autoComplete="name" /></label>
              <label>Email<input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" /></label>
              <label>Message<textarea name="message" rows={5} value={form.message} onChange={onChange} required /></label>
              <button className="btn primary" type="submit"><Send size={17} /> Open in email app</button>
              <p className="form-note">This site has no backend. Submitting opens your email app with this message addressed to me; nothing is sent until you press send there.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
