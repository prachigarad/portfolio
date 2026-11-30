import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading eyebrow="Technical skills" title="Tools and technologies I work with" />
        <div className="skills-grid">
          {skills.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.title} delay={i * 0.05} className="skill-card glass">
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{cat.title}</h3>
                <ul className="chips">
                  {cat.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
