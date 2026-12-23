# AGENTS.md (subdir-specific)

Root instructions for `/root/erpgo-saas`; the Laravel app is `main-file/`, not the repo root.

## Setup & Environment Invariants

- Run every app command from `main-file/` (`cd main-file`); `documentation/` only contains an external docs link.
- Stack from manifests: PHP `^8.2`, Laravel `^12`, Inertia Laravel `^2`, React 18, Vite 5, strict TypeScript, Tailwind 3, PHPUnit 11, Pint `^1.13`.
- `composer.lock` is gitignored/absent; `package-lock.json` exists but is gitignored. Installs are not reproducible; verify versions before assuming behavior.
- `.env` is gitignored and currently MySQL (`DB_DATABASE=test`, `APP_DEBUG=false`); `.env.example` defaults to SQLite with database cache/session/queue. Never overwrite an existing `.env` unless asked.
- `config/app.php`, `resources/views/app.blade.php`, `public/build`, `public/hot`, `public/storage`, and `storage/installed` are gitignored local artifacts; edits to them will not appear in a diff.

## Prerequisites

- Organizational: no local setup guide, CI workflows, pre-commit config, or task runner found; verification is manual. Do not invent branch/commit conventions.
- Technical: PHP 8.2+, Composer, Node/npm, DB server. Installer checks `openssl`, `pdo`, `mbstring`, `tokenizer`, `xml`, `ctype`, `json`, `curl`, `zip`.
- For SQLite, create `database/database.sqlite` before running migrations.

## Requirements

- Fresh local order: `composer install` → `npm install` → create/verify `.env` → create DB → `php artisan app:install` → `npm run dev|build`.
- `php artisan app:install` is destructive: refuses unless `storage/installed` is absent or `--force` is passed; generates `APP_KEY` if empty, runs `migrate:fresh --force`, `db:seed --force`, `package:seed <Module>` for every module, then writes `storage/installed`.
- Module install order follows `module.json` `priority`; per-module failures are logged and installation continues.
- Web installer writes `.env` with `APP_ENV=production`, `APP_DEBUG=false`; CLI `app:install` leaves `.env` alone.
- After `.env` edits: `php artisan config:clear && php artisan route:clear`. After provider/module cache edits: `php artisan optimize:clear`.
- Web app is installer-gated: `CheckInstallation` redirects all non-`install*` requests to `/install` unless `storage/installed` exists.
- Tests are not hermetic: `phpunit.xml` overrides cache/session/mail/queue, but DB overrides are commented; no `.env.testing` exists, so tests use `.env` DB and installation state.
- The repo `.env` currently names MySQL DB `test` and user `test`, which do not exist on the server. Do not rewrite `.env`; pass overrides inline, e.g. `DB_HOST=localhost DB_USERNAME=root DB_PASSWORD= DB_DATABASE=veyra_erp_test php artisan test` (never point tests at a DB you do not own: many feature tests use `RefreshDatabase`).
- `./vendor/bin/pint --test` already fails on many pre-existing files; format/check only the files you changed, not the whole tree.
- `node_modules/.bin` shims can lack execute bits (e.g. `npm run build` reports `tsc: not found`). Fix locally with `chmod +x node_modules/.bin/*` plus the referenced bin files, or reinstall with `npm install`.
- Tests live in `main-file/tests/` (Unit + Feature, including `Feature/Veyra` for the AIAssistant module); no package under `packages/workdo/` ships its own test suite. Many feature tests use `RefreshDatabase`, so the configured DB must be reachable.

## Key Files & Context Injection

- `bootstrap/app.php`: web/api/console routing; middleware appends `CheckInstallation`, `HandleInertiaRequests`, demo mode, and active-user updater.
- `routes/web.php`: main app routes behind `auth`, `verified`, `PlanModuleCheck`; `routes/installer.php`: `/install*`.
- `bootstrap/providers.php`: registers `PackageServiceProvider`; it scans `packages/workdo/*/composer.json` and registers PSR-4 namespaces and Laravel providers at boot.
- `packages/workdo/<Module>/`: module boundary. Keep directory name, `module.json.name`, PSR-4 namespace, seeder `Workdo\<Module>\Database\Seeders\<Module>DatabaseSeeder`, and migration path aligned; `package:seed` derives the seeder from its argument.
- Module enablement is DB-driven (`AddOn.is_enable`) and cached forever via `Cache::rememberForever` in `app/Classes/Module.php`; direct DB changes require `Module::moduleCacheForget()`.
- Vite inputs are `resources/css/app.css`, `resources/js/app.tsx`, plus a glob of `packages/workdo/*/src/Resources/js/app.tsx`; modules without that file are not frontend entries.
- Frontend is React (`app.tsx`, `@vitejs/plugin-react`); `@inertiajs/vue3` is in `package.json` but unused (no `.vue` files). Do not assume Vue.
- `tsconfig.json` includes only `resources/js/**/*`; `npm run build` typechecks core JS only while Vite transpiles package TSX without typechecking it.
- `ziggy-js` resolves via `vendor/tightenco/ziggy` in both Vite and tsconfig.
- `HandleInertiaRequests::share()` injects auth/permissions/activated packages, all modules, admin/company settings, image prefix, currencies, and languages into every Inertia page.
- `documentation/documentation.txt` only links to an external installation URL; do not expect local setup docs.

## Agent Directives (Contract Style)

Scope: maintain the Laravel/Inertia app and Workdo modules without mutating installed dependencies or destructive install state.

Invariants:

- MUST run all commands from `main-file/`.
- MUST treat `storage/installed` as deployment state, not source; do not delete it unless intentionally re-entering the installer.
- MUST use `php artisan migrate --path=/packages/workdo/<Module>/src/Database/Migrations --force` then `php artisan package:seed <Module>` when installing a module manually; installer `enableModule()` does this.
- MUST clear module cache after enable/disable changes via `Module::moduleCacheForget()` or a cache flush.
- MUST run `php artisan route:find-duplicates` after adding routes; package route names collide easily because all module providers load routes.
- NEVER run `app:install`, `migrate:fresh`, or module seeding against a database you do not own; they drop/overwrite data.
- NEVER commit `.env`, secrets, keys, `storage/installed`, or generated artifacts listed above.
- NEVER edit `vendor/`, `node_modules/`, or ignored `config/app.php`/`resources/views/app.blade.php` unless explicitly asked; changes there are not reviewable in a diff.
- NEVER assume package TS is typechecked by `npm run build`; inspect package TSX directly.

## Common Tasks

- Install: `cd main-file && composer install && npm install`; create `.env` from example only if absent, create DB, then `php artisan app:install` (`--force` only for deliberate reinstall).
- Dev/build: `npm run dev`; `npm run build` (`tsc && vite build`). No npm test/lint scripts.
- Format/check PHP: `./vendor/bin/pint` / `./vendor/bin/pint --test` (no `pint.json`).
- Tests: `php artisan test`; single test `php artisan test --filter=<ClassNameOrMethod>`; suite `php artisan test --testsuite=Feature`.
- Seed modules: `php artisan package:seed <Module>`; no argument seeds every package directory.
- Scaffold package: `php artisan package:make <Name>` (stubs in `stubs/react-package-stubs/`).
- Scaffold CRUD: `php artisan make:crudly <Name> --package=<Module> --fields="title:textbox:required"` (generator: `stubs/crudly/generators/CrudlyGenerator.php`); follow the command's migrate prompt.
- Translations: `php extract-translations.php` writes `resources/lang/en.json`; `php extract-translations.php <Module>` writes `packages/workdo/<Module>/src/Resources/lang/en.json`.
- Typecheck package TSX (not covered by `npm run build`): write a temporary `tsconfig.pkg-check.json` with `"extends": "./tsconfig.json"` and an `include` of `packages/workdo/<Module>/src/Resources/js/**/*.{ts,tsx}`, run `./node_modules/.bin/tsc -p tsconfig.pkg-check.json --noEmit`, then delete it.

## Related Prompts or Skills (load when relevant)

- Laravel/PHP: `laravel-patterns`, `laravel-tdd`; migrations: `database-migrations`.
- React/Inertia: `react-patterns`; module boundaries: `module-governance`.

## Testing & Verification Gates

- Before completion from `main-file/`: `./vendor/bin/pint --test`, `php artisan test`, `npm run build`, `php artisan route:find-duplicates`.
- After env/provider changes: `php artisan config:clear && php artisan route:clear && php artisan optimize:clear`.
- Confirm ignored artifacts were not the only place a change landed; verify tracked files contain the behavior.

## Maintenance

- Update this file when Composer/npm scripts, middleware, module discovery, or installer behavior changes.
- Keep the external docs link out of this file unless local setup docs are added.

## Final Assurance Gates

- Inject full content into every sub-agent context.
- Keep this file entropy-pruned and up-to-date.

## Validation checklist

- [ ] Commands run from `main-file/`.
- [ ] No ignored artifact or secret is relied upon as source.
- [ ] Module directory/name/seeder/provider are aligned.
- [ ] Routes were checked for duplicate names.
- [ ] PHP format, PHP tests, and frontend build pass.

## Troubleshooting Matrix

| Signature / smell | Root-cause vector | Isolation steps | Verified fix + prevention |
| --- | --- | --- | --- |
| Every non-`install*` URL redirects to `/install` | `storage/installed` missing | Confirm marker; verify DB migrations and `AddOn` rows | Restore marker only after verified install; never delete it casually |
| New module class/provider or route missing | `PackageServiceProvider` scans package `composer.json`; stale service cache | Check PSR-4/provider, `module.json`, `bootstrap/providers.php`; run `php artisan optimize:clear` | Fix package manifest; clear caches after provider changes |
| Tests hit unexpected DB | `phpunit.xml` DB overrides are commented; no `.env.testing` | Check `DB_CONNECTION`; verify test DB exists | Use a dedicated test DB/env; never point tests at production |
| `npm run build` passes but package TSX is broken | `tsconfig.json` excludes `packages/workdo` | Inspect package files; run a separate typecheck if needed | Add package typecheck config before trusting build |
| Route name collision after module change | All module providers load routes into one app | Run `php artisan route:find-duplicates` | Make route names module-specific; re-run check |
