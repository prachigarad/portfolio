import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, CornerDownLeft, Moon, Sun, Download, Copy, Contact, Github, Linkedin, Hash } from 'lucide-react';
import { navLinks } from '../data/nav';
import { profile } from '../data/profile';
import { downloadVCard } from '../utils/vcard';

export default function CommandPalette({ open, onClose, theme, onToggleTheme }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => [
    ...navLinks.map((l) => ({ label: `Go to ${l.label}`, icon: Hash, run: () => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' }) })),
    { label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`, icon: theme === 'dark' ? Sun : Moon, run: onToggleTheme },
    { label: 'Download resume', icon: Download, run: () => { const a = document.createElement('a'); a.href = profile.resume; a.download = 'Prachi_Garad_Resume.pdf'; a.click(); } },
    { label: 'Copy email address', icon: Copy, run: () => navigator.clipboard?.writeText(profile.email) },
    { label: 'Save contact card (.vcf)', icon: Contact, run: downloadVCard },
    { label: 'Open GitHub', icon: Github, run: () => window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', icon: Linkedin, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
  ], [theme, onToggleTheme]);

  const list = actions.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => { if (open) { setQ(''); setIdx(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  useEffect(() => setIdx(0), [q]);

  const run = (a) => { if (!a) return; onClose(); setTimeout(a.run, 60); };
  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(list[idx]); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="palette glass" role="dialog" aria-modal="true" aria-label="Command palette" initial={{ y: -16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, opacity: 0 }} onClick={(e) => e.stopPropagation()} onKeyDown={onKey}>
            <div className="palette-input">
              <Search size={18} />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command or search…" aria-label="Search commands" />
              <kbd>Esc</kbd>
            </div>
            <ul role="listbox">
              {list.length === 0 && <li className="palette-empty">No matching commands</li>}
              {list.map((a, i) => {
                const Icon = a.icon;
                return (
                  <li key={a.label} role="option" aria-selected={i === idx} className={i === idx ? 'sel' : ''} onMouseEnter={() => setIdx(i)} onClick={() => run(a)}>
                    <Icon size={16} /> <span>{a.label}</span>{i === idx && <CornerDownLeft size={14} />}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
