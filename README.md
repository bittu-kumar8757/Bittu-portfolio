# Bittu Kumar — Personal Portfolio

A modern, dark-mode personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- Sticky glassmorphic navbar with active scroll indicator and mobile drawer
- Hero section with animated typing roles, status badge, CTAs, and developer terminal card
- About & Education timeline showcasing Bittu Kumar's developer journey
- Bento-grid Technical Skills section across Frontend, Backend & Database, Cloud & DevOps, and Languages & CS Fundamentals
- Filterable Featured Projects grid with interactive preview cards and detail modal
- Contact section with validated form UI, copy-to-clipboard email, and direct social links

## Project Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── ProjectModal.jsx
│   ├── ProjectPreview.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── data/
│   └── portfolioData.js   # Update placeholder email, GitHub & LinkedIn links here
├── App.jsx
├── index.css
└── main.jsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Placeholder Links

Open [`src/data/portfolioData.js`](src/data/portfolioData.js) and replace:

- `SOCIAL_LINKS` — your exact **Email**, **LinkedIn**, and **GitHub** URLs
- `PROJECTS[].githubUrl` — your exact GitHub repository URLs (and `liveUrl` once deployed)
