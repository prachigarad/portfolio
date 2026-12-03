# Prachi Garad — Developer Portfolio

React + Vite + Framer Motion portfolio with dark/light themes, a live experience calculator, project filtering and a GitHub repo feed. No backend.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Update content (no UI edits needed)
| File | What it controls |
|---|---|
| `src/data/profile.js` | Name, email, phone, GitHub, LinkedIn, intro, About text |
| `src/data/config.js` | **Joining date** for the experience calculator |
| `src/data/experience.js` | Work + internship timeline |
| `src/data/skills.js` | Skill categories |
| `src/data/projects.js` | Projects (set `live`, `github`, `image` when available) |
| `src/data/education.js` | Education timeline |
| `public/resume.pdf` | Downloadable resume (replace to update) |

To add a project screenshot, put the image in `public/` (e.g. `public/moodify.png`) and set `image: '/moodify.png'`.

## Experience calculator
`src/hooks/useExperience.js` computes years / months / days between `JOINING_DATE` and today using calendar arithmetic (month lengths and leap years handled) and refreshes at midnight. Nothing is hardcoded.

## Contact form
Set `VITE_FORMSPREE_ID` (see `.env.example`, and add it in Vercel → Settings → Environment Variables) to receive messages directly in your inbox, with a spam honeypot and success/error states. If it is not set, the form falls back to `mailto:`.

Original note: there is no backend. The form opens the visitor's email app with the message pre-filled (`mailto:`). To receive messages directly, connect a service such as Formspree or EmailJS and replace `onSubmit` in `src/sections/Contact.jsx`; store any keys as Vercel environment variables (`VITE_*`).

## GitHub repo feed
Uses the public GitHub REST API (no auth, unauthenticated rate limit applies). If unavailable, a link to your GitHub profile is shown instead.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
4. Click **Deploy**. Every push to the main branch redeploys automatically.

No environment variables are required.
