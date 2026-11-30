import { motion } from 'framer-motion';

const lines = [
  [['k', 'const'], ['v', ' developer'], ['p', ' = {']],
  [['i', '  name'], ['p', ': '], ['s', "'Prachi Garad'"], ['p', ',']],
  [['i', '  role'], ['p', ': '], ['s', "'Frontend React Developer'"], ['p', ',']],
  [['i', '  stack'], ['p', ': ['], ['s', "'React.js'"], ['p', ', '], ['s', "'JavaScript'"], ['p', ', '], ['s', "'Next.js'"], ['p', '],']],
  [['i', '  practices'], ['p', ': ['], ['s', "'Reusable UI'"], ['p', ', '], ['s', "'REST APIs'"], ['p', ', '], ['s', "'QA mindset'"], ['p', '],']],
  [['i', '  learning'], ['p', ': ['], ['s', "'AI/ML basics'"], ['p', ', '], ['s', "'AI APIs'"], ['p', '],']],
  [['p', '};']],
  [['c', '// ships stable, bug-free features']],
];

export default function CodeWindow() {
  return (
    <div className="code-window" aria-hidden="true">
      <div className="code-bar"><i /><i /><i /><span>developer.js</span></div>
      <pre>
        {lines.map((line, i) => (
          <motion.div key={i} className="code-line" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.12 }}>
            <span className="ln">{i + 1}</span>
            {line.map(([cls, text], j) => <span key={j} className={`tok-${cls}`}>{text}</span>)}
          </motion.div>
        ))}
        <span className="caret" />
      </pre>
    </div>
  );
}
