import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container narrow">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <ol className="timeline">
          {education.map((e, i) => (
            <Reveal as="li" key={e.degree} delay={i * 0.08} className="timeline-item">
              <span className="t-dot" aria-hidden="true" />
              <div className="t-card glass">
                <h3><GraduationCap size={17} /> {e.degree}</h3>
                <p className="t-company">{e.school}</p>
                <div className="t-meta row">
                  <span className="t-period">{e.period}</span>
                  <span className="badge">{e.note}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
