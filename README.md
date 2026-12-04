# Abhinand K Rajeevan — Developer Portfolio

A cinematic, responsive developer portfolio built with React and Vite. It presents my background, technology stack, and selected web projects through a dark visual system, motion-led transitions, and project video previews.

## Live Projects

| Project | Description | Links |
|---|---|---|
| The Cue Club Coventry | Interactive website experience for Cue Club Coventry | [Live demo](https://cue-club-coventry-phi.vercel.app) · [Repository](https://github.com/abhinand-akr/cue-club-coventry) |
| English Guru | Full-stack English learning platform | [Live demo](https://english-guru-seven.vercel.app) · [Repository](https://github.com/abhinand-akr/english-guru) |

## Built With

- **Frontend:** React, JavaScript, HTML, CSS
- **Build tool:** Vite
- **Animation:** GSAP and ScrollTrigger
- **Smooth scrolling:** Lenis
- **Icons:** lucide-react

## Portfolio Sections

- **Hero:** Introduction and navigation to projects and contact
- **About:** Background and development focus
- **Skills:** Core technologies
- **Projects:** Video previews, descriptions, and links to the live projects and repositories
- **Contact:** GitHub and LinkedIn

## Run Locally

### Requirements

- Node.js (compatible with the installed Vite version)
- npm

### Setup

```bash
git clone https://github.com/abhinand-akr/Abhinand_portfolio.git
cd Abhinand_portfolio
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project Structure

```text
public/
  Videos/
    cue-club.mp4
    eng-guru.mp4
src/
  Components/
    About/
    Contact/
    Hero/
    Navbar/
    Preloader/
    Projects/
    Skills/
  App.jsx
  SmoothScroll.js
  index.css
  main.jsx
index.html
package.json
```

The project preview videos are stored in `public/Videos/` and referenced from the Projects section. Keep those asset paths intact when changing the project previews.

## Connect

- **GitHub:** [@abhinand-akr](https://github.com/abhinand-akr)
- **LinkedIn:** [Abhinand K Rajeevan](https://www.linkedin.com/in/abhinand-k-rajeevan/)

---

Built by **Abhinand K Rajeevan**.
