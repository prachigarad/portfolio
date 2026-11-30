import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import useTheme from './hooks/useTheme';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import { profile } from './data/profile';

export default function App() {
  const { theme, toggle } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <a className="skip-link" href="#main">Skip to content</a>
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Vite and Framer Motion.</p>
      </footer>
      <BackToTop />
    </>
  );
}
