import { Briefcase, CalendarClock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import useExperience from '../hooks/useExperience';
import { JOINING_DATE } from '../data/config';
import { currentJob, experience } from '../data/experience';

const plural = (n, word) => `${n === 1 ? word : word + 's'}`;

export default function Experience() {
  const exp = useExperience(JOINING_DATE);
  const joined = new Date(JOINING_DATE.year, JOINING_DATE.month - 1, JOINING_DATE.day).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <section id="experience" className="section alt">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="My professional journey" subtitle="Live experience at my current company, calculated from my joining date." />
        <div className="exp-layout">
          <Reveal className="exp-card glass">
            <div className="exp-card-head"><CalendarClock size={18} /> Time at {currentJob.company}</div>
            <div className="exp-counter" aria-live="polite" aria-label={`${exp.years} years, ${exp.months} months, ${exp.days} days`}>
              <div><strong>{exp.years}</strong><span>{plural(exp.years, 'Year')}</span></div>
              <div><strong>{exp.months}</strong><span>{plural(exp.months, 'Month')}</span></div>
              <div><strong>{exp.days}</strong><span>{plural(exp.days, 'Day')}</span></div>
            </div>
            <p className="exp-role">{currentJob.role}</p>
            <p className="exp-sub">{currentJob.company}, {currentJob.location}</p>
            <p className="exp-sub">Joined {joined}</p>
          </Reveal>

          <ol className="timeline">
            {experience.map((job, i) => (
              <Reveal as="li" key={job.role + job.period} delay={i * 0.08} className={`timeline-item ${job.current ? 'current' : ''}`}>
                <span className="t-dot" aria-hidden="true" />
                <div className="t-card glass">
                  <div className="t-head">
                    <div>
                      <h3><Briefcase size={16} /> {job.role}</h3>
                      <p className="t-company">{job.company}</p>
                    </div>
                    <div className="t-meta">
                      <span className="badge">{job.type}</span>
                      <span className="t-period">{job.period}</span>
                    </div>
                  </div>
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
