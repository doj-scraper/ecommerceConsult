# appConsult

A React + TypeScript consulting landing page for "Platform Modern" — a service offering modernization for parts distributors and repair suppliers running on legacy systems.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS + Shadcn UI components
- **Animations**: GSAP (with ScrollTrigger) + Framer Motion
- **Icons**: Lucide React

## Project Structure

```
src/
  App.tsx              # Main app, renders all sections
  sections/            # Page sections (Hero, Navigation, Process, etc.)
  components/ui/       # Shadcn UI reusable components
  hooks/               # Custom React hooks (useIsMobile)
  lib/                 # Utility functions
```

## Development

- Dev server runs on port 5000 (0.0.0.0)
- Command: `npm run dev`

## Deployment

- Target: Static site
- Build: `npm run build` → outputs to `dist/`

## Notes

- `ServiceArchitecture.tsx` exports both `ServiceArchitecture` (used by App.tsx) and `ComprehensiveArchitectureDiagram`
- `useIsMobile` hook lives in `src/hooks/use-mobile.ts`
