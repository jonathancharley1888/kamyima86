# kamyima86

Marketing site for **Kamiya 86** — a steakhouse & Asian dining experience.
Built with React + TypeScript + Vite, Tailwind CSS, and GSAP scroll animations.

## Requirements

- Node.js 18+ (built/tested on Node 24)
- npm

## Run locally (development)

```bash
npm install
npm run dev
```

Vite dev server runs on http://localhost:3000

## Build for production

```bash
npm run build
```

Outputs the static site to `dist/`.

## Preview the production build

```bash
npm run preview
```

Serves the contents of `dist/` on http://localhost:4173

## Emergency demo (dist only — no Node required)

If you only have the `dist/` folder (or Node/npm is unavailable), serve the
static build directly with Python:

```bash
cd dist
py -m http.server 8080        # Windows
# or:  python3 -m http.server 8080   (macOS / Linux)
```

Then open http://localhost:8080

## Project structure

```
app/
├── public/images/      # all site images (served at /images/...)
├── src/
│   ├── sections/       # page sections (BambooHero, FeaturedDishes, MenuCategories,
│   │                   #   AboutExperience, Testimonials, HoursContact, Footer, ...)
│   ├── hooks/          # useScrollAnimation (GSAP ScrollTrigger)
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── vite.config.ts      # base: './' for portable static hosting
```
