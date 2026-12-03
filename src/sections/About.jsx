import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';
import { GraduationCap, Award } from 'lucide-react';
import useExperience from '../hooks/useExperience';
import { JOINING_DATE } from '../data/config';

export default function About() {
  const exp = useExperience(JOINING_DATE);
  const expValue = exp.years >= 1 ? `${exp.years}+ yrs` : `${exp.months}+ mo`;
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About me" title="Building reliable interfaces, one component at a time" />
        <div className="about-grid">
          <div className="about-text">
            {profile.aboutParagraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.06}>{p}</Reveal>
            ))}
          </div>
          <Reveal className="about-side" delay={0.1}>
            <div className="stat-row">
              {profile.highlights.map((h) => (
                <div className="stat glass" key={h.label}>
                  <strong>{h.label === 'Hands-on experience' ? expValue : h.value}</strong>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
            <div className="glass note">
              <GraduationCap size={20} />
              <p>Pursuing a BCA (NEP 2025 pattern) at YCMOU alongside full-time work.</p>
            </div>
            <div className="glass note">
              <Award size={20} />
              <p>Certification: React.js Developer — HackerRank.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
