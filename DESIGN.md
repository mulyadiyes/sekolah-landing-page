# Design Brief

## Direction

Warm Educational Excellence — Indonesian school landing page conveying trust, professional growth, and accessible, community-centered learning.

## Tone

Warm, inviting, and professional yet approachable; editorial elegance with organic spacing that feels like a premium educational institution, not corporate sterility.

## Differentiation

Layered card-based sections with deliberately varied surface treatments and warm ambient shadows create visual hierarchy and rhythm that guides the viewer through the school's story.

## Color Palette

| Token           | OKLCH           | Role                                      |
| --------------- | --------------- | ----------------------------------------- |
| background      | 0.96 0.015 75   | Warm cream primary canvas                 |
| foreground      | 0.2 0.03 50     | Deep warm brown body text                 |
| primary         | 0.45 0.12 30    | Terracotta for leadership, strength, CTAs |
| accent          | 0.5 0.1 160     | Sage green for growth, learning, nature   |
| secondary       | 0.92 0.02 75    | Warm beige for section alternation        |
| muted           | 0.92 0.02 75    | Soft backgrounds for grouping             |
| card            | 0.98 0.01 75    | Pure warm white for card elevation        |

## Typography

- Display: Lora — elegant serif for headings, brings authority and timelessness
- Body: DM Sans — clean, modern sans-serif for accessibility and reading comfort
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl md:text-5xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Warm subtle shadows (`.shadow-warm`) on cards and sections create floating, stacked depth; stronger shadows (`.shadow-elevated`) on interactive elements; no flat elements except text-only backgrounds.

## Structural Zones

| Zone      | Background           | Border                   | Notes                                                    |
| --------- | -------------------- | ------------------------ | -------------------------------------------------------- |
| Header    | `bg-card` with border | subtle warm bottom       | Navigation with logo, sticky or fixed, shadow accent    |
| Hero      | `bg-gradient-primary` | —                        | Full-width hero with tagline, primary CTA (Daftar Sekarang) |
| Content   | alternating `bg-background` and `.section-alternate` | — | Section backgrounds vary; cards lift with `.shadow-warm` |
| Footer    | `bg-secondary`        | subtle warm top border   | Links, social, copyright; anchor/ground the page        |

## Spacing & Rhythm

Generous vertical gaps between sections (6rem, 4rem) create breathing room; within-section padding is consistent (2rem on mobile, 4rem desktop); card internal spacing (1.5rem) is tighter to encourage grouping.

## Component Patterns

- Buttons: Terracotta primary (`bg-primary text-primary-foreground`), rounded-lg, hover darkens, shadow-warm on hover
- Cards: Rounded-lg, cream background (`bg-card`), shadow-warm, border-border subtle
- Badges: Small, rounded-full, muted background with foreground text, used for program tags

## Motion

- Entrance: `.fade-in` (0.6s ease-in-out) on section load, staggered cascade for card grids
- Hover: smooth color transition on buttons (0.3s), slight scale on cards (transform: scale(1.02))
- Decorative: None; motion is purposeful and functional only

## Constraints

- Never use raw hex or rgb colors; always use CSS tokens via `oklch(var(--*))`
- Cards must have visible `bg-card` distinction from sections
- Warm tones only; no cool blues or purples
- Body text contrast must exceed 5:1 on all backgrounds
- Buttons always use semantic primary/accent colors, never secondary

## Signature Detail

Warm analog color harmony (cream + terracotta + sage) paired with typographic elegance (Lora serif displays) creates a distinctive, premium-but-approachable aesthetic rarely seen in school websites — it signals confidence in educational quality while remaining welcoming to families.
