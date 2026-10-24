# Hariharan Portfolio (React + TypeScript + Vite + Framer Motion)
Run locally:  npm install  then  npm run dev   (opens http://localhost:5173)
Build:        npm run build   -> upload the `dist` folder to any static host
Edit text/projects/links: src/data/content.ts
Project images: drop files in public/projects/ and set them inside the EmptyShot component (src/components.tsx) -- they are intentionally empty now.
Hero photo: replace public/hero.png.  Routes: /#/ (Home), /#/about, /#/work
Deploy free: Netlify Drop (drag the dist folder) or GitHub Pages / Vercel. HashRouter means refresh works on any static host.
