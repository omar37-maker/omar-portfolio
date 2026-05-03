# Omar Mohamed — Portfolio

Professional portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Design
- Dark theme with gold (#C9A84C) accent inspired by Cairo
- Custom cursor with smooth follower animation  
- Typewriter role animation in hero
- Animated skill bars triggered on scroll
- Marquee ticker of tech stack
- Scroll progress bar
- Grain overlay texture
- Geometric SVG background patterns

## Tech Stack
- **Next.js 14** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility styling
- **Framer Motion** — All animations (scroll-triggered, hover, stagger)
- **Google Fonts** — Cormorant Garamond (display) + Syne (body) + DM Mono

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production
```bash
npm run build
npm start
```

## Deploy (Vercel)
```bash
npm i -g vercel
vercel
```

## Customization
- Edit contact info in `src/app/components/Contact.tsx`
- Update project URLs in `src/app/components/Projects.tsx`  
- Adjust skill levels in `src/app/components/Skills.tsx`
- Change colors in `src/app/globals.css` (CSS variables)

## Sections
1. **Hero** — Animated name, typewriter role, CTA buttons
2. **Marquee** — Scrolling tech stack ticker
3. **About** — Summary + stats grid
4. **Experience** — Timeline with animated entries
5. **Projects** — Featured + grid cards with hover effects
6. **Skills** — Animated progress bars + certifications
7. **Contact** — Email CTA + social links
