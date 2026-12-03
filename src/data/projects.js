// Editable project list. Optional fields: image (path in /public), live, github.
// Only add links/screenshots that really exist.

export const projects = [
  {
    id: 'moodify',
    name: 'Moodify — Emotional Wellness Web App',
    short:
      'A full-stack mood-tracking app with music, diary, relax and mood-tracker modules.',
    description:
      'Built a full-stack mood-tracking app with music, diary, relax and mood-tracker modules. Diary entries and mood logs persist with localStorage. The UI is responsive and mobile-first, with dark mode, breathing exercises, ambient sounds and weekly streak tracking.',

    highlights: [
      'Music, diary, relax and mood-tracker modules',
      'Diary entries and mood logs persisted with localStorage',
      'Responsive, mobile-first UI with dark mode',
      'Breathing exercises, ambient sounds and weekly streak tracking ',
    ],
    tech: ['Next.js', 'TypeScript', 'CSS Modules', 'localStorage'],
    github: 'https://github.com/prachigarad/modify',
    live: 'https://moodify-sigma-rose.vercel.app/',
    image: '/moodify.webp',
  },
  {
    id: 'portfolio',
    name: 'Developer Portfolio Website',
    short:
      'My personal portfolio with dark/light theme, live experience calculator and project filtering.',
    description:
      'Built a responsive personal portfolio with React, Vite and Framer Motion. It includes a dark/light theme with saved preference, an experience counter that updates automatically from my joining date, filterable project cards, a live GitHub repository feed and a downloadable resume. Deployed on Vercel.',

    highlights: [
      'Dark/light theme saved in localStorage',
      'Experience calculator that updates daily from the joining date',
      'Project filtering by technology and a details popup',
      'Live public repository feed from the GitHub API',
      'Responsive layout with a mobile navigation menu',
    ],
    tech: ['React.js', 'JavaScript', 'Vite', 'Framer Motion', 'CSS3'],
    github: 'https://github.com/prachigarad/portfolio',
    live: 'https://prachi-garad-portfolio.vercel.app/',
    image: '/portfolio.webp',
  },
];
