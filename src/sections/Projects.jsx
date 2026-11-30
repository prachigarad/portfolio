import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Eye, X, Code2, Lock } from 'lucide-react';
import { Github } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import useGithubRepos from '../hooks/useGithubRepos';

function Preview({ project }) {
  if (project.image) return <img src={project.image} alt={`${project.name} preview`} loading="lazy" />;
  return (
    <div className="preview-fallback" aria-hidden="true">
      <Code2 size={34} />
      <span>{project.name.split('—')[0].trim()}</span>
    </div>
  );
}

function ProjectLink({ project }) {
  const url = project.live || project.github;
  if (!url) return <span className="no-link"><Lock size={14} /> Source not published</span>;
  const live = !!project.live;
  return (
    <a className="link-inline" href={url} target="_blank" rel="noopener noreferrer">
      {live ? <><ExternalLink size={15} /> Live demo</> : <><Github size={15} /> GitHub</>}
    </a>
  );
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal glass" role="dialog" aria-modal="true" aria-label={project.name} initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close details" autoFocus><X size={18} /></button>
        <div className="preview modal-preview"><Preview project={project} /></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="detail-list">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <ul className="chips">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="btn-row">
          {project.github && <a className="btn secondary" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>}
          {project.live && <a className="btn primary" href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> Live demo</a>}
          {!project.github && !project.live && <span className="no-link"><Lock size={14} /> No public repository or live link</span>}
        </div>
      </motion.div>
    </motion.div>
  );
}

function GithubRepos() {
  const { status, repos } = useGithubRepos(profile.githubUser);
  if (status === 'loading') return <p className="muted center">Loading public repositories…</p>;
  if (status === 'error' || repos.length === 0) {
    return <p className="muted center">Live repository list is unavailable right now. See all public work on <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>.</p>;
  }
  return (
    <div className="repo-grid">
      {repos.map((r) => (
        <a key={r.id} className="repo glass" href={r.url} target="_blank" rel="noopener noreferrer">
          <strong>{r.name}</strong>
          <span>{r.description || 'No description provided.'}</span>
          {r.language && <em>{r.language}</em>}
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  const tags = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((p) => p.tech)))], []);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const visible = projects.filter((p) => filter === 'All' || p.tech.includes(filter));

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <SectionHeading eyebrow="Projects" title="Things I’ve built" subtitle="Filter by technology or open a project for details." />
        <Reveal className="filters" delay={0.05}>
          <div role="group" aria-label="Filter projects by technology">
            {tags.map((t) => (
              <button key={t} className={`filter ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)} aria-pressed={filter === t}>{t}</button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article layout key={p.id} className="project-card glass" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                <div className="preview"><Preview project={p} /></div>
                <div className="project-body">
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                  <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="project-actions">
                    <button className="btn secondary sm" onClick={() => setSelected(p)}><Eye size={16} /> View Details</button>
                    <ProjectLink project={p} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="repos-block">
          <h3>Public repositories on GitHub</h3>
          <GithubRepos />
        </Reveal>
      </div>
      <AnimatePresence>{selected && <Modal key="modal" project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
