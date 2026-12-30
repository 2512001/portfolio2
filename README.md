# Crafted by Code • Deepak Goswami

A dual-mode portfolio combining an interactive **golden-hour 3D voxel village** (Three.js / React Three Fiber) with a fast, zero-3D **Recruiter View**, live **Node.js & Express API Lab**, interactive project exhibits, and a print-friendly résumé.

## Features & Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic golden-hour 3D voxel village (**Crafted by Code**). Includes hero introduction, left-edge mossy stone arch, curved lantern-lit timber bridge, custom GLSL turquoise river & waterfalls, rotating waterwheel, Engineering Guild, Hilltop Castle, Blacksmith Workshop, Grand Library, Exhibition Gallery, and Lakeside House (with cricket bat on the porch and a riverside kabaddi court). |
| `/recruiter` | Lightweight, zero-3D-bundle page with Experience, Projects, Skills (no arbitrary percentage bars), Education, Certifications, and Contact actions (including copy-email feedback). |
| `/projects/decentralized-evidence` | Project 01 details + **Has this file changed?** interactive SHA-256 simulation (no wallet or real upload required; AI content verification clearly labeled as in development). |
| `/projects/social-media` | Project 02 details + interactive two-pane messaging simulation contrasting Socket.IO real-time messaging with REST pagination. |
| `/projects/ai-chatbot` | Project 03 details + labeled example conversation and step-by-step server-side request timeline. |
| `/lab` | **Follow a Node.js request** live Express API Lab using synthetic read-only records, validated inputs, real HTTP statuses (`200`, `404`, `400`), measured client RTT, and per-stage server trace timings. |
| `/resume` | Print-friendly résumé generated from the single-source-of-truth data module with **Print / Save as PDF**. |

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

This runs both:
- **Vite frontend:** `http://localhost:5173` (proxies `/api` to port `3001`)
- **Express API Lab server:** `http://localhost:3001`

### Available Scripts

- `npm run dev` — Starts both Express API server and Vite frontend concurrently
- `npm run dev:web` — Frontend only
- `npm run dev:api` — Express API server only
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run build` — Production build (`tsc && vite build`)
- `npm run preview` — Preview production build locally
- `npm run start` — Start Express API server

## 3D Controls & Accessibility

- **WASD / Arrow Keys:** Move
- **Click & Drag:** Look around (Pointer Lock exit with `Escape`)
- **Shift:** Sprint
- **Space:** Jump
- **E:** Interact with nearest landmark, Guild doors, or API Lab desk
- **M:** Open Village Map with instant travel & 6-stop Guided Tour
- **Quality Presets:** `Low`, `Medium`, `High`, `Ultra` (all portfolio content remains available on every preset and in `/recruiter` if WebGL is unavailable)
- **Reduced Motion & Audio:** Reduced-motion toggle + optional Web Audio ambient brook soundscape (**OFF by default**)
- **Mobile:** Intro and actions stack above a landscape 3D preview; virtual joystick + jump/interact controls appear in explore mode

## Environment Variables (`.env.example`)

- `PORT` (default `3001`) — Express API Lab port
- `ALLOWED_ORIGINS` — Comma-separated CORS origins
- `VITE_API_BASE_URL` — Optional API base URL (leave blank to use same-origin or Vite dev proxy)
- `GEMINI_API_KEY` — Optional server-side key only; never prefix with `VITE_` or expose in browser code

## Asset Credits

- **3D Voxel Architecture & World Geometry:** Original procedural Three.js / React Three Fiber geometry crafted for *Crafted by Code*.
- **Pixel-Art Surface Textures:** Original procedural HTML5 Canvas 32×32 / 64×64 textures generated at runtime (`src/scene/textures/voxelAtlas.ts`).
- **Water, Waterfall & Sky Shaders:** Original custom GLSL shaders (`src/scene/shaders/`).
- **Ambient Soundscape:** Original procedural Web Audio API synthesizer (`src/scene/audio/ambientAudio.ts`).
- **Fonts:** Plus Jakarta Sans, Cormorant Garamond, JetBrains Mono, Silkscreen (Google Fonts, SIL Open Font License 1.1).
- **Icons:** `lucide-react` (ISC License).

## Missing Optional Materials (Add When Available)

- Real **GitHub profile URL** (intentionally hidden until provided; never inferred from LinkedIn)
- Official **PDF résumé** file (current `/resume` route generates a clean printable version directly from `src/data/portfolio.ts`)
- Project **repository URLs**, live demo URLs, and real screenshots
- Official **certificate previews**, completion dates, and credential IDs for:
  - MERN Stack Developer — Apna College
  - Node.js Certification — Nimap Infotech

## Testing Notes

Verified via `tsc`, `vite build`, and live headless browser checks at `1280×720` and `390×844`:
- Zero console errors across `/`, `/recruiter`, `/lab`, `/projects/decentralized-evidence`, `/projects/social-media`, and `/resume`
- Live Express API Lab verified for `200` paginated list, `200` detail lookup, `404` unknown ID, and `400` invalid page with actual middleware/validation/handler/response stage traces
- Real-time SHA-256 hash comparison verified in **Has this file changed?**
- Two-pane messaging broadcast verified in **Social Media Platform**
- Print / Save as PDF résumé layout verified
- **Untested / hardware-dependent:** Physical GPU FPS benchmarks across `Low`–`Ultra` presets and real mobile hardware touch gestures (verified layout & renderer in desktop/mobile viewport emulation).

## Deployment

Leave deployment to the repository owner:
- Deploy `dist/` (from `npm run build`) to any static host (Vercel, Netlify, Cloudflare Pages) with SPA fallback to `index.html`.
- Deploy `server/index.js` to any Node.js host (Render, Railway, Fly.io) and set `VITE_API_BASE_URL` on the frontend build. Even without the backend deployed, the entire portfolio stays usable and `/lab` shows a clear offline fallback.
