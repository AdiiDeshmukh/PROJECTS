<div align="center">

# ☕ KOPPEE

### Coffee, elevated to art.

**A cinematic, luxury specialty-coffee experience built with React, TypeScript, Tailwind CSS, GSAP, Lenis & Framer Motion.**

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-111111?style=for-the-badge)](https://github.com/darkroomengineering/lenis)
[![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev)

<br/>

**🌐 Live preview:** [Open KOPPEE](https://01a274de-8f1e-7fe0-a08c-d7373019dcc1.arena.site/)

<br/>

> *Not a template. Not a clone. A handcrafted digital experience designed to feel like an Awwwards Site of the Day — warm cream paper, deep espresso ink, soft gold light, and motion that always has a reason.*

</div>

---

## ✨ Table of Contents

- [Overview](#-overview)
- [Design Philosophy](#-design-philosophy)
- [Feature Tour](#-feature-tour)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Customisation Guide](#-customisation-guide)
- [Motion & Performance Architecture](#-motion--performance-architecture)
- [Accessibility](#-accessibility)
- [Browser Support](#-browser-support)
- [Deployment](#-deployment)
- [Project Status & Next Steps](#-project-status--next-steps)
- [Credits](#-credits)
- [License](#-license)

---

## 🔍 Overview

**KOPPEE** is a premium coffee-brand website for a fictional specialty roastery based in **Koregaon Park, Pune, India**. It pairs editorial luxury typography with cinematic scroll motion, tactile product interactions, and a fully functional storefront flow.

The experience is built around a warm, organic visual language — **cream paper, espresso ink, forest green, muted olive, and soft gold** — with generous whitespace, oversized serif headlines, and restrained motion.

> **Prices are displayed in Indian Rupees (₹ / INR).**

### At a glance

| | |
|---|---|
| **Brand** | KOPPEE — Coffee, elevated to art |
| **Location** | Lane 7, Koregaon Park, Pune, Maharashtra 411001, India |
| **Currency** | INR (₹), formatted with `en-IN` grouping |
| **Type** | Cormorant Garamond (serif) + Manrope (sans) |
| **Architecture** | Single-page React SPA with reusable components |
| **Build output** | Self-contained `dist/index.html` (via `vite-plugin-singlefile`) |
| **Deployment** | Vercel, Netlify, GitHub Pages, or any static host |

---

## 🎨 Design Philosophy

The site was designed to feel like a **luxury brand experience**, not a coffee shop menu.

- **Editorial typography** — oversized Cormorant Garamond headlines with italic accents, paired with Manrope for clean, legible UI.
- **Warm material palette** — cream `#F8F5F0`, beige `#EFE6D8`, coffee `#5C4033`, espresso `#241A17`, forest `#4F6B57`, olive `#6B705C`, and gold `#D4AF37`.
- **Whitespace as a design element** — generous section padding, split layouts, and deliberate breathing room.
- **Layered depth** — soft shadows, ambient radial glows, floating cards, and subtle paper grain (desktop only).
- **Motion with restraint** — every animation is tied to scroll, hover, or a state change. Nothing moves just to move.
- **Craft details** — a custom typographic wordmark, animated coffee steam, a rotating editorial seal, and a circular dark-mode reveal.

---

## ✨ Feature Tour

### 🏠 Hero
- Massive masked line-by-line headline reveal
- Cinematic coffee visual with animated steam
- Desktop mouse parallax on the hero image, floating roast card, and rotating seal
- Interactive signature coffee card that opens the product modal
- Animated scroll cue and giant outlined `KOPPEE` watermark

### 📖 Interactive Story
- Sticky split-screen editorial layout on desktop
- Scroll-synced image crossfades between three chapters
- Clickable chapter indicators that smooth-scroll to each chapter
- Dedicated inline images on mobile and tablet

### ☕ Coffee Showcase
- Six signature single-origin coffees with origin, tasting notes, roast level, weight, and ₹ price
- Desktop 3D tilt, image parallax, and glass-reflection shine
- Keyboard-accessible cards that open a full product detail modal

### 🛒 Storefront
- Filterable product grid: **All / Espresso / Filter / Blends / Cold Brew**
- Animated filtering with layout transitions
- Quick-add to bag from the grid
- Product detail modal with:
  - Tasting notes, altitude, process, roast meter, brew guide
  - Grind selector: Whole Bean, Espresso, Pour Over / V60, French Press, South Indian Filter
  - Quantity stepper
- Slide-over shopping bag with:
  - Quantity controls and remove
  - Free-shipping progress meter (₹1,500 threshold)
  - ₹99 flat shipping below the threshold
  - INR subtotal, shipping, GST-inclusive total
  - Persisted in `localStorage`
  - Order-confirmation state

### 🗺️ Coffee Journey Timeline
- Six stages: Farm → Harvest → Roast → Grind → Brew → Serving
- Scroll-scrubbed gold progress spine with a traveling luminous marker
- Alternating editorial layout with a responsive mobile spine

### 🌗 Dark Mode
- Animated sun ↔ crescent-moon toggle
- Circular reveal using the **View Transitions API** when supported
- Smooth CSS colour-transition fallback for other browsers
- Respects `prefers-color-scheme` on first visit
- Saves the user's choice in `localStorage`
- Inline pre-paint theme script prevents a flash of the wrong theme

### 🖼️ Gallery
- Balanced four-column editorial grid (two columns on mobile)
- Hover captions and zoom
- Full-screen lightbox with keyboard navigation, swipe gestures, and a photo counter

### 💬 FAQ
- Animated accordion with proper `aria-expanded` / `aria-controls`
- Sticky editorial heading on desktop

### 📞 Contact & Footer
- Pune roastery address with Google Maps link
- Email and opening hours
- Working contact form with success state
- Independent newsletter signup with a `PUNE10` welcome code
- Legal dialog for Privacy, Terms, and Shipping
- Monumental outlined `KOPPEE` footer wordmark

### 🖱️ Custom Cursor (desktop only)
- Smooth GSAP inertia and interpolation
- Context-aware states: default, link, **View**, gold CTA, timeline
- Automatically adapts contrast over dark sections and dark mode
- Completely disabled on touch devices and for reduced-motion users

### 📱 Mobile Experience
- Native momentum scrolling (Lenis is desktop-only)
- Full-screen animated mobile menu with staggered links
- Touch-friendly targets, 16px form inputs to prevent iOS zoom
- Safe-area padding for notched devices
- Swipeable gallery lightbox
- Reduced GPU work: static grain, radial gradients instead of heavy blurs, lazy images

---

## 🧱 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [React 19](https://react.dev) | Component architecture and state |
| **Language** | [TypeScript 5.9](https://www.typescriptlang.org) | Strict, typed codebase |
| **Build tool** | [Vite 7](https://vite.dev) | Fast dev server and production build |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) | Utility-first design system with semantic theme tokens |
| **Animation** | [GSAP 3](https://gsap.com) + ScrollTrigger | Scroll timelines, scrub, counters, cursor inertia |
| **UI motion** | [Framer Motion 15](https://www.framer.com/motion) | Layout transitions, modals, drawers, theme toggle |
| **Smooth scroll** | [Lenis](https://github.com/darkroomengineering/lenis) | Desktop inertia scrolling synced to ScrollTrigger |
| **Icons** | [Lucide](https://lucide.dev) | Lightweight, consistent icon set |
| **Utilities** | `clsx` + `tailwind-merge` | Safe conditional class merging |
| **Single-file build** | `vite-plugin-singlefile` | Inlines JS/CSS into one `dist/index.html` |
| **Photography** | [Pexels](https://www.pexels.com) | Responsive coffee, farm, and café imagery |
| **Fonts** | Google Fonts | Cormorant Garamond + Manrope |

> **Note:** Three.js, Spline, Lottie, and Radix/shadcn were intentionally **not** included. They would add significant weight without improving this experience. The motion system uses GSAP and Framer Motion, which are purpose-built for this kind of site.

---

## 📁 Project Structure

```text
.
├── index.html                     # SEO meta, fonts, favicon, pre-paint theme script
├── package.json                   # Dependencies and npm scripts
├── package-lock.json              # Commit this for reproducible installs
├── tsconfig.json                  # Strict TypeScript configuration
├── vite.config.ts                 # Vite + React + Tailwind + single-file plugin
├── README.md
├── .gitignore
└── src/
    ├── main.tsx                   # React entry point + ErrorBoundary
    ├── App.tsx                    # Experience shell, Lenis, overlays, cart state
    ├── index.css                  # Tailwind import, theme tokens, keyframes, utilities
    ├── data.ts                    # ⭐ All brand, product, and editorial content
    ├── context/
    │   └── ThemeContext.tsx       # Light/dark state, View Transitions, persistence
    ├── utils/
    │   ├── cn.ts                  # clsx + tailwind-merge helper
    │   └── currency.ts            # Indian Rupee (₹ / INR) formatting
    └── components/
        ├── Cursor.tsx             # Desktop custom cursor
        ├── Navbar.tsx             # Floating nav, scroll-spy, mobile menu
        ├── ThemeToggle.tsx        # Animated sun/moon theme switch
        ├── Hero.tsx               # Hero section
        ├── Sections.tsx           # Marquee, Story, Showcase, Journey, Shop, Stats, FAQ
        ├── Gallery.tsx            # Masonry-style gallery + lightbox
        ├── ContactFooter.tsx      # Contact form, newsletter, footer, legal dialog
        ├── ShopOverlays.tsx       # Coffee detail modal + shopping bag drawer
        ├── MotionPrimitives.tsx   # Reveal, SectionHead, Price, SafeImage
        └── ErrorBoundary.tsx      # Graceful runtime error fallback
```

### Architecture notes

- **`src/data.ts` is the single source of truth** for brand details, prices, products, journey stages, gallery items, FAQs, and legal copy.
- **Semantic theme tokens** (`--bg-primary`, `--text-primary`, `--accent-gold`, etc.) live in `src/index.css`, so dark mode is a token swap rather than scattered utility overrides.
- **Motion primitives** are centralised in `MotionPrimitives.tsx` so reveals, headings, prices, and images stay consistent.
- **Overlays** (coffee modal, cart drawer, gallery lightbox, legal dialog) use a single scroll-lock effect in `App.tsx`, preventing background scroll and Lenis conflicts.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 20.19+ or 22.12+** (required by Vite 7)
- **npm 9+** (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The build outputs a **single self-contained `dist/index.html`** with all JavaScript and CSS inlined. This makes deployment extremely simple.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Production build to `dist/` (run `npx tsc --noEmit` for type checking) |
| `npm run preview` | Serve the production build locally |
| `npx tsc --noEmit` | Run a strict TypeScript check without emitting files |

---

## 🎛️ Customisation Guide

### 1. Change prices, products, or copy

Open **`src/data.ts`**. Everything is typed and centralised.

```ts
export const BRAND = {
  name: "KOPPEE",
  email: "hello@koppee.coffee",
  address: "Lane 7, Koregaon Park, Pune, Maharashtra 411001, India",
  shortAddress: "Koregaon Park, Pune, India",
  hours: "Mon–Sat, 8:00–20:00 IST",
  freeShippingThreshold: 1500,
  // ...
};
```

To change a coffee price, edit its `price` field in **Indian Rupees**:

```ts
{
  id: 1,
  name: "Midnight Reserve",
  price: 1450, // ₹1,450 — formatted automatically
  // ...
}
```

### 2. Change colours

Edit the theme tokens in **`src/index.css`**:

```css
:root {
  --bg-primary: #F8F5F0;
  --text-primary: #241A17;
  --accent-gold: #D4AF37;
  /* ... */
}

.dark {
  --bg-primary: #120D0B;
  --text-primary: #F5EFE6;
  --accent-gold: #E2C15A;
  /* ... */
}
```

### 3. Replace photography

All images are defined in the `IMG` object in **`src/data.ts`** using a helper that generates responsive `srcSet` URLs:

```ts
function pexels(id: number, alt: string, defaultWidth = 960): ImageAsset {
  // generates 480w / 800w / 1200w variants
}
```

Replace the Pexels IDs with your own image URLs, or update the helper to point at your own asset folder.

### 4. Change the logo

The wordmark is plain text (`KOPPEE`) in `Navbar.tsx`, `Hero.tsx`, and the footer. To use an SVG logo, replace the text span with an `<img>` or inline `<svg>`.

### 5. Change the favicon

The typographic `K` favicon is an inline SVG data URI in **`index.html`**.

### 6. Add a real payment flow

The cart and checkout are currently **front-end only**. To accept real orders, connect:

- A payment gateway such as **Razorpay** (UPI, cards, net banking)
- A backend or serverless function to create orders and verify payments
- An email/CRM integration for the contact and newsletter forms

---

## ⚡ Motion & Performance Architecture

### Motion strategy

| Concern | Approach |
|---|---|
| Scroll reveals | Framer Motion `whileInView` with IntersectionObserver |
| Timeline scrub | GSAP ScrollTrigger with `scrub` and `invalidateOnRefresh` |
| Sticky story sync | GSAP `matchMedia` — desktop only |
| Filter transitions | Framer Motion `AnimatePresence` + `layoutId` |
| Modals & drawers | Framer Motion spring/eased transitions |
| Theme switch | View Transitions API + CSS fallback |
| Cursor | GSAP `quickSetter` and a single RAF ticker |

### Performance choices

- **Lenis is desktop-only.** Mobile keeps native momentum scrolling, which is smoother and more battery-efficient.
- **Custom cursor, 3D tilt, and mouse parallax are disabled on touch devices.**
- **Heavy full-screen animated grain is desktop-only.** Mobile uses a static, lightweight texture.
- **Radial gradients replace expensive `filter: blur()` blobs.**
- **Images are lazy-loaded** with responsive `srcSet`, `sizes`, and `decoding="async"`.
- **The hero image is prioritised** with `loading="eager"` and `fetchPriority="high"`.
- **ScrollTrigger ignores mobile resize** to prevent address-bar jitter.
- **GSAP contexts and ScrollTriggers are cleaned up** on unmount.
- **Timers are cleared** on unmount to avoid state updates after teardown.
- **`prefers-reduced-motion` is respected** across CSS and JavaScript.

---

## ♿ Accessibility

- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`, `address`, `figure`
- Logical heading hierarchy (`h1` → `h2` → `h3`)
- Visible keyboard focus rings via `:focus-visible`
- Keyboard-operable coffee cards, filters, accordions, and gallery
- `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-modal`, and `aria-live` where relevant
- Escape closes the mobile menu, modals, drawer, lightbox, and legal dialog
- Arrow keys navigate the gallery lightbox
- Form inputs have associated labels (visually hidden where appropriate)
- Colour contrast tuned for both light and dark themes
- Reduced-motion support
- `ErrorBoundary` prevents a blank screen on unexpected runtime errors

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge (latest) | ✅ Full experience |
| Safari 16.4+ | ✅ Full experience (View Transitions supported) |
| Safari 15 | ✅ Full experience with CSS theme fallback |
| Firefox (latest) | ✅ Full experience with CSS theme fallback |
| iOS Safari 16+ | ✅ Native scrolling, touch interactions |
| Android Chrome | ✅ Native scrolling, touch interactions |

> The View Transitions API is progressive enhancement. If unavailable, dark mode still switches smoothly using a synchronized CSS colour transition.

---

## ☁️ Deployment

### Vercel

1. Import the repository.
2. Framework preset: **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy.

### Netlify

```bash
npm run build
```

Publish the `dist` directory. No server configuration is required.

### GitHub Pages

Because the build is a **single self-contained `dist/index.html`**, you can publish it directly:

```bash
npm run build
# Copy dist/index.html to your Pages branch or use a Pages action
```

### Any static host

Upload `dist/index.html` — that's it. There are no external JS or CSS bundles to configure.

---

## 🧭 Project Status & Next Steps

### ✅ Complete

- Full responsive single-page experience
- Light/dark mode with animated transition
- INR pricing and Pune, India branding
- Product modal, grind selection, and persistent cart
- Gallery lightbox with keyboard and swipe support
- Accessible FAQ, forms, and legal dialogs
- Strict TypeScript and clean production build

### 🔜 Recommended next steps

- [ ] Connect Razorpay / UPI for real checkout
- [ ] Add a backend for contact and newsletter submissions
- [ ] Replace placeholder social URLs in `src/data.ts`
- [ ] Add a real favicon and social share image (`og:image`)
- [ ] Add automated tests (Vitest + React Testing Library)
- [ ] Add Playwright visual regression tests
- [ ] Set up Lighthouse CI in GitHub Actions

---

## 🙏 Credits

- **Photography:** [Pexels](https://www.pexels.com) contributors
- **Typography:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [Manrope](https://fonts.google.com/specimen/Manrope) via Google Fonts
- **Animation:** [GSAP](https://gsap.com), [Framer Motion](https://www.framer.com/motion), [Lenis](https://github.com/darkroomengineering/lenis)
- **Icons:** [Lucide](https://lucide.dev)
- **Design & development:** KOPPEE Coffee Co.

---

## 📄 License

© 2026 **KOPPEE Coffee Co.** All rights reserved.

This project is provided as a demonstration experience. Replace this section with your preferred license (MIT, Apache 2.0, or a proprietary license) before publishing.

---

<div align="center">

<br/>

### ☕ Made with patience, roasted in Pune.

**KOPPEE — Coffee, elevated to art.**

<br/>

[⬆ Back to top](#-koppee)

</div>

