# Module Decisions (proposed)

Basis: HCS is a South African cloud, telecom and AI infrastructure provider.
The ERP should cover finance, sales/CRM, products, support, projects, HR and
the Veyra AI assistant, without carrying every Workdo marketplace add-on.

Legend: **Core** = first release · **Keep** = enabled later · **Integration** =
keep only when the service is used · **Drop** = not needed · **Defer** = decide
after launch.

## Core business modules

| Module | Alias | Decision | Why |
| --- | --- | --- | --- |
| ProductService | Product & Service | Core | Catalogue for recurring cloud, connectivity and service products |
| Account | Accounting | Core | Full finance surface; children Goal, BudgetPlanner, DoubleEntry |
| Lead | CRM | Core | Sales pipeline for new business |
| SupportTicket | Support Ticket | Core | Customer support for hosted services |
| AIAssistant | AI Assistant (Veyra) | Core | Veyra voice/chat is part of the HCS product story |
| Taskly | Project | Keep | Delivery and internal projects |
| Pos | POS | Keep | Only if HCS sells over a counter; otherwise disable |
| Quotation | Quotation | Keep | Quotes before invoices |
| Contract | Contract | Keep | Managed-service and connectivity contracts |
| Hrm | HRM | Keep | Largest module; enable the actually-used HR features only |
| Timesheet | Timesheet | Keep | Billable professional services |
| Calendar | Calendar | Keep | Shared scheduling |
| FormBuilder | Form Builder | Keep | Intake forms for support and onboarding |
| LandingPage | CMS | Keep | Public content pages |

## HR suite

`Recruitment`, `Training`, `Performance`, `Goal`, `BudgetPlanner`,
`DoubleEntry` stay enabled with Hrm/Account as needed. They are dependencies,
not separate products.

## Platform integrations

| Module | Decision | Why |
| --- | --- | --- |
| Webhook | Integration | Needed for automation with external systems |
| Slack / Telegram | Integration | Only if HCS uses them |
| Twilio | Integration | Only if SMS/voice runs through Twilio (HCS runs its own telephony) |
| ZoomMeeting | Integration | Only if meetings run on Zoom |
| GoogleCaptcha | Integration | Keep for public form protection |

## Payment gateways

Keep only what HCS can actually collect through:

- **Payfast** and **Ozow** - South African rails
- **Stripe** - cards and international
- **Paypal** - optional, only if needed for international customers

Drop or leave disabled: `Aamarpay, AuthorizeNet, Benefit, Cashfree, CinetPay,
Coingate, Easebuzz, Fedapay, Flutterwave, Iyzipay, Khalti, Mercado, Midtrans,
Mollie, PaiementPro, PayHere, Paystack, PayTR, PayTab, Razorpay, Tap,
Toyyibpay, Xendit, YooKassa`.

## Rename proposals for the HCS brand

The module directory and namespace stay for now; only user-facing aliases change.

| Current alias | Proposed label |
| --- | --- |
| Accounting | Finance |
| CRM | Sales & CRM |
| Product & Service | Products & Services |
| Project | Projects |
| Support Ticket | Support |
| AI Assistant | Veyra AI |

## Recommended first release

ProductService, Account (+ DoubleEntry, Goal, BudgetPlanner), Lead,
SupportTicket, AIAssistant, Taskly, Quotation, Contract, Calendar,
FormBuilder, Payfast, Ozow, Stripe, Webhook.

Everything else stays installed but disabled until needed.
