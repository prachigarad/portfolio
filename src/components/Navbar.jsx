import { useEffect, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { navLinks } from '../data/nav';
import ThemeToggle from './ThemeToggle';
import useActiveSection from '../hooks/useActiveSection';

const links = navLinks;
const ids = links.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Primary">
        <a href="#home" className="logo" aria-label="Prachi Garad — home">
          <span>PG</span>
        </a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? 'active' : ''} aria-current={active === l.id ? 'page' : undefined} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn palette-btn" onClick={onOpenPalette} aria-label="Open command palette (Ctrl+K)" title="Command palette (Ctrl+K)"><Command size={18} /></button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
