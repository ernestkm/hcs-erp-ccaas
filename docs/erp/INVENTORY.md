# ERP Module Inventory

Generated from `main-file/packages/workdo/*/module.json` and file counts on 2026-12-23.

Totals: 54 modules · 2,460 module PHP files · 790 module TSX files · 197 module migrations · 59 package route files.
Core app: 176 PHP files, 125 React pages, 8 route files.

Priority is the module's own install order (`module.json.priority`), not our roadmap order.

## Core business modules

| Prio | Module | Alias | PHP | TSX | Mig | Routes | Notes |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 | ProductService | Product & Service | 43 | 16 | 5 | 1 | Child: HubSpot. Catalogue base for POS/Quotation/Account. |
| 10 | Taskly | Project | 87 | 29 | 13 | 2 | Projects and tasks. |
| 20 | Account | Accounting | 179 | 74 | 27 | 1 | Children: Goal, BudgetPlanner, DoubleEntry. Largest finance surface. |
| 20 | LandingPage | CMS | 23 | 42 | 4 | 1 | Public CMS/landing pages shipped with the ERP. |
| 30 | Hrm | HRM | 373 | 154 | 42 | 2 | Largest module overall. |
| 40 | Lead | CRM | 182 | 69 | 26 | 2 | Sales pipeline. |
| 50 | Pos | POS | 18 | 14 | 3 | 1 | Point of sale. |
| 130 | SupportTicket | Support Ticket | 120 | 59 | 12 | 2 | Helpdesk. |
| 220 | DoubleEntry | Double Entry | 37 | 31 | 4 | 1 | Ledger, used by Account. |
| 230 | Goal | Financial Goal | 53 | 18 | 5 | 1 | Child of Account. |
| 245 | BudgetPlanner | Budget Planner | 45 | 10 | 4 | 1 | Child of Account. |
| 250 | Training | Training | 48 | 13 | 5 | 1 | HR training. |
| 260 | Performance | Performance | 76 | 24 | 6 | 1 | HR performance. |
| 270 | Recruitment | Recruitment | 173 | 90 | 19 | 1 | Child: JobSearch. |
| 280 | FormBuilder | Form Builder | 30 | 8 | 4 | 1 | Dynamic forms. |
| 300 | Contract | Contract | 46 | 17 | 7 | 1 | Child: ContractTemplate. |
| 310 | Timesheet | Timesheet | 17 | 4 | 1 | 1 | Billable time. |
| 320 | Quotation | Quotation | 24 | 8 | 3 | 1 | Sales quotes. |
| 400 | AIAssistant | AI Assistant | 49 | 5 | 4 | 2 | Veyra assistant, speech and telephony. |

## Platform and integration modules

| Prio | Module | Alias | PHP | TSX | Mig | Routes | Notes |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 750 | Slack | Slack | 94 | 1 | 0 | 1 | Notification integration. |
| 760 | Telegram | Telegram | 92 | 1 | 0 | 1 | Notification integration. |
| 770 | Twilio | Twilio | 90 | 1 | 0 | 1 | SMS/voice integration. |
| 875 | Calendar | Calendar | 34 | 3 | 0 | 1 | Calendar integration. |
| 880 | GoogleCaptcha | Google Captcha | 8 | 2 | 0 | 1 | Captcha. |
| 900 | ZoomMeeting | Zoom Meeting | 19 | 5 | 1 | 1 | Meetings. |
| 930 | Webhook | Webhook | 195 | 1 | 2 | 1 | Outbound webhooks. |

## Payment gateways

Most gateways are thin (~9–11 PHP files, 3–4 TSX). Keep only what HCS needs;
Payfast and Ozow are the South African ones, Stripe is the global default.

`Stripe, Paypal, Flutterwave, Paystack, Mollie, Razorpay, Payfast, YooKassa,
PayTab, Toyyibpay, Iyzipay, PayTR, Aamarpay, Benefit, Cashfree, Coingate,
Mercado, Midtrans, Xendit, Tap, Khalti, AuthorizeNet, PayHere, PaiementPro,
Fedapay, CinetPay, Ozow, Easebuzz`

## Observations

- The Workdo package boundary is uniform: `packages/workdo/<Module>` with
  `module.json`, PSR-4 `Workdo\<Module>\`, `Database/Migrations`, `Routes`,
  `Resources/js`, and a service provider registered by `PackageServiceProvider`.
- Three modules own most of the business logic: Hrm (373 PHP), Webhook (195),
  Lead (182), Account (179), Recruitment (173).
- AIAssistant is small in PHP (49) but is the only module wired to the Veyra
  telephony/speech stack.
- No module ships tests; coverage for module behavior lives in `main-file/tests`.
