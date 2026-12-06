# ASK Foundation — Landing Page

A bright, minimal landing page for ASK Foundation, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. Light and dark mode included.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build && npm start`. Deploys to Vercel as-is.

Requires Node.js 18.18 or newer.

## Before you launch — checklist

| What | Where |
| --- | --- |
| **Logo** — replace the placeholder mark | Put the logo in `public/logo.svg` (or `.png`) and follow the comment in `components/ui/Logo.tsx`. Also replace `public/favicon.svg`. |
| **Photos** — the images in `public/images/` are labelled placeholders | Replace each file, keeping the same name (or update paths in `lib/content.ts`). Suggested size: hero 1920×1080, mission 1200×1440, stories 1000×1250. Use photos you have permission to use. |
| **Impact numbers** — placeholder figures | `lib/content.ts` → `stats`. Set `isPlaceholder: false` once they're verified, which removes the on-page notice. |
| **Stories** — illustrative examples | `lib/content.ts` → `stories`. Use real, consented stories, then set `isPlaceholder: false`. |
| **Contact details & domain** | `lib/content.ts` → `site` (email, phone, address, url). |
| **Social links** | `lib/content.ts` → `socials`. Instagram is already set to @a.s.k.foundation. |
| **Donate button** | All “Donate” buttons scroll to the closing section. Point them at your payment page (Paystack, Flutterwave, Stripe, etc.) by changing the `href`s in `components/sections/FinalCTA.tsx`, `Hero.tsx`, `GetInvolved` options in `lib/content.ts`, and `Navbar.tsx`. |

## Project structure

```
app/
  layout.tsx        Fonts, SEO metadata, theme bootstrap script
  page.tsx          Assembles the sections
  globals.css       Colour tokens for light + dark themes
components/
  Navbar.tsx        Floating glass navbar + animated mobile menu
  Footer.tsx
  ThemeProvider.tsx Light/dark state (remembers choice, follows OS by default)
  Providers.tsx     Theme + Framer Motion config (respects reduced motion)
  sections/         Hero, ImpactStats, Mission, Programs, ImpactStories, GetInvolved, FinalCTA
  ui/               Button, Reveal (scroll animations), CountUp, Logo, ThemeToggle, SectionHeading
lib/
  content.ts        ALL copy, numbers, stories and links — edit here
  motion.ts         Shared animation timings and variants
public/images/      Placeholder photos
```

## Theming

Colours are CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark) and mapped to Tailwind names in `tailwind.config.ts` (`bg`, `ink`, `muted`, `green`, `coral`, …). Change a colour once there and it updates everywhere, in both themes.

The theme toggle is in the navbar. On first visit the site follows the visitor's device setting; once they pick, the choice is remembered. A small inline script in `layout.tsx` applies the theme before paint, so there's no flash.

## Accessibility & motion

- Semantic landmarks, skip link, labelled buttons, visible focus rings, 44px touch targets.
- All animations respect `prefers-reduced-motion` (via `MotionConfig reducedMotion="user"` and a CSS fallback).
- Impact numbers render their final values on the server; the count-up only plays for visitors with motion on.
