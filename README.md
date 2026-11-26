# Sathya Seelam — Portfolio

Editorial portfolio built with React + Vite. Motion for React handles component
animation and page transitions; GSAP ScrollTrigger handles the photo expand/parallax.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Edit content
Everything lives in **`src/data.js`** (profile, metrics, case studies, timeline).
Search for `TODO` — your email and LinkedIn URL need filling in, and CIED needs dates.

### Add real images
Put files in `public/images/`, then set `image: '/images/your-file.jpg'` on a case study or
a gallery item. Placeholders disappear automatically once an image is set.
The two photo bands on the home page (`src/pages/Home.jsx`) and each case study's hero use `ExpandFrame`.

## Deploy
Push to GitHub, import the repo in Vercel (framework: Vite). `vercel.json` handles routing.

## Where the interactions live
| Interaction | File |
|---|---|
| Entrance animations, parallax shapes | `src/pages/Home.jsx` (`Hero`) |
| Scroll reveals, progressive heading reveal | `src/components/Reveal.jsx` |
| Count-up metrics | `src/components/CountUp.jsx` |
| Sticky nav + progress bar + section highlight | `src/components/Nav.jsx` |
| Stacking cards (CSS sticky), card hover | `.stack-item`, `.card` in `styles.css` |
| Sticky split-screen | `Approach` in `Home.jsx`, `.split` in `styles.css` |
| Image expand + parallax (GSAP ScrollTrigger) | `src/components/ExpandFrame.jsx` |
| Horizontal gallery (native scroll-snap) | `src/components/Gallery.jsx` |
| Page transitions | `src/App.jsx`, `PageTransition.jsx` |
| Sticky case-study nav | `src/pages/Case.jsx` |

Reduced motion: all animation is skipped, sticky stacking becomes a normal flow, and smooth scrolling is off.
