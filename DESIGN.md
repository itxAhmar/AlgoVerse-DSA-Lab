---
version: 2.0
name: "AlgoVerse"
description: "An interactive data structures and algorithms learning lab with a midnight liquid-glass visual language."
colors:
  primary: "#6C63FF"
  background: "#0B1020"
  surface: "#121A2E"
  cyan: "#4DD8F5"
  mint: "#A5F3D3"
  text: "#E8EEFF"
  muted: "#94A3C2"
  warning: "#F4B860"
typography:
  sans:
    fontFamily: "Manrope, system-ui, sans-serif"
  display:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
  mono:
    fontFamily: "DM Mono, ui-monospace, monospace"
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.25rem"
spacing:
  section-gap: "1.5rem"
  page-max: "100rem"
components:
  button: { }
  card: { }
  input: { }
  dialog: { }
---

# AlgoVerse Design System

## Overview

### Creative North Star

**A midnight algorithm instrument panel.** The interface borrows its visual language from observability consoles, scientific instruments, and illuminated glass: deep blue-black layers, precise mono labels, controlled luminous signals, and one recognizable orbital data-network signature in the landing hero. It should feel like a place to experiment, not a generic admin dashboard.

**v2 additions:** a real WebGL hero scene (glass cubes, data core, particles, network lines, mouse parallax) in `src/components/three/Hero3D.jsx`; a stylised glass guide, Muse, whose eyes track the pointer and whose expression changes with the work (`src/components/three/MuseGuide.jsx`, with a 2D fallback when WebGL is unavailable); 3D array blocks in the searching/sorting labs (`Array3D.jsx`, 2D/3D toggle). Three.js scenes are lazy-loaded. University of Layyah appears as a text + "UL" monogram mark (no official logo image is used).

### Product context and register

- **Audience and primary job:** Students and self-directed learners who need to understand, visualize, compare, and practice data structures and algorithms.
- **Target market(s) and evidence:** English-first educational project; no country-specific regulated workflow.
- **Locale(s) and language policy:** English UI; number and date display follows the browser locale.
- **Usage scene:** Desktop and laptop study sessions, with responsive access on mobile.
- **Register:** Hybrid. Home and creator pages use a more expressive brand register; learning, lab, data-entry, and report screens use a focused product register.
- **Memorable signature:** A glowing orbital graph around the AlgoVerse core mark, echoed by data traces and cyan/violet activity states.
- **Restraint:** Use glass, bloom, and motion selectively. Data panels remain readable; do not blur small text or animate essential controls excessively.
- **Anti-references:** Flat generic dashboard templates, oversaturated neon cyberpunk, pastel productivity cards, and decorative charts detached from real measurements.
- **Token ownership/runtime mapping:** This document defines accepted design intent and palette. `frontend/src/styles/global.css` is the canonical runtime token adapter; `:root` CSS custom properties map each semantic token directly to shared components. CSS variables are the implementation source; update this file and runtime values together when the system changes.

## Colors

The canvas is `#0B1020`, avoiding pure black. `#121A2E` is the core glass surface and `#6C63FF` is the primary action signal. `#4DD8F5` identifies active indices, data flow, and focus. `#A5F3D3` is reserved for successful outcomes and confirmed structure states. `#E8EEFF` is the primary reading color, while `#94A3C2` is secondary/muted text. `#F4B860` communicates caution and measured-race emphasis. Error uses a distinct soft coral (`#FF7F91`) in runtime CSS.

Borders use low-opacity cool periwinkle; elevated surfaces use layered blue-violet gradients rather than large bright panels. Do not encode status by color alone: pair it with text, icon, or shape. Chart colors must remain distinguishable from grid and axes. Focus is a visible cyan outline. Contrast pairings require manual verification against WCAG 2.2 AA before public production claims.

## Typography

- **Display:** Space Grotesk, used for headlines, page titles, and significant measurements.
- **Body:** Manrope, used for prose, controls, and navigation.
- **Utility/data:** DM Mono, used for indices, timing, code, metrics, and technical labels.
- Use sentence case for navigation and action labels; uppercase mono is limited to compact section metadata. Avoid long uppercase content. Preserve readable line lengths and avoid using mono for paragraph copy.

## Layout

The product shell uses a fixed desktop navigation rail and a fluid content stage. Content max-width is 100rem. Product pages use two-column layouts when data and controls benefit from side-by-side inspection, collapsing into one column below 700px. The landing page has a split hero and a distinctive orbital visualization. Controls maintain stable dimensions; data visualizers scroll horizontally when values exceed available space instead of shrinking bars to unreadable widths.

## Elevation & Depth

Glass is a functional surface, not a blanket effect: use translucent blue surfaces, fine cool borders, a subtle top highlight, and restrained shadow. Background atmosphere uses radial violet/cyan bloom and a faint grid. Avoid heavy backdrop blur on long text blocks or dense tables. Dialog and toast layers, if added later, must sit above navigation and preserve focus.

## Shapes

Controls use 9–10px radii; content surfaces use 16–20px radii; orbital core is circular. Borders are thin and cool-toned. The landing hero is the only high-expression composition; other panels retain a consistent restrained edge language.

## Components

### Foundational states

Buttons expose default, hover, focus-visible, active, disabled, and busy states. Inputs expose default, focus, and invalid states. Toasts use a stable bottom-right location and a semantic icon plus message. Loading labels do not resize buttons. Scrollbars remain visible and operable with one global baseline.

### Buttons and actions

One primary action per work area. Outline is secondary; ghost is tertiary. Destructive actions remain subdued until confirmation is needed. Labels name the action, e.g. “Run search”, “Save dataset”, or “Reset structure”.

### Data visualization

Array bars use violet as the default state, cyan for active comparisons, mint for finalized/success states, and readable index/value labels. Graph and tree states carry visible labels so state is not color-only. Charts must use actual backend measurements; never insert fabricated activity data.

## Motion

Motion reinforces state changes: subtle route fades, array bar transitions, step playback, hero orbital movement, and hover lift. Respect `prefers-reduced-motion`. No important information depends on animation.

## Accessibility and responsive behavior

Target WCAG 2.2 AA. Use native buttons, labels, inputs, selects, keyboard-visible focus, status text, minimum 24px hit areas (larger for primary touch actions), and responsive reflow. Mobile navigation is a dismissible drawer with an overlay. Reduced motion disables non-essential animation. Do not hide scrollbars.
