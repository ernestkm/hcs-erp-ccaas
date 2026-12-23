# REA Findings

Date: 2026-12-23
Target: https://erpdev.hostedservices.cloud/login (deployed dev instance)
Method: REA CDP web inspection against a headless Chromium (Chrome/156.0.8078.159)
on `127.0.0.1:9223`.

## What was captured

| Step | REA operation | Result |
| --- | --- | --- |
| Target discovery | `list_browser_targets` | One page target on the erpdev origin |
| Passive page inspection | `inspect_web_page` | Evidence `ev_a761a8be8373fadde3ce0c77c44cf7b7e9afa03c18914906db4009fd7302d402`: 440 DOM nodes, 294 accessibility nodes, page title "Log in - Veyra" |
| Script export | `export_web_scripts` | Evidence `ev_2f2c2801e2610ee5a8396bba20d671b8c6edc1388dfdfb84fcd2fbf0bc571e95`: 64 scripts, ~1.5 MB, exported to `/tmp/opencode/erp-web-scripts` |
| Route extraction | static parse of exported scripts | 1,303 named routes → `docs/erp/LIVE-ROUTES.md` |
| Authenticated capture | `inspect_web_page` after CDP cookie injection | Evidence `ev_4a8657c5d6debb2c8e6c19ee8eaf03f413949ebdc90e2de9e33d0c68dc0f34aa`: dashboard, title "Dashboard - Veyra", 1,016 DOM nodes, 568 accessibility nodes |

The authenticated capture used the `rea-test@hostedservices.cloud` superadmin
account. Its curl session cookies were injected into the headless Chromium
target over CDP, then REA inspected the page passively.

The full Laravel route table is embedded as Ziggy data in the exported bundle
(`isolated/source-20-...js`). Parsing it gives the routes the running app
actually exposes, independent of the source tree.

## Route groups (top)

| Group | Routes |
| --- | ---: |
| hrm | 218 |
| recruitment | 124 |
| account | 98 |
| lead | 89 |
| project | 55 |
| support-ticket | 47 |
| payment | 46 |
| double-entry | 41 |
| training | 36 |
| performance | 28 |
| goal | 24 |
| product-service | 21 |
| budget-planner | 19 |
| formbuilder / quotations | 15 each |
| settings | 15 |
| messenger | 14 |
| sales-proposals | 13 |
| ai-assistant / pos / plans | 12 each |

## Wave 1 spot checks

Captured with the company workspace session (`company@example.com`, Free Plan
assigned on the dev DB):

| Screen | URL | Evidence | DOM / a11y nodes |
| --- | --- | --- | ---: |
| Product items | `/product-service/items` | `ev_c1fe9e7914c66551aaec40f20bc94bc98809fe87a7ccec27b8be2528d27a806b` | 1,080 / 507 |
| Account dashboard | `/dashboard/account` | `ev_20ed4e85384f60ac03839ff86be8dee2ac781701c68bc31a6b1f8148afdc6073` | 1,580 / 838 |
| Veyra settings endpoint | `/ai-assistant/settings/veyra` | `ev_40044841c62bfc92c3a64ac559dde848b3492b536c7895571ac311310c98eaaa` | 9 / 47 |

The Veyra settings URL returns JSON, not a page; the UI is the voice-settings
component on `/ai-assistant/settings`.

## Limitations

- The capture was unauthenticated. Only the login page was observable; internal
  screens and role-gated routes were not inspected.
- REA marked the capture `policy_filtered`: console text, JSON body shapes,
  storage keys and websocket shapes were not approved, and metadata/resources
  were excluded by origin policy.
- `analyze_web_bundle` exceeded the client deadline, so the bundle was analyzed
  through `export_web_scripts` plus a local static parse instead. This does not
  reduce the route evidence; it only means REA's semantic evaluator did not run.
- Static route presence does not prove runtime reachability or that every route
  is still used.

## Next REA steps

1. Authenticated `capture_browser_scenario` for the main dashboards and one
   representative screen per Wave 1 module.
2. Compare screenshots before/after each UI rebuild (`compare_web_screenshots`).
3. Compare static vs observed endpoints after the first module rebuild.
