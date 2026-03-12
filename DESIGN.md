# Design System — Monochrome Defense Aesthetic

A reusable design language for building premium, dark-themed intelligence/defense/enterprise applications.
Inspired by: Palantir, Anduril, Smack.ai, Apple's spatial design.

---

## 1. Design Philosophy

**Three core principles:**

1. **Restraint over decoration** — Every element earns its place. No gradients, no colorful accents, no visual noise. Let the content speak through negative space and precise typography.
2. **Information hierarchy through weight** — Use font-weight, size, and opacity (not color) to create visual hierarchy. Bold cream text for primary info, light gray for secondary, dim gray for tertiary.
3. **Atmosphere through subtlety** — The perspective grid, floating SVGs, and particle effects create a sense of a *live command center* without being distracting. They operate at 5-15% opacity — barely visible, but you'd feel their absence.

---

## 2. Color Palette

```css
:root {
  /* Backgrounds (darkest to lightest) */
  --black:       #000000;   /* Page background */
  --near-black:  #0a0a0a;   /* Card backgrounds */
  --dark-gray:   #111111;   /* Hover states */
  --mid-dark:    #1a1a1a;   /* Secondary panels */
  --mid-gray:    #2a2a2a;   /* Borders, dividers */
  --gray:        #3a3a3a;   /* Active borders */

  /* Text (lightest to dimmest) */
  --white:       #ffffff;   /* Avoid — too harsh */
  --cream:       #f5f3ee;   /* Primary headings only */
  --baby-white:  #e8e6e1;   /* Body text, default */
  --off-white:   #cccccc;   /* Secondary text */
  --silver:      #999999;   /* Descriptions, paragraphs */
  --light-gray:  #666666;   /* Labels, captions, metadata */
}
```

### Rules:
- **Never use pure white (#fff) for text** — it's too harsh on dark backgrounds. Use `--cream` or `--baby-white`
- **Never use blue, green, or any chromatic color** — the entire identity comes from monochrome
- **Borders are always subtle** — `rgba(255,255,255,0.05)` to `var(--mid-gray)` max
- **Hover = slightly lighter background + slightly brighter border**, never a color change

---

## 3. Typography

```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### Font Usage Rules

| Element | Font | Weight | Size | Color | Tracking |
|---------|------|--------|------|-------|----------|
| Hero title | Inter | 800 | clamp(3.5rem, 8vw, 7rem) | `--cream` | -0.03em |
| Section title | Inter | 700 | clamp(2.2rem, 4.5vw, 3.5rem) | `--cream` | -0.02em |
| Body text | Inter | 300 | 0.9-1.05rem | `--silver` | normal |
| Labels/Tags | JetBrains Mono | 500 | 0.65rem | `--light-gray` | 0.2-0.3em |
| Code/Tech | JetBrains Mono | 400 | 0.72rem | `--silver` | 0.05em |
| Buttons | Inter | 600 | 0.8rem | varies | 0.1em |

### Key Decisions:
- **Section labels** always use mono font, ALL CAPS, 0.3em letter-spacing — creates a "classified document" feel
- **Headings use negative letter-spacing** (-0.02 to -0.03em) for tightness at large sizes
- **Body text is always weight 300** (light) — reads elegantly on dark backgrounds
- **Line height: 1.6-1.8** for body text, **0.95-1.1** for headings

---

## 4. Layout Patterns

### 4.1 Section Structure (Repeatable)
Every section follows this skeleton:
```
┌─────────────────────────────────┐
│ ── 01 — SECTION LABEL           │  mono, caps, dim
│                                  │
│ Big Bold                         │  heading, cream
│ Section Title.                   │
│                                  │
│ Description paragraph that       │  silver, light weight
│ explains what this section is.   │
│                                  │
│ ┌──────────────────────────────┐ │
│ │     CONTENT GRID/CARDS       │ │  80px margin-top
│ └──────────────────────────────┘ │
└─────────────────────────────────┘
```

### 4.2 Grid Patterns Used

**2-column vision grid:**
```css
grid-template-columns: 1fr 1fr;
gap: 80px;
```

**3-column domain/capability grid:**
```css
grid-template-columns: repeat(3, 1fr);
gap: 1px;                          /* 1px gap = visible border effect */
background: var(--mid-gray);       /* Gap becomes the border */
border: 1px solid var(--mid-gray);
```
> The 1px-gap-with-background trick creates perfectly uniform borders without individual card borders.

**4-column stat grid:**
```css
grid-template-columns: repeat(4, 1fr);
gap: 1px;
background: var(--mid-gray);
```

**Stacked layer cards:**
```css
grid-template-columns: 200px 1fr;  /* icon | content */
```

### 4.3 Responsive Breakpoints

| Breakpoint | Target | Key Changes |
|------------|--------|-------------|
| 1024px | Tablet | 2-col grids, smaller hero, arch nodes wrap |
| 768px | Mobile | 1-col everything, hide nav links, hero stats = grid |
| 480px | Small phone | Even smaller fonts, 1-col stats |

---

## 5. Component Patterns

### 5.1 Cards
```css
.card {
  padding: 48px 36px;
  border: 1px solid var(--mid-gray);       /* subtle border */
  background: rgba(255, 255, 255, 0.01);   /* barely tinted */
  transition: all 0.4s ease;
}
.card:hover {
  border-color: var(--gray);
  background: rgba(255, 255, 255, 0.03);   /* slightly brighter */
}
```

### 5.2 Buttons
```css
/* Primary — filled, cream on black */
.btn-primary {
  padding: 14px 32px;
  background: var(--cream);
  color: var(--black);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: none;
}

/* Secondary — outlined, transparent */
.btn-secondary {
  padding: 14px 32px;
  background: transparent;
  color: var(--baby-white);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### 5.3 Section Labels
```css
.section-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--light-gray);
  display: flex;
  align-items: center;
  gap: 12px;
}
.section-label::before {
  content: '';
  width: 24px;
  height: 1px;
  background: var(--light-gray);  /* small dash before label */
}
```

### 5.4 Dividers
```css
.divider {
  height: 1px;
  background: linear-gradient(
    to right, transparent, var(--mid-gray), transparent
  );
}
```

---

## 6. Animation Patterns

### 6.1 Scroll Reveal
```css
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```
Triggered by IntersectionObserver at `threshold: 0.1`.

### 6.2 Stagger Delays
```css
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
/* ... etc */
```

### 6.3 Hover Transitions
Always `transition: all 0.3s ease` or `0.4s ease`. Never instant, never slow.

### 6.4 Background Animations
- **Perspective grid**: Canvas with vanishing point grid lines, 0.04-0.08 opacity
- **Floating SVGs**: CSS `@keyframes` with gentle translate/rotate, 18-30s duration
- **Particles**: Canvas dots with connections, opacity 0.05-0.3, speed 0.3px/frame
- **Scan line**: Subtle horizontal gradient moving down the canvas at 0.02px/ms

---

## 7. SVG Illustration Style

All defense SVGs follow these rules:
```css
svg {
  fill: none;                        /* wireframe only */
  stroke: var(--baby-white);         /* cream stroke */
  stroke-width: 0.8;                 /* thin lines */
  opacity: 0.10 - 0.18;             /* atmospheric, not prominent */
}
```

- **All illustrations are wireframe/outline** — never filled
- **Stroke-dasharray** used for secondary details (radar arcs, panel lines)
- **Opacity range: 0.05-0.18** — visible but never dominant
- See SVG definitions in `main.ts` for jet, carrier, drone, satellite, radar templates

---

## 8. Navigation Pattern

```css
.nav {
  position: fixed;
  backdrop-filter: blur(0px);        /* transparent at top */
  transition: all 0.4s ease;
}
.nav.scrolled {
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(20px);       /* frosted glass on scroll */
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
```

Nav links: mono-like (0.8rem, 0.12em tracking, uppercase, `--silver` color).

---

## 9. How to Reuse This System

### For a new project:
1. Copy the CSS variables (Section 2) into your root stylesheet
2. Import Inter + JetBrains Mono from Google Fonts
3. Apply the section skeleton pattern (Section 4.1) to every page section
4. Use the card, button, and label component patterns (Section 5)
5. Add scroll reveal with IntersectionObserver (Section 6)
6. Set background to `#000`, body color to `var(--baby-white)`

### What to change per project:
- **SVG illustrations** — match the domain (medical, finance, space, etc.)
- **Section content** — different headings, descriptions, stats
- **Hero canvas** — could be particles, grid, starfield, waveform, etc.

### What NOT to change:
- **Color palette** — the monochrome palette IS the brand
- **Typography scale** — Inter/JetBrains Mono, weight 300 for body, 700-800 for headings
- **Card hover behavior** — subtle background + border shift, not color
- **Transition timing** — always 0.3-0.8s, cubic-bezier for reveals
