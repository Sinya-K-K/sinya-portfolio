# Sinya KK — Portfolio

A modern, responsive single-page portfolio built with **React + Vite**, featuring scroll
animations (Framer Motion), a dark glassmorphism design, and content driven from a single
data file.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Editing your content

Everything you see — summary, skills, experience, projects, education, awards, contact —
lives in [`src/data.js`](src/data.js). Edit that one file to update the site; no component
changes needed.

- **Profile / links:** `profile` object (name, role, email, phone, LinkedIn, location).
- **Resume download:** drop your PDF in `public/` as `Sinya_KK_Resume.pdf` (path set in `profile.resume`).
- **GitHub link:** update the placeholder URL in `src/components/Hero.jsx`.

## Structure

```
src/
  data.js              # all editable content
  App.jsx              # page composition
  components/          # Navbar, Hero, About, Skills, Experience, Projects, …
  styles/index.css     # design system + all styles
```

## Deploy

The `dist/` folder is static — deploy to **Vercel**, **Netlify**, or **GitHub Pages**.
For Vercel/Netlify: import the repo, framework preset "Vite", and you're done.
