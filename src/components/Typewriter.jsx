import { useEffect, useState } from 'react';

/** Types and erases a list of phrases. Static (first phrase) for reduced motion. */
export default function Typewriter({ words }) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return; }
    let i = 0, n = 0, del = false, timer;
    const tick = () => {
      const w = words[i];
      n += del ? -1 : 1;
      setText(w.slice(0, n));
      let wait = del ? 40 : 85;
      if (!del && n === w.length) { del = true; wait = 1400; }
      else if (del && n === 0) { del = false; i = (i + 1) % words.length; wait = 350; }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [words]);
  return <span className="typed" aria-label={words[0]}><span aria-hidden="true">{text}</span><span className="caret-bar" aria-hidden="true" /></span>;
}
