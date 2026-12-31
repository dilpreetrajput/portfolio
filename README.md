# Dilpreet Singh: Portfolio

Personal site of Dilpreet Singh, a Computer Science student at Brunel University London specialising in AI, software engineering and cybersecurity. Graduating in 2027.

[LinkedIn](https://www.linkedin.com/in/dilpreet-rajput-7a1350196) | [Email](mailto:dilpreetrajput992@gmail.com)

## Projects shown

| Project | What it is | Built with |
| --- | --- | --- |
| SDG Collaboration Platform | Accessible web platform for youth-led organisations | React, CSS Grid |
| [TaskFlow](https://github.com/dilpreetrajput/taskflow) | Secure task board with 3D drag and drop ([live](https://taskflow-thm7.onrender.com)) | React, TypeScript, Three.js, Flask, Docker |
| Restaurant Digital Menu | Desktop menu and stock management app | Java, JavaFX |

## Tech

React, TypeScript and Vite, with Three.js for the 3D lock, GSAP for scroll animation and Lenis for smooth scrolling.

- `src/lock.ts` builds the lock. It loads after the text, so the page is readable first.
- `src/motion.tsx` holds the scroll reveals, parallax, magnetic buttons and tilting tiles.
- `src/images/dunes.webp` is an original scene, rendered with code for this site.
- Visitors who ask for reduced motion get a still version with all the same content.

## Run it locally

Needs Node.js 18 or later.

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## Editing

All text on the site is in `src/content.ts`. Styles are in `src/styles/index.css`.
