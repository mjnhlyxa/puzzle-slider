# 15-Puzzle Sliding Game — Design System

> Based on a clean, modern, focused puzzle interface. Dark background to make colored tiles pop.

## Colors

```css
:root {
  /* Backgrounds */
  --bg-page: #0f1117;           /* Page background — deep dark */
  --bg-surface: #1a1d27;       /* Cards, panels, modals */
  --bg-elevated: #242838;       /* Hover states, input backgrounds */

  /* Game board */
  --board-bg: #1e2230;          /* Puzzle grid background */
  --tile-bg: #3b82f6;           /* Blue tiles */
  --tile-text: #ffffff;         /* White tile numbers */
  --tile-hover: #2563eb;        /* Darker blue on hover (movable) */
  --tile-empty-border: #374151; /* Dashed border for empty */

  /* Accents */
  --primary: #3b82f6;           /* Blue — primary actions */
  --primary-hover: #2563eb;
  --secondary: #374151;        /* Gray — secondary actions */
  --secondary-hover: #4b5563;

  /* Semantic */
  --success: #10b981;           /* Green — win state */
  --error: #ef4444;             /* Red — give up, errors */
  --warning: #f59e0b;           /* Amber — caution */

  /* Text */
  --text-primary: #f9fafb;      /* White headings */
  --text-secondary: #9ca3af;    /* Gray body */
  --text-tertiary: #6b7280;    /* Muted labels */

  /* Misc */
  --border: #374151;            /* Borders and dividers */
  --shadow: rgba(0,0,0,0.4);    /* Card shadows */
}
```

## Typography

```css
/* Google Fonts: Outfit (headings) + Inter (body) */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

:root {
  --font-heading: 'Outfit', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;  /* Timer, stats */

  /* Size scale */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
}
```

## Spacing

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
}
```

## Border Radius

```css
:root {
  --radius-sm: 4px;       /* Badges, chips */
  --radius-md: 8px;       /* Cards, inputs */
  --radius-lg: 12px;      /* Modals, large cards */
  --radius-xl: 16px;      /* Large containers */
  --radius-full: 9999px;  /* Pills, avatars */
}
```

## Shadows

```css
:root {
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
  --shadow-md: 0 2px 8px rgba(0,0,0,0.4);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.5);
  --shadow-tile: 0 2px 4px rgba(0,0,0,0.25);
  --shadow-tile-hover: 0 4px 12px rgba(0,0,0,0.35);
}
```

## Breakpoints

```css
:root {
  --bp-mobile: 375px;     /* < 375px: phones portrait */
  --bp-tablet: 640px;     /* 640-1024px: tablets */
  --bp-desktop: 1024px;   /* > 1024px: desktop */
}

/* Mobile-first: grid scales from 280px (phone) to 360px (desktop) */
.grid-container {
  width: min(280px, calc(100vw - 32px));
}
@media (min-width: 375px) {
  .grid-container { width: 320px; }
}
@media (min-width: 428px) {
  .grid-container { width: 360px; }
}
```

## Component Dimensions

### Tile Sizes
| Viewport | Tile Size | Gap |
|----------|-----------|-----|
| < 375px | 60px | 3px |
| 375-428px | 72px | 4px |
| > 428px | 80px | 4px |

### Button Sizes
| Size | Height | Padding | Font |
|------|--------|---------|------|
| sm | 32px | 8px 12px | 14px |
| md | 40px | 12px 20px | 16px |
| lg | 48px | 16px 32px | 18px |

### Touch Targets
- Minimum: 44x44px (WCAG AA)
- All interactive tiles/me buttons meet this threshold at mobile sizes

## Motion

```css
:root {
  --transition-fast: 0.1s ease;
  --transition-normal: 0.15s ease;
  --transition-slow: 0.3s ease;
}

/* Tile slide animation */
.tile {
  transition: transform var(--transition-normal), box-shadow var(--transition-fast);
}
.tile:hover { transform: scale(1.05); }
.tile:active { transform: scale(0.98); }

/* Page transitions */
.page-enter { animation: slideUp 0.2s ease; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Win modal: scale in from center */
.modal-enter { animation: scaleIn 0.2s ease; }
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.9); }
  to   { opacity: 1; transform: scale(1); }
}
```

## Icon Set

Use **Lucide React** icons (consistent stroke weight, clean aesthetic):
- `Shuffle` — shuffle button
- `RotateCcw` — reset
- `Clock` — timer
- `Move` — move counter
- `Share2` — share button
- `ChevronLeft` — back arrow
- `Trophy` — leaderboard
- `X` — close modal
- `Check` — submit
- `AlertCircle` — error/warning
- `Confetti` — win celebration (custom or emoji)

## Design Principles

1. **Focus on the grid**: Grid should dominate the viewport (≥ 60% of above-fold content)
2. **High contrast tiles**: Blue on dark background for maximum legibility
3. **Instant feedback**: Every click/tap responds within 100ms (visual state change)
4. **Movable tiles obvious**: Adjacent tiles get a distinct hover (lift + glow)
5. **Non-intrusive chrome**: Header/footer are minimal, don't compete with the board
6. **Mobile-first**: Design for 375px, expand layout for desktop
