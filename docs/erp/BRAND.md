# HCS Brand Foundation

Source of truth: the marketing site at `/var/www/clients/client1/web1/web`
(Next.js, www.hostedservices.cloud), especially `app/globals.css`, `DESIGN.md`
and `public/images/logo.png`.

## Identity

- Name: **Hosted Cloud Services**, abbreviated **HCS**
- Sub-brand: **Veyra** stays as the name of the AI assistant
- Descriptor: South African cloud, telecom and AI infrastructure provider
- Website: https://www.hostedservices.cloud

## Colour

| Token | Value | Use |
| --- | --- | --- |
| brand-500 | `#198CFF` | Primary actions, links, focus |
| brand-600 | `#1570D0` | Active/pressed primary |
| brand-200 | `#8AC9F9` | Disabled primary, soft fills |
| signal-500 | `#f59e0b` | Warm accent, highlights |
| pulse-500 | `#06b6d4` | AI/data accent |
| deep | `#0a0b0d` | Dark surfaces, headings |
| deep-secondary | `#16181c` | Elevated dark surface |
| surface | `#ffffff` | Canvas |
| surface-soft | `#f7f7f7` | Section band |
| text-primary | `#0a0b0d` | Body headings |
| text-secondary | `#5b616e` | Body |
| text-muted | `#7c828a` | Captions |
| border | `#dee1e6` | Hairlines |
| border-light | `#eef0f3` | Soft dividers |

Marketing inspiration reference: `DESIGN.md` (a Coinbase-derived analysis with
HCS Blue as the single brand voltage). Keep blue scarce; do not paint whole
surfaces blue.

## Type

- Sans: **Outfit**
- Display: **Sora**
- Mono: **JetBrains Mono**

## Logo and icons

- Logo: `public/images/logo.png` on the marketing site
- Favicon/app icon conventions: `app/favicon.ico`, `app/apple-icon.png`
- Current ERP favicon is Workdo/Laravel-derived: `main-file/public/favicon.ico`
  and `main-file/resources/js/components/application-logo.tsx`

## Current ERP branding to replace

| Surface | Current |
| --- | --- |
| App name | Veyra (`resources/views/app.blade.php`, `.env` `APP_NAME`) |
| Primary | Teal `#00bfa5` |
| Ink | `#151632` |
| Sand/amber | `#ffb547` |
| Cloud | `#f6f7fb` |
| Sans | Manrope |
| Logo component | Laravel default SVG in `application-logo.tsx` |
| Module brand | Workdo |

## Proposed ERP token mapping

| ERP role | HCS token |
| --- | --- |
| primary | brand-500 `#198CFF` |
| primary-hover | brand-600 `#1570D0` |
| accent | signal-500 `#f59e0b` |
| ai-accent | pulse-500 `#06b6d4` |
| foreground | deep `#0a0b0d` |
| muted-foreground | text-secondary `#5b616e` |
| background | surface `#ffffff` |
| card | surface `#ffffff` |
| border | border `#dee1e6` |
| dark background | deep `#0a0b0d` |
| dark card | deep-secondary `#16181c` |
| font-sans | Outfit |
| font-display | Sora |
| font-mono | JetBrains Mono |

Dark mode inverts the surface scale around `deep` / `deep-secondary`; keep
brand-500 for actions and pulse-500 for AI affordances.
