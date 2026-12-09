import { motion } from 'framer-motion';
import { Download, FolderGit2, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import { currentJob } from '../data/experience';
import CodeWindow from '../components/CodeWindow';
import Typewriter from '../components/Typewriter';
const roles = [
  'reusable React components.',
  'clean REST API integrations.',
  'stable, bug-free interfaces.',
  'AI-powered frontend features.',
];
export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span
            className="pill"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >

            <span className="dot" /> {currentJob.role} at {currentJob.company}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Hello, I’m <span className="gradient-text">{profile.name}.</span>
          </motion.h1>
          <motion.p
            className="tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
          > 
          
  
            {profile.tagline}
          </motion.p>
          <motion.p
            className="typed-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            I build <Typewriter words={roles} />
          </motion.p>
          <motion.p
            className="lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
          >
            {profile.intro} I enjoy building modern, scalable web applications
            that are pleasant to use and easy to maintain.
          </motion.p>

          <motion.div
            className="btn-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
          >
          
            <a
              className="btn primary"
              href={profile.resume}
              download="Prachi_Garad_Resume.pdf"
            >
              <Download size={18} /> Download Resume
            </a>
            <a className="btn secondary" href="#projects">
              <FolderGit2 size={18} /> View Projects
            </a>
            <a className="btn ghost" href="#contact">
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>
          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <a
              className="icon-btn"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>
            <a
              className="icon-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>
            <span className="loc">
              <MapPin size={15} /> {profile.location}
            </span>
          </motion.div>
        </div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          <CodeWindow />
        </motion.div>
      </div>
    </section>
  );
}
