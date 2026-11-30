import { JOINING_DATE } from './config';

export const currentJob = {
  company: 'Datastack Technologies',
  role: 'Frontend React Developer',
  location: 'Pune',
  joined: JOINING_DATE,
};

export const experience = [
  {
    type: 'Full-time',
    role: 'Frontend React Developer',
    company: 'Datastack Technologies, Pune',
    period: 'Jul 2024 – Present',
    current: true,
    points: [
      'Designed and built modular, reusable React components, cutting code duplication and improving UI consistency across the application.',
      'Integrated frontend components with backend services via REST APIs; validated API responses and data flow using Postman.',
      'Explored integrating AI-powered APIs into frontend workflows as part of ongoing upskilling in AI-assisted development.',
      'Worked with DBeaver to inspect and query underlying databases, helping trace data issues back to their source.',
      'Debugged and resolved frontend UI issues across browsers and devices, improving overall application stability.',
      'Partnered closely with the QA team during testing cycles, including hands-on API and functional testing, catching bugs and edge cases before release.',
      'Practiced disciplined Git-based version control: feature branching, code reviews and clear commit history.',
    ],
  },
  {
    type: 'Internship',
    role: 'Java Programming Intern (Virtual)',
    company: 'CodSoft',
    period: 'Mar 2024 – Apr 2024',
    points: ['Completed structured programming tasks, strengthening core Java and problem-solving fundamentals.'],
  },
  {
    type: 'Internship',
    role: 'Frontend Developer Intern',
    company: 'Cipher Technologies',
    period: 'Jun 2023 – Jul 2023',
    points: [
      'Contributed to the Craft Nesting project; improved UI responsiveness by ~10% and application stability by ~15% through bug fixes.',
      'Supported documentation and version control processes.',
    ],
  },
];
