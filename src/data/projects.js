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

  {
    id: 'componentGallery',
    name: 'Component Gallery — UI Component Library',
    short:
      'An interactive collection of reusable frontend UI components with live previews and examples.',
    description:
      'Built a responsive component gallery showcasing reusable UI components and frontend design elements. The project provides an organized way to explore, preview and understand different UI components, with a focus on clean design, usability and responsive layouts.',
    highlights: [
      'Collection of reusable UI components',
      'Interactive component previews',
      'Organized component showcase',
      'Responsive layout for desktop and mobile',
      'Clean and user-friendly interface',
    ],
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/prachigarad/Component-Gallery.git',
    live: 'https://component-gallerylab.vercel.app/',
    image: '/component.png',
  },
  {
    id: 'devPulse',
    name: 'DevPulse — Developer Productivity Dashboard',
    short:
      'A developer productivity app for managing projects, tracking tasks on a Kanban board and building daily goal streaks.',
    description:
      'Built a productivity dashboard for developers using Next.js and TypeScript. Users can manage projects, move tasks across a drag-and-drop Kanban board and set daily goals with streak tracking. Data persists locally through a repository layer designed to be swapped for an ASP.NET Core REST API later.',
    highlights: [
      'Project management with search, status filters, sorting and grid/list views',
      'Drag-and-drop Kanban board with five workflow stages',
      'Daily goals with completion tracking, streaks and a 7-day progress view',
      'Overview dashboard with live stats and charts',
      'Form validation with Zod and persistent local storage',
      'Light and dark themes with a responsive, keyboard-accessible layout',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zod'],
    github: 'https://github.com/prachigarad/devpulse.git',
    live: 'https://devorbit-pi.vercel.app/',
    image: '/devpulse.png',
  },
];
