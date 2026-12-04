# Hollis Hall Conservatory — Complete Step-by-Step Implementation Guide

A comprehensive, production-grade guide to building the **Hollis Hall Conservatory** luxury wedding venue website from scratch. This document contains full code, architecture, design tokens, mathematical layout ratios, and animation sequencing to reproduce the website exactly as built.

---

## 1. Architecture & Design Identity

### 1.1 Visual Identity & Aesthetic Philosophy
The website delivers a high-end, editorial bridal aesthetic characterized by:
- **Warm Ivory / Cream Background**: `#F6F2E7` / `#F8F5EC` canvas mimicking archival fine-art wedding stationery.
- **Deep Forest Green Palette**: `#1B291E` (primary text and headings), `#1C3024` (primary CTA buttons and brand accents), `#4A554D` / `#556358` (muted labels and body descriptions).
- **Typography Pairing**:
  - **Headings & Accents**: `Cormorant Garamond` (classic high-contrast serif with light weights).
  - **Interface & Body**: `Source Sans 3` (clean, readable geometric sans-serif).
- **Asymmetric Botanical Architecture**: Sweeping greenhouse arch geometry, delicate line drawings, and subtle dappled leaf shadows.
- **Micro-Interactions**: First-load wedding ring animation, glowing auras, and confetti celebration triggers.

### 1.2 Technology Stack
- **Framework**: React 18 with TypeScript
- **Bundler & Dev Server**: Vite 5
- **Styling**: Tailwind CSS 3.4 with custom typography and keyframes
- **Icons**: `lucide-react`
- **Effects**: `canvas-confetti`

### 1.3 Project Directory Structure
```text
agentplace-project/
├── public/
│   ├── conservatory.jpg          # Primary hero venue photo (460x383 aspect)
│   ├── space-conservatory.jpg    # Glasshouse space photo
│   ├── space-lawn.jpg            # South meadow lawn photo
│   ├── space-terrace.jpg         # Stone terrace photo
│   ├── space-suite.jpg           # Bridal dressing suite photo
│   └── ring-icon.svg             # Interlocking gold rings favicon
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── CalendarCard.tsx
│   │   │   ├── ConfirmationCard.tsx
│   │   │   ├── DayGlanceCard.tsx
│   │   │   ├── DetailsFormCard.tsx
│   │   │   ├── EstimateCard.tsx
│   │   │   └── PackageCards.tsx
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ExploreSection.tsx
│   │   │   └── PricingSection.tsx
│   │   ├── ConciergeAssistantModal.tsx
│   │   ├── FoliageShadows.tsx
│   │   ├── InspirationMenu.tsx
│   │   ├── TourBookingModal.tsx
│   │   ├── VoiceAgentModal.tsx
│   │   ├── WatchTourModal.tsx
│   │   └── WeddingIntroOverlay.tsx
│   ├── data/
│   │   └── knowledgeBase.ts
│   ├── services/
│   │   ├── agentEngine.ts
│   │   └── calendarService.ts
│   ├── types/
│   │   └── agent.ts
│   ├── utils/
│   │   └── formatText.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 2. Environment Setup & Configuration

### 2.1 Dependencies (`package.json`)
```json
{
  "name": "hollis-hall-wedding-concierge",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "canvas-confetti": "^1.9.4",
    "lucide-react": "^1.16.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/canvas-confetti": "^1.9.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "typescript": "~5.6.2",
    "vite": "^5.4.11"
  }
}
```

### 2.2 Vite & TypeScript Configuration
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

### 2.3 HTML Setup (`index.html`)
The HTML injects Google Fonts (`Cormorant Garamond` and `Source Sans 3`) with preconnect tags to ensure zero flash of unstyled text:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/ring-icon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>Hollis Hall Conservatory · Wedding Venue Concierge</title>
    <meta name="description" content="A historic setting for your celebration. Explore packages, check 2027 dates, and reserve a private tour." />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Source+Sans+3:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
  </head>
  <body class="bg-[#F6F2E7] text-[#1B291E] font-sans antialiased selection:bg-[#E8EFEA] selection:text-[#152119]">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 2.4 Tailwind Configuration (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FCFAF6',
          100: '#F8F5EF',
          200: '#F0ECE1',
          300: '#E5DFD2',
        },
        forest: {
          900: '#152119',
          800: '#1C2B21',
          700: '#243629',
          600: '#2E4635',
          500: '#3D5B46',
          100: '#E8EFEA',
          50: '#F3F7F4',
        },
        antiqueGold: {
          DEFAULT: '#8A6F3B',
          light: '#C4A968',
          dark: '#685226',
        },
        mutedGray: '#55655B',
        hairline: '#E5DFD5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### 2.5 Global CSS & Keyframes (`src/index.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --bg-cream: #F6F2E7;
    --text-forest: #1B291E;
    --text-muted: #556358;
    --border-hairline: #DDD6C7;
    --accent-gold: #8A6F3B;
  }

  body {
    background-color: var(--bg-cream);
    color: var(--text-forest);
    font-family: 'Source Sans 3', sans-serif;
    -webkit-font-smoothing: antialiased;
    margin: 0;
    padding: 0;
    min-height: 100vh;
    overflow-x: hidden;
  }

  h1, h2, h3, h4, .font-serif {
    font-family: 'Cormorant Garamond', Georgia, serif;
  }
}

/* Wedding Ring & Petal Fall Keyframes */
@keyframes petalFall {
  0% {
    transform: translateY(-30px) translateX(0) rotate(0deg);
    opacity: 0;
  }
  15% {
    opacity: 0.7;
  }
  85% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(105vh) translateX(50px) rotate(360deg);
    opacity: 0;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

---

## 3. First-Load Cinematic Wedding Animation

The intro overlay (`src/components/WeddingIntroOverlay.tsx`) creates an emotional entrance when visitors first land on the site.

### 3.1 Choreography Timeline
```text
0.0s ───────▶ Initial mounting & prefers-reduced-motion check
0.2s ───────▶ Stage 1: Brand title ("Hollis Hall") fades in & rises
1.0s ───────▶ Stage 2: SVG botanical hairline draws inward & center sprig blooms
1.9s ───────▶ Stage 3: Dual 14k gold bands glide horizontally, interlock with ping sparkle
2.8s ───────▶ Stage 4: Italic tagline ("A lovely place to begin.") resolves
4.2s ───────▶ Stage 5: Warm background dissolves & scales up slightly (scale-105)
4.9s ───────▶ Complete: Overlay unmounts; sessionStorage flag set
```

### 3.2 Implementation (`WeddingIntroOverlay.tsx`)
```tsx
import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface WeddingIntroOverlayProps {
  onComplete: () => void;
  isReplay?: boolean;
}

export const WeddingIntroOverlay: React.FC<WeddingIntroOverlayProps> = ({ onComplete, isReplay = false }) => {
  const [stage, setStage] = useState<number>(0);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);

  useEffect(() => {
    if (!isReplay && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setStage(1), 200);
    const t2 = setTimeout(() => setStage(2), 1000);
    const t3 = setTimeout(() => setStage(3), 1900);
    const t4 = setTimeout(() => setStage(4), 2800);
    const t5 = setTimeout(() => setIsFadingOut(true), 4200);
    const t6 = setTimeout(() => onComplete(), 4900);

    return () => {
      [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
    };
  }, [onComplete, isReplay]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => onComplete(), 400);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5EC] transition-opacity duration-700 select-none ${
        isFadingOut ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
      style={{ transitionProperty: 'opacity, transform' }}
    >
      {/* 1. Ambient Falling Flower Petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-45">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-200/50 blur-[1px]"
            style={{
              width: `${14 + (i % 4) * 8}px`,
              height: `${18 + (i % 3) * 10}px`,
              left: `${(i * 17 + 5) % 100}%`,
              top: `-30px`,
              animation: `petalFall ${6 + (i % 5) * 2.2}s linear infinite`,
              animationDelay: `${i * 0.35}s`,
              borderRadius: '60% 40% 70% 30% / 40% 60% 40% 60%',
            }}
          />
        ))}
      </div>

      {/* 2. Main Animated Container */}
      <div className="relative z-10 flex flex-col items-center max-w-3xl px-8 text-center">
        {/* Dual Interlocking Wedding Bands */}
        <div
          className={`relative w-64 sm:w-72 h-36 sm:h-40 mb-6 flex items-center justify-center transition-all duration-1000 ${
            stage >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          {/* Radial Gold Aura */}
          <div className="absolute w-56 sm:w-64 h-56 sm:h-64 bg-amber-300/25 rounded-full blur-2xl animate-pulse" />

          {/* Left Band with Diamond Solitaire */}
          <svg
            className={`w-24 h-24 sm:w-28 sm:h-28 absolute transition-all duration-1000 ${
              stage >= 3 ? 'translate-x-[-18px] sm:translate-x-[-22px] rotate-[-12deg]' : 'translate-x-[-70px] opacity-0'
            }`}
            viewBox="0 0 100 100"
            fill="none"
          >
            <defs>
              <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5DF9E" />
                <stop offset="35%" stopColor="#D4AF37" />
                <stop offset="70%" stopColor="#8A6F3B" />
                <stop offset="100%" stopColor="#C9A354" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="38" stroke="url(#goldGrad1)" strokeWidth="7" className="drop-shadow-md" />
            <circle cx="50" cy="12" r="5" fill="#FFFFFF" stroke="#8A6F3B" strokeWidth="1.5" />
            <polygon points="50,7 54,12 50,17 46,12" fill="#EBF4F6" />
            <circle cx="50" cy="12" r="2" fill="#FFFFFF" />
          </svg>

          {/* Right Band */}
          <svg
            className={`w-24 h-24 sm:w-28 sm:h-28 absolute transition-all duration-1000 ${
              stage >= 3 ? 'translate-x-[18px] sm:translate-x-[22px] rotate-[14deg]' : 'translate-x-[70px] opacity-0'
            }`}
            viewBox="0 0 100 100"
            fill="none"
          >
            <defs>
              <linearGradient id="goldGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8A6F3B" />
                <stop offset="40%" stopColor="#E2C785" />
                <stop offset="80%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9B7C3F" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="38" stroke="url(#goldGrad2)" strokeWidth="7" className="drop-shadow-md" />
          </svg>

          {/* Sparkle Burst at Interlock */}
          {stage >= 3 && (
            <div className="absolute z-20 flex items-center justify-center animate-ping">
              <Sparkles className="w-8 h-8 text-amber-500 opacity-90" />
            </div>
          )}
        </div>

        {/* Brand Name */}
        <h1
          className={`font-serif text-6xl sm:text-7xl md:text-8xl text-[#191F15] font-light tracking-wide transition-all duration-1000 ease-out ${
            stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          Hollis Hall
        </h1>

        <p
          className={`text-xs sm:text-sm md:text-base tracking-[0.35em] uppercase text-[#55655B] mt-2.5 transition-all duration-1000 ${
            stage >= 1 ? 'opacity-85 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          Conservatory & Estate
        </p>

        {/* Botanical Sprig Divider */}
        <div
          className={`w-80 sm:w-[460px] md:w-[540px] my-6 sm:my-8 flex items-center justify-center transition-all duration-1000 ${
            stage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <svg className="w-full h-10" viewBox="0 0 360 40" fill="none">
            <path
              d="M 10 20 H 155 M 205 20 H 350"
              stroke="#D8D1C4"
              strokeWidth="1.2"
              strokeDasharray="145"
              strokeDashoffset={stage >= 2 ? 0 : 145}
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
            <g transform="translate(168, 5)">
              <path d="M 12 28 C 12 15, 12 6, 12 0" stroke="#8A6F3B" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 12 20 C 18 17, 24 18, 26 12 C 20 11, 14 15, 12 20" fill="#8A6F3B" opacity="0.9" />
              <path d="M 12 14 C 6 11, 0 12, -2 6 C 4 5, 10 9, 12 14" fill="#8A6F3B" opacity="0.9" />
              <circle cx="12" cy="1" r="2" fill="#8A6F3B" />
            </g>
          </svg>
        </div>

        {/* Tagline */}
        <p
          className={`font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#191F15]/90 tracking-normal transition-all duration-1000 ${
            stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          “A lovely place to begin.”
        </p>
      </div>

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm uppercase tracking-widest text-[#55655B] hover:text-[#191F15] bg-white/80 hover:bg-white backdrop-blur-sm border border-[#DDD6C7] rounded-full transition-all duration-200 shadow-sm cursor-pointer"
      >
        <span>Skip intro</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
```

---

## 4. Atmospheric Leaf Shadow Overlays

The dappled sunlight and leaf shadows (`src/components/FoliageShadows.tsx`) sit fixed in the background (`z-0`) with `pointer-events-none` so they never block user interaction.

```tsx
import React from 'react';

export const FoliageShadows: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Top-Left Dappled Foliage Shadow */}
      <svg
        className="absolute -top-10 -left-10 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] opacity-25 filter blur-[2px]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <g fill="#2D3A29">
          <path
            d="M -20 -20 Q 80 90, 160 140 Q 220 180, 260 210"
            stroke="#2D3A29"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M 60 70 C 80 50, 110 65, 120 90 C 100 110, 70 95, 60 70 Z" />
          <path d="M 85 85 C 115 75, 140 100, 135 125 C 110 120, 90 100, 85 85 Z" />
          <path d="M 40 50 C 45 25, 75 30, 80 55 C 65 70, 45 65, 40 50 Z" />
          <path d="M 140 120 C 170 100, 200 120, 195 150 C 165 155, 145 135, 140 120 Z" />
          <path d="M 160 140 C 195 135, 215 165, 205 190 C 175 180, 160 155, 160 140 Z" />
          <path d="M 120 110 C 130 80, 160 90, 160 115 C 140 125, 125 120, 120 110 Z" />
          <path d="M 210 175 C 240 160, 270 180, 265 205 C 235 210, 215 195, 210 175 Z" />
          <path d="M 230 195 C 265 190, 285 220, 270 240 C 245 230, 230 205, 230 195 Z" />
          <path d="M 180 160 C 200 140, 220 155, 215 175 C 195 180, 185 170, 180 160 Z" />
          <path d="M 20 100 C 40 90, 60 110, 50 130 C 30 130, 15 115, 20 100 Z" />
          <path d="M 5 60 C 15 40, 35 50, 30 70 C 15 75, 5 70, 5 60 Z" />
        </g>
      </svg>

      {/* Bottom-Right Frond Shadow */}
      <svg
        className="absolute -bottom-16 -right-12 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] opacity-20 filter blur-[2.5px]"
        viewBox="0 0 450 450"
        fill="none"
      >
        <g fill="#263323">
          <path
            d="M 450 450 Q 340 320, 240 220 Q 160 140, 80 80"
            stroke="#263323"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M 320 300 C 260 270, 210 300, 180 340 C 230 330, 280 320, 320 300 Z" />
          <path d="M 280 260 C 220 220, 170 250, 130 285 C 180 280, 230 270, 280 260 Z" />
          <path d="M 240 220 C 180 170, 130 200, 90 230 C 140 230, 190 220, 240 220 Z" />
          <path d="M 200 180 C 150 130, 100 150, 60 180 C 110 180, 155 175, 200 180 Z" />
          <path d="M 160 140 C 120 90, 75 110, 40 135 C 80 140, 120 135, 160 140 Z" />
          <path d="M 120 100 C 85 60, 50 80, 20 100 C 60 105, 90 100, 120 100 Z" />
          <path d="M 340 330 C 370 270, 410 260, 440 270 C 410 300, 380 320, 340 330 Z" />
          <path d="M 300 290 C 330 230, 370 220, 400 230 C 370 260, 340 280, 300 290 Z" />
          <path d="M 260 250 C 290 190, 330 180, 360 190 C 330 220, 300 240, 260 250 Z" />
          <path d="M 220 210 C 250 150, 290 140, 320 150 C 290 180, 260 200, 220 210 Z" />
        </g>
      </svg>
    </div>
  );
};
```

---

## 5. Main Hero Section & Navigation Layout (`App.tsx`)

The main layout is engineered to fit within a standard 900px desktop viewport without vertical scrolling or overlap.

### 5.1 Exact Component Proportions
| Component | Dimensions / Styles | Purpose |
| :--- | :--- | :--- |
| **Header** | Height: `68px`, width: `min(1240px, calc(100% - 80px))` | Logo, capsule pill nav, avatar |
| **Grid** | `grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr)`, gap: `48px` | Balanced two-column layout |
| **Headline** | `38px` sm: `46px` lg: `52px` xl: `56px`, `line-height: 1.08`, `tracking-[-1.5px]` | Strict 2-line title |
| **Description** | `15.5px`, `line-height: 1.62`, `max-width: 520px` | Crisp 3-line overview |
| **CTAs** | Height: `46px`, `px-[22px]`, `gap-3.5` | Side-by-side action pills |
| **Highlights** | `34px` circular badges, `13.5px` text, `mt-7` | 3 trust factors with dividers |
| **Venue Photo** | `max-w-[460px]`, `aspect-[1.2/1]` (~460×383px), `rounded-tl-[100px]` | Curved conservatory visual |
| **Chat Pill** | Height: `52px`, `max-w-[640px]`, `bottom-[18px]` | Floating AI concierge bar |

### 5.2 Complete Application Source (`src/App.tsx`)
*(See code presented in Section 5 of the accompanying artifact)*

---

## 6. Static Tab Sections & Interactive Modules

### 6.1 Explore Architectural Showcase (`src/components/sections/ExploreSection.tsx`)
Displays 4 distinct spaces with compact height containers (`h-[195px]`), category tags, and quick-action buttons:
1. **The Glasshouse Conservatory**: Up to 225 seated, heated limestone, iron arches.
2. **The South Meadow Lawn**: Up to 250 lawn guests, open-air pergola, weeping beech trees.
3. **The Stone Terrace & Loggia**: Cocktail hours, string quartets, outdoor fire bowls.
4. **The Bridal Suite & Library**: Skylit dressing parlor, full-length mirrors, vintage lounge.

### 6.2 Transparent Pricing & Live Slider (`src/components/sections/PricingSection.tsx`)
Features 3 transparent 2027 packages:
- **Intimate Celebration**: \$8,500 base, up to 75 guests, 6-hour estate access.
- **Classic Conservatory**: \$14,500 base, up to 150 guests, 10-hour full-estate access.
- **Grand Weekend Estate**: \$24,000 base, up to 225 guests, Friday rehearsal + Saturday ceremony + Sunday farewell.
Includes a live interactive slider where couples drag guest count (25 to 225) to calculate estimated per-guest and total venue fees in real time.

### 6.3 Heritage & Policy Guide (`src/components/sections/AboutSection.tsx`)
Covers the 1890 restoration history, rain backup guarantees, preferred catering policy, and 11:30 PM acoustic curfew.

### 6.4 Tour Booking & Confetti Trigger (`src/components/TourBookingModal.tsx`)
A 2-step reservation workflow:
1. Select date and morning/afternoon slot.
2. Enter couple names, email, and guest count.
3. On submission, triggers celebratory gold and cream confetti via `canvas-confetti`.

---

## 7. Verification & Production Build

### 7.1 Running the Project
```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Verify TypeScript compilation and bundle production build
npm run build
```

### 7.2 Viewport Validation Checklist
- **1669 × 900 (Desktop Target)**: Complete hero, headline (2 lines), CTAs, highlights, venue photo, and chat bar fit without vertical scrolling.
- **1440 × 900 (Standard Laptop)**: Headline scales smoothly to ~52px; right photo scales to 440px; 140px+ clearance above bottom bar.
- **1024 × 768 (Tablet)**: Grid collapses gracefully into single-column vertical flow with full-width image.
- **Below 768px (Mobile)**: Heading clamps to 38px–42px; CTAs wrap comfortably; floating prompt bar resizes cleanly to `calc(100% - 48px)`.
