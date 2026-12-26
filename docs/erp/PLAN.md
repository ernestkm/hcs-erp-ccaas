# HCS ERP Modernization Plan

Status: Phase 0 complete · Phase 1 in progress
Owner: HCS engineering
Repo: `/root/erpgo-saas` (app in `main-file/`)
Deployed dev instance: `/var/www/clients/client1/web4/web` → https://erpdev.hostedservices.cloud

## Objective

Turn the installed Workdo ERP (currently branded "Veyra") into the HCS ERP:
HCS branding and design language, a coherent React/Inertia UI, and a
consolidated module set that matches how HCS actually sells cloud, telecom
and AI infrastructure.

## Ground rules

- Work in the repo; never edit the deployed copy directly. Deploy only after
  the verification gates pass.
- Every app command runs from `main-file/`.
- Treat `storage/installed` and the live databases as deployment state.
- Never run `app:install`, `migrate:fresh`, or package seeding against a
  database you do not own. Use the dedicated test database for tests.
- Keep changes reviewable: one module or one cross-cutting concern at a time.

## Baseline (verified 2026-12-23)

| Check | Result |
| --- | --- |
| `npm run build` | Passes (88s) after fixing non-executable `node_modules/.bin` shims |
| `./vendor/bin/pint --test` | Fails on many pre-existing files → format only changed files |
| `php artisan test --testsuite=Unit` | Passes |
| `php artisan test --filter=VeyraAccessTest` | Passes (35s) against `veyra_erp_test` |
| Repo `.env` DB | Stale: points at missing DB `test` and missing user `test` |
| Deployed DB | `veyra_erp_dev` exists in MariaDB, not registered in ISPConfig |

Local test command:

```bash
cd main-file
DB_HOST=localhost DB_USERNAME=root DB_PASSWORD= DB_DATABASE=veyra_erp_test php artisan test
```

## Brand source

Marketing site: `/var/www/clients/client1/web1/web` (Next.js, www.hostedservices.cloud)

- Name: Hosted Cloud Services (HCS)
- Blue `#198CFF`, signal amber `#f59e0b`, pulse cyan `#06b6d4`, deep `#0a0b0d`
- Fonts: Outfit (sans), Sora (display), JetBrains Mono (mono)
- Logo: `public/images/logo.png`

Current ERP branding to replace: Veyra, teal `#00bfa5`, ink `#151632`,
Manrope, Workdo module naming.

## Phases

### Phase 0 - Baseline and safety (done)
- [x] Restore php8.3-fpm, MariaDB, PM2 marketing site
- [x] Record baseline build/test/format state
- [x] Create safe `veyra_erp_test` database
- [ ] Back up `veyra_erp_dev` before schema work

### Phase 1 - REA discovery and product spec (in progress)
- [x] Module inventory from source (`docs/erp/INVENTORY.md`)
- [x] Recover live routes with REA (1,303 named routes, `docs/erp/LIVE-ROUTES.md`, `docs/erp/REA-FINDINGS.md`)
- [x] Read live schema of `veyra_erp_dev` (244 tables, `docs/erp/DB-SCHEMA.md`)
- [x] Create a superadmin test user for authenticated REA capture (`rea-test@hostedservices.cloud`, verified login)
- [x] Authenticated REA capture of the dashboard (`docs/erp/REA-FINDINGS.md`)
- [x] Authenticated REA capture of Wave 1 sample screens (Product items, Account dashboard)
- [x] Keep / replace / drop proposal per module (`docs/erp/MODULE-DECISIONS.md`)
- [ ] Target product spec for the first release

REA entry points: inspect the running app pages, capture browser scenarios,
analyze the shipped web bundle, compare static vs observed endpoints, compare
screenshots before/after changes.

### Phase 2 - Brand foundation
- [x] HCS design tokens applied to `resources/css/app.css` + Tailwind fonts (Outfit/Sora/JetBrains Mono)
- [x] App-name fallbacks switched from Veyra/WorkDo/ERPGo to HCS ERP in the frontend
- [x] Replace favicon + auth logo, and DB brand settings title/footer (storage logos still original)
- [x] Sub-brand decision: Veyra stays as the AI assistant name
- [x] Brand application guide (`docs/erp/BRAND.md`)

### Phase 3 - Shell and architecture
- [ ] Rebuild auth screens, sidebar, topbar, command palette, dashboard
- [ ] Decide namespace strategy (`Workdo\` → `Hcs\`) as a staged move
- [ ] Shared UI kit: tables, forms, filters, empty/error states

### Phase 4 - Module waves
Wave 1 (first release, confirmed): ProductService, Account, Lead, SupportTicket, AIAssistant
Wave 2: Pos, Quotation, Contract, Hrm, Timesheet, Calendar
Wave 3: Training, Performance, Recruitment, FormBuilder, Goal, BudgetPlanner, DoubleEntry
Wave 4: integrations (Slack, Telegram, Twilio, Zoom, Webhook, Calendar)
Payments: keep Payfast, Ozow, Stripe; drop the rest unless a market needs them.

Each module: spec → tests → UI rebuild → backend cleanup → review.

### Phase 5 - Release
- [ ] Stage on erpdev
- [ ] Full smoke + data integrity
- [ ] Cut over with rollback plan

## Typecheck notes

- `npm run build` does not typecheck `packages/workdo` TSX.
- A scoped `tsc` check of ProductService found 76 errors before any change and
  64 after adding the missing form/item fields. This is a pre-existing backlog,
  not a regression. Fix them module by module; do not trust `npm run build`
  alone for package TSX.
- Wave 1 backlog: Account 254, Lead 181, SupportTicket 157, AIAssistant ~0
  (601 total). Including `resources/js/types/**/*.d.ts` in the scoped check and
  adding a permissive `route` params overload (Ziggy's `RouteList` is not
  generated here) removes all 177 TS2554 errors, leaving 421. Adding missing
  optional fields to the Deal, Lead, Customer and VendorFilters interfaces
  brings the Wave 1 backlog to **383**. Casting Inertia's `errors` object to
  `Partial<Record<string, string>>` in the Customer/Vendor create/edit forms
  (Laravel returns nested keys like `billing_address.name`) brings it to
  **271**. Typing the Lead index props and the SupportTicket ticket form
  (including passing `content` instead of `value` to RichTextEditor) brings it
  to **240**. Typing the Deal show props, adding `variant` to BadgeUI and
  `className` to MediaPicker brings it to **213**. Typing the title-section
  errors and Revenue index props brings it to **203**. Fixing the Revenue row
  shape and the two SupportTicket import pages (wrong `@/Components` casing,
  non-existent `CardBody`) brings it to **191**. Removing unused deal-show props
  and typing the form-field hook and AI callbacks brings it to **172**. Deal
  filter/form fields, kanban map keys, CTA-section errors and settings sort
  callbacks bring it to **158**. Shared-type fixes (optional
  `PaginatedData.meta`, wizard `onSubmit`, `UserColumnProps.subText`,
  `LineChart.dataKey`, removal of duplicate `ChartOfAccount` and the global
  `route` declaration) plus the full Account and ProductService passes bring it
  to **71** (Lead 45, SupportTicket 26). The final Lead pass (kanban
  `KanbanTask[]` typing, SystemSetup `Edit*Props`/`Pipeline` interface,
  implicit-any callbacks, `String()` coercions) and SupportTicket pass
  (`PerPageSelector`/`RichTextEditor` prop names, pagination `meta` spreads,
  breadcrumb `href`→`url`, `useDeleteHandler` options, `CustomPage.contents`,
  missing `activeToolbar` state) bring the Wave 1 backlog to **0**:
  `tsc -p tsconfig.pkg-check.json --noEmit` exits clean across Account,
  ProductService, Lead, SupportTicket and AIAssistant. The temp
  `tsconfig.pkg-check.json` is not committed.

### Full-module backlog measurement (2026-12-26)

With `tsconfig.pkg-check.json` extended to every package (still untracked),
the remaining package-TSX backlog is **1134 errors across 17 modules**.
Wave 1 modules contribute 0. Breakdown:

| Module | Errors |
| --- | --- |
| Recruitment | 412 |
| Hrm | 255 |
| Taskly | 123 |
| LandingPage | 68 |
| Goal | 55 |
| Training | 53 |
| Pos | 37 |
| Contract | 30 |
| DoubleEntry | 29 |
| ZoomMeeting | 19 |
| Performance | 15 |
| BudgetPlanner | 15 |
| FormBuilder | 11 |
| Quotation | 5 |
| Timesheet | 3 |
| PayTab | 3 |
| Easebuzz | 1 |

Dominant error codes: TS2339 (393, missing props), TS2345 (161), TS7006
(145, implicit anys), TS2322 (95), TS2344 (67), TS2551 (42, wrong imports).
Wave 2 order: Recruitment → Hrm → Taskly, applying the same Wave 1 patterns
(optional chaining + fallbacks, explicit prop interfaces, form-data casts).

## UI UX Pro Max pass (2026-12-24)

- Installed/synced the `ui-ux-pro-max` skill to `/root/.agents/skills/ui-ux-pro-max`
  (upstream `nextlevelbuilder/ui-ux-pro-max-skill`), validated its data files,
  and persisted the HCS ERP design system in `design-system/hcs-erp/MASTER.md`.
- Reconciled the generated system with HCS brand tokens: blue primary
  `#1570D0`, ring/secondary `#198CFF`, amber accent, Outfit body + Sora headings,
  density-8 operational layout, and component specs rewritten to HCS values.
- Applied guidance to the shared UI layer:
  - `button.tsx`: denser 36/32/40px heights, active states, 150ms reduced-motion-safe
    transitions, focus-visible rings.
  - `card.tsx`: compact `p-4 sm:p-5` padding, display-font titles, 200ms shadow
    transition.
  - `input.tsx`: hover border, `aria-invalid` styling, destructive error ring.
  - `table.tsx` / `data-table.tsx`: tabular numerals, sticky compact uppercase
    headers, real sort `<button>`s with `aria-sort`, search landmark and label,
    improved empty state, accessible pagination (`nav`, `aria-current`).
  - `pagination.tsx`: clamped page bounds, guards against empty results
    (fixes "Showing to of 0 results" → "Showing 0 of 0 results"), aria labels.
  - `authenticated-layout.tsx`: skip-to-main link, `#main-content` landmark,
    sticky translucent header, Sora page titles, labelled back button.
  - `app-sidebar.tsx` / `nav-main.tsx` / `nav-user.tsx`: labelled search and
    logo links, `aria-current` on active nav links, empty search state.
  - `dashboard.tsx`: branded HCS hero, clickable module cards with focus rings,
    reduced-motion-safe hover affordances.
  - `app.css`: HCS sidebar tokens, body Outfit + Sora headings, selection/focus
    styles, `prefers-reduced-motion` overrides.
  - `cookie-consent.tsx`: primary-brand actions (no loud green/red), dialog role,
    labelled close button.

## Smoke checks

- 2026-12-23, company session, headless Chromium console capture:
  `/dashboard/account`, `/product-service/items`, `/crm/leads`,
  `/support-tickets` all loaded with **0 console errors/exceptions** and
  titles ending in `HCS ERP`.
- 2026-12-24, after the UI UX Pro Max pass: `/dashboard/account`,
  `/product-service/items`, `/crm/leads`, `/support-tickets` (desktop + mobile
  dashboard) loaded with **0 console errors**. Computed styles confirm
  `Outfit` body, `Sora` headings/titles, 12px uppercase table headers, skip link
  and `#main-content` present, and `Showing 0 of 0 results` on empty tables.

## Verification gates per change

```bash
cd main-file
./vendor/bin/pint --test <changed files>
DB_HOST=localhost DB_USERNAME=root DB_PASSWORD= DB_DATABASE=veyra_erp_test php artisan test
npm run build
php artisan route:find-duplicates
```

## ECC toolkit

- Design/UI: `design-taste-frontend`, `frontend-design`, `ui-craft`,
  `accessibility`, `make-interfaces-feel-better`, `baseline-ui`, `component-canvas`
- Backend: `laravel-patterns`, `module-governance`, `database-migrations`, `security-review`
- Agents: `code-explorer`, `code-architect`, `planner`, `react-reviewer`,
  `php-reviewer`, `code-reviewer`, `silent-failure-hunter`, `security-reviewer`

## Dev environment state (erpdev, `veyra_erp_dev`)

- Test superadmin: `rea-test@hostedservices.cloud` (user id 3).
- `company@example.com` (user id 2) had its password reset on the dev DB so
  module screens could be captured; the Free Plan was assigned with a long
  expiry and its 25 modules activated.
- Brand settings now use `themeColor=custom` and `customColor=#198CFF` for both
  admin and company rows, so the dynamic theme matches HCS blue.
- These are dev-DB changes only; nothing was deployed or changed in the repo's
  runtime configuration.

## Deployment log

| Date | What | Where | Rollback |
| --- | --- | --- | --- |
| 2026-12-23 | HCS tokens/fonts, HCS ERP name fallbacks, auth logo, favicon, DB title/footer, `APP_NAME` | erpdev `/var/www/clients/client1/web4/web/main-file` | `/root/erpdeploy-backup/20261223-124355` (includes `public/build` and `.env`) |
| 2026-12-23 | HCS wordmark/favicon in storage media, sticky translucent header, sidebar fallback + search label | same | same backup (media + shell files + `public/build`) |
| 2026-12-23 | Shared UI primitives (button/card/input/table) and branded fallback dashboard | same | same backup (source files + `public/build`) |
| 2026-12-24 | UI UX Pro Max pass: CSS tokens/base, shared primitives, data-table, pagination, cookie consent, layout/sidebar/nav, dashboard | same | `/root/erpdeploy-backup/20261224-120737` |
| 2026-12-26 | Wave 1 TypeScript fixes (125 files, backlog 601→0) + SupportTicket resource routes restricted to implemented controller actions (`325ec60`) | same | `/root/erpdeploy-backup/20261224-163241` (`wave1ts-files.tgz`) |

The deploy copied the changed files, rebuilt assets on the server (`npm run build`), cleared the app/config cache, and updated `APP_NAME` in the deployed `.env`. It was not a git commit or push.

## Open issues

- `veyra_erp_dev` is not visible in ISPConfig. Not blocking; fix when doing
  database or backup work.
- Repo `.env` database settings are stale. Do not edit `.env` casually; use
  inline overrides for local commands.
