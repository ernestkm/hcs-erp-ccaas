# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** HCS ERP
**Generated:** 2026-12-24 12:01:36
**Category:** Productivity Tool
**Design Dials:** Density 8/10 (Dense / Dashboard)

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1570D0` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#198CFF` | `--color-secondary` |
| On Secondary | `#FFFFFF` | `--color-on-secondary` |
| Accent/CTA | `#F59E0B` | `--color-accent` |
| On Accent/CTA | `#0A0B0D` | `--color-on-accent` |
| Background | `#FFFFFF` | `--color-background` |
| Foreground | `#0A0B0D` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#0A0B0D` | `--color-card-foreground` |
| Muted | `#F7F7F7` | `--color-muted` |
| Muted Foreground | `#5B616E` | `--color-muted-foreground` |
| Border | `#DEE1E6` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#198CFF` | `--color-ring` |

**Color Notes:** HCS brand palette from `docs/erp/BRAND.md` overrides the generated teal recommendation. Keep HCS Blue scarce; use brand-600 `#1570D0` for text-bearing primary surfaces to preserve 4.5:1 white-text contrast. Dark surfaces use `#0A0B0D` / `#16181C`; AI accents use `#06B6D4`; warm accent uses `#F59E0B`.

### Typography

- **Heading Font:** Sora
- **Body Font:** Outfit
- **Mono Font:** JetBrains Mono
- **Mood:** enterprise, saas, b2b, professional, accessible, editorial, technical
- **Google Fonts:** Outfit (body), Sora (display), JetBrains Mono (data/code)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

### Spacing Variables

*Density: 8/10 — Dense / Dashboard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `2px` / `0.125rem` | Tight gaps |
| `--space-sm` | `4px` / `0.25rem` | Icon gaps, inline spacing |
| `--space-md` | `8px` / `0.5rem` | Standard padding |
| `--space-lg` | `12px` / `0.75rem` | Section padding |
| `--space-xl` | `16px` / `1rem` | Large gaps |
| `--space-2xl` | `24px` / `1.5rem` | Section margins |
| `--space-3xl` | `32px` / `2rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

- Use the shared `Button` primitive (`resources/js/components/ui/button.tsx`) so variants stay consistent.
- Default height 36px (`h-9`), small 32px (`h-8`), large 40px (`h-10`). Radius 8px.
- Primary: `#1570D0` background with white text; hover 90% opacity, no layout-shifting transforms.
- Outline: white background, `#DEE1E6` border, soft hover background; focus-visible ring `#198CFF` 2px with offset.
- Every button has `cursor-pointer`, a visible focus ring, and a reduced-motion-safe 150ms transition.

```css
.hcs-btn-primary {
  background: #1570D0;
  color: #FFFFFF;
  min-height: 36px;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 150ms ease;
  cursor: pointer;
}

.hcs-btn-primary:hover {
  background: rgba(21, 112, 208, 0.9);
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid rgba(222, 225, 230, 0.7);
  border-radius: 12px;
  padding: 16px; /* 20px on sm+ */
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: box-shadow 200ms ease, border-color 150ms ease;
}
```

### Inputs

```css
.input {
  height: 40px;
  padding: 8px 12px;
  border: 1px solid #DEE1E6;
  border-radius: 8px;
  font-size: 14px;
  background: #FFFFFF;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.input:focus-visible {
  border-color: #198CFF;
  outline: none;
  box-shadow: 0 0 0 3px rgba(25, 140, 255, 0.25);
}

.input[aria-invalid="true"] {
  border-color: #DC2626;
}
```

### Tables

- Sticky header row: 36px height, 12px uppercase semibold tracking-wider, `#F7F7F7` surface.
- Dense body cells: 12px horizontal / 10-12px vertical padding; row hover `muted/40`.
- Sortable headers use real `<button>` elements and `aria-sort` on the `<th>`.
- Wrap tables in `overflow-x-auto` and set a sensible min width on small screens.
- Pagination uses a `<nav aria-label="Table pagination">` with `aria-current="page"` on the active page.

### Modals

```css
.modal-overlay {
  background: rgba(10, 11, 13, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Flat Design

**Keywords:** 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy

**Best For:** Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate

**Key Effects:** No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

### Page Pattern

**Pattern Name:** App Shell (Sidebar + Filterable Data Table + Detail Panel)

- **Conversion Strategy:** Internal application workflow — optimize for scan speed, keyboard navigation, and data density rather than marketing conversion.
- **CTA Placement:** Toolbar action buttons (no marketing hero or trial CTA)
- **Section Order:** Sidebar / Top Navigation > Filter & Search Bar > KPI / Status Strip > Primary Data Table > Detail Panel

---

## Anti-Patterns (Do NOT Use)

- ❌ Complex onboarding
- ❌ Slow performance

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
