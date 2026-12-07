---
name: "Jubail Corp — Industrial Studio"
description: "Bilingual (EN/AR) 3D-inspired architectural & industrial coatings B2B design system for Jubail Corporation Trading Co."
---

## Overview

Jubail Corp — Industrial Studio balances precision petrochemical engineering with clean gallery-grade product presentation. Designed for procurement managers, industrial contractors, and architectural specifiers across Saudi Arabia's Eastern Province, the system pairs warm mineral limestone surfaces with deep petrochemical teal and terracotta-copper accents. Full bilingual support (English LTR and Arabic RTL) is built into the typographic hierarchy and spatial grid.

The visual direction blends **Minimalism** (generous breathing room, crisp studio drop shadows, zero visual clutter) with **Corporate / Modern** structure (clear B2B hierarchy, tabular technical specifications, and tactile 3D product renders).

## Colors

The palette anchors on a warm mineral limestone surface (`#FAF9F7`) that keeps 3D-rendered coatings pails and drums as the undisputed focal point. Deep petrochemical teal (`#003A3E` / `#0F5257`) conveys industrial authority, while terracotta-copper (`#A04013`) highlights key B2B actions and split-peek carousel accents.

- **Primary:** Deep petrochemical teal for primary CTAs, active filters, and brand authority.
- **Secondary:** Terracotta-copper for high-priority RFQ highlights and split-peek strip accents.
- **Status & Slide Tints:** Semantic open/closed branch indicators and subtle studio background shifts for the 4-brand hero showcase.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  whatsapp: "#15803D"
  on-whatsapp: "#FFFFFF"
  carbon: "#0A0A0A"
  carbon-card: "#141414"
  carbon-elevated: "#1C1C1C"
  carbon-border: "#2A2A2A"
  on-carbon: "#FFFFFF"
  on-carbon-muted: "#A3A3A3"
  jct-turquoise: "#009E8E"
  on-jct-turquoise: "#0A0A0A"
  jct-yellow: "#FACC15"
  on-jct-yellow: "#0A0A0A"
  swatch-crimson: "#B91C1C"
  swatch-slate: "#475569"
  studio-mint: "#F2FBF9"
  studio-ivory: "#FEFCE8"
  studio-grey: "#F4F6F6"
  studio-carbon: "#0A0A0A"
  roller-canvas: "#F7F5F0"
  slide-jotun: "#EFF4F5"
  slide-jotun-peek: "#0F5257"
  slide-hempel: "#F1F3F6"
  slide-hempel-peek: "#1E3A5F"
  slide-sigma: "#F6F2EE"
  slide-sigma-peek: "#A04013"
  slide-chem: "#F2F5F1"
  slide-chem-peek: "#2C4C3E"
  light:
    primary: "#007A6E"
    on-primary: "#FFFFFF"
    primary-container: "#009E8E"
    on-primary-container: "#0A0A0A"
    secondary: "#A04013"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBCE"
    on-secondary-container: "#5A1C00"
    tertiary: "#50290C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBC7"
    on-tertiary-container: "#311300"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9F7"
    on-background: "#1A1C1B"
    surface: "#FAF9F7"
    surface-dim: "#DADAD8"
    surface-bright: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F1"
    surface-container: "#EFEEEC"
    surface-container-high: "#E9E8E6"
    surface-container-highest: "#E3E2E0"
    on-surface: "#1A1C1B"
    surface-variant: "#DBE4E5"
    on-surface-variant: "#404849"
    outline: "#707979"
    outline-variant: "#BFC8C9"
    inverse-surface: "#2F3130"
    inverse-on-surface: "#F1F1EF"
    inverse-primary: "#96D0D6"
  dark:
    primary: "#96D0D6"
    on-primary: "#00363A"
    primary-container: "#0F5257"
    on-primary-container: "#FFFFFF"
    secondary: "#FFB599"
    on-secondary: "#5A1C00"
    secondary-container: "#872E00"
    on-secondary-container: "#FFDBCE"
    tertiary: "#F8B991"
    on-tertiary: "#4D2609"
    tertiary-container: "#6B3F20"
    on-tertiary-container: "#FFDBC7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E3E2E0"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383938"
    surface-container-lowest: "#0D0E0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#292A29"
    surface-container-highest: "#343534"
    on-surface: "#E3E2E0"
    surface-variant: "#404849"
    on-surface-variant: "#BFC8C9"
    outline: "#899293"
    outline-variant: "#404849"
    inverse-surface: "#E3E2E0"
    inverse-on-surface: "#2F3130"
    inverse-primary: "#2B676C"
```

## Typography

A trilingual-ready typographic system pairing **Plus Jakarta Sans** (ultra-bold display and clean geometric body) for English with **IBM Plex Sans Arabic** for seamless RTL Arabic rendering, and **Space Mono** for pack sizes, ASTM/ISO standards, and SKU metadata. Every level above 32px provides a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 64px
    fontWeight: 800
    lineHeight: 70px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 54px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  arabic-display:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: 0px
  arabic-display-mobile:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: 0px
  arabic-body:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

A fluid 12-column grid capped at `1320px` on desktop with generous `96px` vertical section rhythm for an airy studio showcase feel. Mobile collapses cleanly to 1-column stacks with `20px` horizontal margins and `48px` section breaks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  section-mobile: 48px
  page-margin: 32px
  page-margin-mobile: 20px
```

## Elevation & Depth

Surfaces rely on tonal contrast (`surface` -> `surface-container-lowest` `#FFFFFF`) and soft, diffused studio shadows rather than heavy borders. Bento cards and product cards sit borderless on `#FFFFFF` over `#FAF9F7` with subtle ambient lift. 3D product renders cast soft, realistic elliptical studio drop shadows directly beneath their base.

## Shapes

Soft architectural geometry: `24px` (`xl`) for Bento Division cards and drawer/modal sheets, `16px` (`lg`) for catalog product cards and branch hub cards, `9999px` (`full`) for all primary/secondary pill CTAs, filter chips, and carousel controls.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Smooth, physical studio transitions. Carousel slide changes and 3D product tilt/float transitions use a decelerated cubic-bezier curve (`400ms`), while hover states and filter chips respond crisply within `150ms`. Only `transform`, `opacity`, and `background-color` are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  hero-slide:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  drawer-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, technical, and direct — written for B2B procurement engineers and contractors in Saudi Arabia. Avoid marketing fluff; lead with ASTM/ISO standards, pack sizes, and branch availability.
- **Capitalisation:** Sentence case for body copy and descriptions; concise Title Case for product names, brand divisions, and primary CTAs.
- **Button and action labels:** Action-oriented verb phrases (`Explore Catalog`, `Add to Quote List`, `Send via WhatsApp`, `Download Profile`).
- **Numbers & Units:** Tabular numerals (`tabular-nums`) for pack sizes (`20L`, `18L`, `200L Drum`), operating hours (`06:30 AM – 08:30 PM`), and quote counts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
