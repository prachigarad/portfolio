// Editable project list. Optional fields: image (path in /public), live, github.
// Only add links/screenshots that really exist.
export const projects = [
  {
    id: 'moodify',
    name: 'Moodify — Emotional Wellness Web App',
    short: 'A full-stack mood-tracking app with music, diary, relax and mood-tracker modules.',
    description:
      'Built a full-stack mood-tracking app with music, diary, relax and mood-tracker modules. Diary entries and mood logs persist with localStorage. The UI is responsive and mobile-first, with dark mode, breathing exercises, ambient sounds and weekly streak tracking.',
    highlights: [
      'Music, diary, relax and mood-tracker modules',
      'Diary entries and mood logs persisted with localStorage',
      'Responsive, mobile-first UI with dark mode',
      'Breathing exercises, ambient sounds and weekly streak tracking',
    ],
    tech: ['Next.js', 'TypeScript', 'CSS Modules', 'localStorage'],
    github: 'https://github.com/prachigarad/modify',
    live: null,
    image: null,
  },
  {
    id: 'craft-nesting',
    name: 'Craft Nesting — Clothing Shop Management System',
    short: 'Diploma project: a clothing shop with product browsing, cart and an admin panel.',
    description:
      'Diploma project. Built product listing, product detail and cart functionality, plus a basic order flow with a simulated payment process. Created admin-side features for managing products and viewing orders, backed by a MySQL database queried and managed using DBeaver.',
    highlights: [
      'Product listing, product detail and cart',
      'Basic order flow with a simulated payment process',
      'Admin features to manage products and view orders',
      'MySQL database managed with DBeaver',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'XAMPP'],
    github: null,
    live: null,
    image: null,
  },
];
