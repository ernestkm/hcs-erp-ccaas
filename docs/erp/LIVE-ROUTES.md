# Live route inventory (from erpdev bundle via REA)

Extracted from the deployed frontend bundle at erpdev.hostedservices.cloud on 2026-12-23.
Total named routes: 1303

| Route | URI | Methods |
| --- | --- | --- |
| `aamarpay.settings.update` | `/aamarpay\/settings` | POST |
| `account.account-types.destroy` | `/account\/account-types\/{accounttype}` | DELETE |
| `account.account-types.index` | `/account\/account-types` | GET, HEAD |
| `account.account-types.store` | `/account\/account-types` | POST |
| `account.account-types.update` | `/account\/account-types\/{accounttype}` | PUT |
| `account.bank-accounts.api.list` | `/account\/bank-accounts\/api\/list` | GET, HEAD |
| `account.bank-accounts.create` | `/account\/bank-accounts\/create` | GET, HEAD |
| `account.bank-accounts.destroy` | `/account\/bank-accounts\/{bankaccount}` | DELETE |
| `account.bank-accounts.edit` | `/account\/bank-accounts\/{bankaccount}\/edit` | GET, HEAD |
| `account.bank-accounts.index` | `/account\/bank-accounts` | GET, HEAD |
| `account.bank-accounts.store` | `/account\/bank-accounts` | POST |
| `account.bank-accounts.update` | `/account\/bank-accounts\/{bankaccount}` | PUT |
| `account.bank-transactions.index` | `/account\/bank-transactions` | GET, HEAD |
| `account.bank-transactions.mark-reconciled` | `/account\/bank-transactions\/{id}\/mark-reconciled` | POST |
| `account.bank-transfers.destroy` | `/account\/bank-transfers\/{banktransfer}` | DELETE |
| `account.bank-transfers.index` | `/account\/bank-transfers` | GET, HEAD |
| `account.bank-transfers.process` | `/account\/bank-transfers\/{banktransfer}\/process` | POST |
| `account.bank-transfers.store` | `/account\/bank-transfers` | POST |
| `account.bank-transfers.update` | `/account\/bank-transfers\/{banktransfer}` | PUT |
| `account.chart-of-accounts.destroy` | `/account\/chart-of-accounts\/{chartofaccount}` | DELETE |
| `account.chart-of-accounts.edit` | `/account\/chart-of-accounts\/{chartofaccount}\/edit` | GET, HEAD |
| `account.chart-of-accounts.index` | `/account\/chart-of-accounts` | GET, HEAD |
| `account.chart-of-accounts.show` | `/account\/chart-of-accounts\/{chartofaccount}` | GET, HEAD |
| `account.chart-of-accounts.store` | `/account\/chart-of-accounts` | POST |
| `account.chart-of-accounts.update` | `/account\/chart-of-accounts\/{chartofaccount}` | PUT |
| `account.credit-notes.approve` | `/account\/credit-notes\/{creditNote}\/approve` | POST |
| `account.credit-notes.destroy` | `/account\/credit-notes\/{creditNote}` | DELETE |
| `account.credit-notes.index` | `/account\/credit-notes` | GET, HEAD |
| `account.credit-notes.show` | `/account\/credit-notes\/{creditNote}` | GET, HEAD |
| `account.customer-payments.create` | `/account\/customer-payments\/create` | GET, HEAD |
| `account.customer-payments.destroy` | `/account\/customer-payments\/{customerPayment}` | DELETE |
| `account.customer-payments.index` | `/account\/customer-payments` | GET, HEAD |
| `account.customer-payments.outstanding-invoices` | `/account\/customer-payments\/customers\/{customerId}\/outstanding` | GET, HEAD |
| `account.customer-payments.show` | `/account\/customer-payments\/{customerPayment}` | GET, HEAD |
| `account.customer-payments.store` | `/account\/customer-payments` | POST |
| `account.customer-payments.update-status` | `/account\/customer-payments\/{customerPayment}\/update-status` | PATCH |
| `account.customers.create` | `/account\/customers\/create` | GET, HEAD |
| `account.customers.destroy` | `/account\/customers\/{customer}` | DELETE |
| `account.customers.edit` | `/account\/customers\/{customer}\/edit` | GET, HEAD |
| `account.customers.index` | `/account\/customers` | GET, HEAD |
| `account.customers.store` | `/account\/customers` | POST |
| `account.customers.update` | `/account\/customers\/{customer}` | PUT, PATCH |
| `account.debit-notes.approve` | `/account\/debit-notes\/{debitNote}\/approve` | POST |
| `account.debit-notes.destroy` | `/account\/debit-notes\/{debitNote}` | DELETE |
| `account.debit-notes.index` | `/account\/debit-notes` | GET, HEAD |
| `account.debit-notes.show` | `/account\/debit-notes\/{debitNote}` | GET, HEAD |
| `account.expense-categories.destroy` | `/account\/expense-categories\/{expensecategories}` | DELETE |
| `account.expense-categories.edit` | `/account\/expense-categories\/{expensecategories}\/edit` | GET, HEAD |
| `account.expense-categories.index` | `/account\/expense-categories` | GET, HEAD |
| `account.expense-categories.store` | `/account\/expense-categories` | POST |
| `account.expense-categories.update` | `/account\/expense-categories\/{expensecategories}` | PUT |
| `account.expenses.approve` | `/account\/expenses\/{expense}\/approve` | POST |
| `account.expenses.destroy` | `/account\/expenses\/{expense}` | DELETE |
| `account.expenses.index` | `/account\/expenses` | GET, HEAD |
| `account.expenses.post` | `/account\/expenses\/{expense}\/post` | POST |
| `account.expenses.show` | `/account\/expenses\/{expense}` | GET, HEAD |
| `account.expenses.store` | `/account\/expenses` | POST |
| `account.expenses.update` | `/account\/expenses\/{expense}` | PUT |
| `account.index` | `/dashboard\/account` | GET, HEAD |
| `account.reports.bill-aging` | `/account\/reports\/bill-aging` | GET, HEAD |
| `account.reports.bill-aging.print` | `/account\/reports\/bill-aging\/print` | GET, HEAD |
| `account.reports.customer-balance` | `/account\/reports\/customer-balance` | GET, HEAD |
| `account.reports.customer-balance.print` | `/account\/reports\/customer-balance\/print` | GET, HEAD |
| `account.reports.customer-detail` | `/account\/customers\/{customer}` | GET, HEAD |
| `account.reports.customer-detail.print` | `/account\/customers\/{customer}\/print` | GET, HEAD |
| `account.reports.index` | `/account\/reports` | GET, HEAD |
| `account.reports.invoice-aging` | `/account\/reports\/invoice-aging` | GET, HEAD |
| `account.reports.invoice-aging.print` | `/account\/reports\/invoice-aging\/print` | GET, HEAD |
| `account.reports.tax-summary` | `/account\/reports\/tax-summary` | GET, HEAD |
| `account.reports.tax-summary.print` | `/account\/reports\/tax-summary\/print` | GET, HEAD |
| `account.reports.vendor-balance` | `/account\/reports\/vendor-balance` | GET, HEAD |
| `account.reports.vendor-balance.print` | `/account\/reports\/vendor-balance\/print` | GET, HEAD |
| `account.reports.vendor-detail` | `/account\/vendors\/{vendor}` | GET, HEAD |
| `account.reports.vendor-detail.print` | `/account\/vendors\/{vendor}\/print` | GET, HEAD |
| `account.revenue-categories.destroy` | `/account\/revenue-categories\/{revenuecategories}` | DELETE |
| `account.revenue-categories.edit` | `/account\/revenue-categories\/{revenuecategories}\/edit` | GET, HEAD |
| `account.revenue-categories.index` | `/account\/revenue-categories` | GET, HEAD |
| `account.revenue-categories.store` | `/account\/revenue-categories` | POST |
| `account.revenue-categories.update` | `/account\/revenue-categories\/{revenuecategories}` | PUT |
| `account.revenues.approve` | `/account\/revenues\/{revenue}\/approve` | POST |
| `account.revenues.destroy` | `/account\/revenues\/{revenue}` | DELETE |
| `account.revenues.index` | `/account\/revenues` | GET, HEAD |
| `account.revenues.post` | `/account\/revenues\/{revenue}\/post` | POST |
| `account.revenues.show` | `/account\/revenues\/{revenue}` | GET, HEAD |
| `account.revenues.store` | `/account\/revenues` | POST |
| `account.revenues.update` | `/account\/revenues\/{revenue}` | PUT |
| `account.vendor-payments.create` | `/account\/vendor-payments\/create` | GET, HEAD |
| `account.vendor-payments.destroy` | `/account\/vendor-payments\/{vendorPayment}` | DELETE |
| `account.vendor-payments.index` | `/account\/vendor-payments` | GET, HEAD |
| `account.vendor-payments.show` | `/account\/vendor-payments\/{vendorPayment}` | GET, HEAD |
| `account.vendor-payments.store` | `/account\/vendor-payments\/store` | POST |
| `account.vendor-payments.update-status` | `/account\/vendor-payments\/{vendorPayment}\/update-status` | POST |
| `account.vendor-payments.vendors.outstanding` | `/account\/vendor-payments\/vendors\/{vendorId}\/outstanding` | GET, HEAD |
| `account.vendors.create` | `/account\/vendors\/create` | GET, HEAD |
| `account.vendors.destroy` | `/account\/vendors\/{vendor}` | DELETE |
| `account.vendors.edit` | `/account\/vendors\/{vendor}\/edit` | GET, HEAD |
| `account.vendors.index` | `/account\/vendors` | GET, HEAD |
| `account.vendors.store` | `/account\/vendors` | POST |
| `account.vendors.update` | `/account\/vendors\/{vendor}` | PUT, PATCH |
| `add-on.enable` | `/add-on\/{name}\/enable` | POST |
| `add-on.upload` | `/add-on\/upload` | GET, HEAD |
| `add-ons.index` | `/add-ons` | GET, HEAD |
| `add-ons.install` | `/add-ons\/install` | POST |
| `ai-assistant.conversations.destroy` | `/ai-assistant\/conversations\/{conversation}` | DELETE |
| `ai-assistant.conversations.index` | `/ai-assistant\/conversations` | GET, HEAD |
| `ai-assistant.conversations.show` | `/ai-assistant\/conversations\/{conversation}` | GET, HEAD |
| `ai-assistant.conversations.store` | `/ai-assistant\/conversations` | POST |
| `ai-assistant.generate` | `/ai-assistant\/generate` | POST |
| `ai-assistant.messages.store` | `/ai-assistant\/conversations\/{conversation}\/messages` | POST |
| `ai-assistant.settings.index` | `/ai-assistant\/settings` | GET, HEAD |
| `ai-assistant.settings.store` | `/ai-assistant\/settings` | POST |
| `ai-assistant.settings.veyra.index` | `/ai-assistant\/settings\/veyra` | GET, HEAD |
| `ai-assistant.settings.veyra.store` | `/ai-assistant\/settings\/veyra` | POST |
| `ai-assistant.voice.index` | `/ai-assistant\/voice` | GET, HEAD |
| `ai-assistant.voice.simulate` | `/ai-assistant\/voice\/simulate` | POST |
| `api.product-service.items.index` | `/api\/product-service\/items` | GET, HEAD |
| `api.taskly.projects.index` | `/api\/taskly\/projects` | GET, HEAD |
| `api.taskly.projects.tasks` | `/api\/taskly\/projects\/{project}\/tasks` | GET, HEAD |
| `authorizenet.process.payment` | `/authorizenet\/process-payment` | POST |
| `authorizenet.settings.update` | `/authorizenet\/settings` | POST |
| `bank-transfer.destroy` | `/bank-transfer\/{payment}` | DELETE |
| `bank-transfer.index` | `/bank-transfer` | GET, HEAD |
| `bank-transfer.reject` | `/bank-transfer\/{payment}\/reject` | POST |
| `bank-transfer.update` | `/bank-transfer\/update\/{id}` | POST |
| `benefit.settings.update` | `/benefit\/settings` | POST |
| `budget-planner.budget-allocations.destroy` | `/budget-planner\/budget-allocations\/{budget_allocation}` | DELETE |
| `budget-planner.budget-allocations.index` | `/budget-planner\/budget-allocations` | GET, HEAD |
| `budget-planner.budget-allocations.store` | `/budget-planner\/budget-allocations` | POST |
| `budget-planner.budget-allocations.update` | `/budget-planner\/budget-allocations\/{budget_allocation}` | PUT |
| `budget-planner.budget-monitorings.index` | `/budget-planner\/budget-monitoring` | GET, HEAD |
| `budget-planner.budget-periods.active` | `/budget-planner\/budget-periods\/{budget_period}\/active` | POST |
| `budget-planner.budget-periods.approve` | `/budget-planner\/budget-periods\/{budget_period}\/approve` | POST |
| `budget-planner.budget-periods.close` | `/budget-planner\/budget-periods\/{budget_period}\/close` | POST |
| `budget-planner.budget-periods.destroy` | `/budget-planner\/budget-periods\/{budget_period}` | DELETE |
| `budget-planner.budget-periods.index` | `/budget-planner\/budget-periods` | GET, HEAD |
| `budget-planner.budget-periods.store` | `/budget-planner\/budget-periods` | POST |
| `budget-planner.budget-periods.update` | `/budget-planner\/budget-periods\/{budget_period}` | PUT |
| `budget-planner.budgets.active` | `/budget-planner\/budgets\/{budget}\/active` | POST |
| `budget-planner.budgets.approve` | `/budget-planner\/budgets\/{budget}\/approve` | POST |
| `budget-planner.budgets.close` | `/budget-planner\/budgets\/{budget}\/close` | POST |
| `budget-planner.budgets.destroy` | `/budget-planner\/budgets\/{budget}` | DELETE |
| `budget-planner.budgets.index` | `/budget-planner\/budgets` | GET, HEAD |
| `budget-planner.budgets.store` | `/budget-planner\/budgets` | POST |
| `budget-planner.budgets.update` | `/budget-planner\/budgets\/{budget}` | PUT |
| `calendar.settings.index` | `/calendar\/settings` | GET, HEAD |
| `calendar.settings.store` | `/calendar\/settings\/store` | POST |
| `calendar.view.index` | `/calendar-view` | GET, HEAD |
| `cashfree.settings.update` | `/cashfree\/settings` | POST |
| `cinetpay.settings.update` | `/settings\/cinetpay` | POST |
| `coingate.settings.update` | `/coingate\/settings` | POST |
| `contract-attachments.destroy` | `/contract\/attachments\/{attachment}` | DELETE |
| `contract-attachments.store` | `/contract\/{contract}\/attachments` | POST |
| `contract-comments.destroy` | `/contract\/comments\/{comment}` | DELETE |
| `contract-comments.store` | `/contract\/{contract}\/comments` | POST |
| `contract-comments.update` | `/contract\/comments\/{comment}` | PUT |
| `contract-notes.destroy` | `/contract\/notes\/{note}` | DELETE |
| `contract-notes.store` | `/contract\/{contract}\/notes` | POST |
| `contract-notes.update` | `/contract\/notes\/{note}` | PUT |
| `contract-renewals.destroy` | `/contract\/renewals\/{renewal}` | DELETE |
| `contract-renewals.store` | `/contract\/{contract}\/renewals` | POST |
| `contract-renewals.update` | `/contract\/renewals\/{renewal}` | PUT |
| `contract-settings.store` | `/contract\/settings` | POST |
| `contract-signatures.store` | `/contract\/{contract}\/signatures` | POST |
| `contract-types.destroy` | `/contract-types\/{id}` | DELETE |
| `contract-types.index` | `/contract-types` | GET, HEAD |
| `contract-types.store` | `/contract-types` | POST |
| `contract-types.update` | `/contract-types\/{id}` | PUT |
| `contract.destroy` | `/contract\/{id}` | DELETE |
| `contract.duplicate` | `/contract\/{id}\/duplicate` | POST |
| `contract.index` | `/contract` | GET, HEAD |
| `contract.preview` | `/contract\/{id}\/preview` | GET, HEAD |
| `contract.show` | `/contract\/{id}` | GET, HEAD |
| `contract.store` | `/contract` | POST |
| `contract.update` | `/contract\/{id}` | PUT |
| `contract.update-status` | `/contract\/{id}\/status` | PATCH |
| `cookie.consent.log` | `/cookie-consent-log` | POST |
| `coupons.destroy` | `/coupons\/{coupon}` | DELETE |
| `coupons.index` | `/coupons` | GET, HEAD |
| `coupons.show` | `/coupons\/{coupon}` | GET, HEAD |
| `coupons.store` | `/coupons` | POST |
| `coupons.update` | `/coupons\/{coupon}` | PUT, PATCH |
| `custom-page.show` | `/page\/{slug}` | GET, HEAD |
| `custom-pages.create` | `/custom-pages\/create` | GET, HEAD |
| `custom-pages.destroy` | `/custom-pages\/{customPage}` | DELETE |
| `custom-pages.edit` | `/custom-pages\/{customPage}\/edit` | GET, HEAD |
| `custom-pages.index` | `/custom-pages` | GET, HEAD |
| `custom-pages.store` | `/custom-pages` | POST |
| `custom-pages.update` | `/custom-pages\/{customPage}` | PUT |
| `dashboard` | `/dashboard` | GET, HEAD |
| `dashboard.support-tickets` | `/dashboard\/support-ticket` | GET, HEAD |
| `dashboard.support-tickets.client` | `/dashboard\/support-ticket\/client` | GET, HEAD |
| `dashboard.support-tickets.staff` | `/dashboard\/support-ticket\/staff` | GET, HEAD |
| `dashboard.support-tickets.vendor` | `/dashboard\/support-ticket\/vendor` | GET, HEAD |
| `deal.calls.destroy` | `/deal\/calls\/{call}` | DELETE |
| `deal.calls.store` | `/deal\/calls` | POST |
| `deal.calls.update` | `/deal\/calls\/{call}` | PUT |
| `deal.tasks.create` | `/deal\/tasks\/create` | GET, HEAD |
| `deal.tasks.destroy` | `/deal\/tasks\/{task}` | DELETE |
| `deal.tasks.edit` | `/deal\/tasks\/{task}\/edit` | GET, HEAD |
| `deal.tasks.index` | `/deal\/tasks` | GET, HEAD |
| `deal.tasks.show` | `/deal\/tasks\/{task}` | GET, HEAD |
| `deal.tasks.store` | `/deal\/tasks` | POST |
| `deal.tasks.update` | `/deal\/tasks\/{task}` | PUT, PATCH |
| `debugbar.assets.css` | `/_debugbar\/assets\/stylesheets` | GET, HEAD |
| `debugbar.assets.js` | `/_debugbar\/assets\/javascript` | GET, HEAD |
| `debugbar.cache.delete` | `/_debugbar\/cache\/{key}\/{tags?}` | DELETE |
| `debugbar.clockwork` | `/_debugbar\/clockwork\/{id}` | GET, HEAD |
| `debugbar.openhandler` | `/_debugbar\/open` | GET, HEAD |
| `debugbar.queries.explain` | `/_debugbar\/queries\/explain` | POST |
| `double-entry.balance-sheets.add-note` | `/double-entry\/balance-sheets\/{id}\/notes` | POST |
| `double-entry.balance-sheets.compare` | `/double-entry\/balance-sheets\/compare` | POST |
| `double-entry.balance-sheets.comparison` | `/double-entry\/balance-sheets\/comparison\/{id}` | GET, HEAD |
| `double-entry.balance-sheets.comparison.print` | `/double-entry\/balance-sheets\/comparison\/print` | GET, HEAD |
| `double-entry.balance-sheets.comparisons` | `/double-entry\/balance-sheets\/comparisons` | GET, HEAD |
| `double-entry.balance-sheets.delete-note` | `/double-entry\/balance-sheets\/{balanceSheetId}\/notes\/{noteId}` | DELETE |
| `double-entry.balance-sheets.destroy` | `/double-entry\/balance-sheets\/{id}` | DELETE |
| `double-entry.balance-sheets.finalize` | `/double-entry\/balance-sheets\/{id}\/finalize` | POST |
| `double-entry.balance-sheets.index` | `/double-entry\/balance-sheets` | GET, HEAD |
| `double-entry.balance-sheets.list` | `/double-entry\/balance-sheets\/list` | GET, HEAD |
| `double-entry.balance-sheets.print` | `/double-entry\/balance-sheets\/{id}\/print` | GET, HEAD |
| `double-entry.balance-sheets.show` | `/double-entry\/balance-sheets\/{id}` | GET, HEAD |
| `double-entry.balance-sheets.store` | `/double-entry\/balance-sheets` | POST |
| `double-entry.balance-sheets.year-end-close` | `/double-entry\/balance-sheets\/year-end-close` | POST |
| `double-entry.ledger-summary.index` | `/double-entry\/ledger-summary` | GET, HEAD |
| `double-entry.ledger-summary.print` | `/double-entry\/ledger-summary\/print` | GET, HEAD |
| `double-entry.manual-journal-entries.create` | `/double-entry\/ledger-summary\/manual-journal-entries\/create` | GET, HEAD |
| `double-entry.manual-journal-entries.destroy` | `/double-entry\/ledger-summary\/manual-journal-entries\/{id}` | DELETE |
| `double-entry.manual-journal-entries.edit` | `/double-entry\/ledger-summary\/manual-journal-entries\/{id}\/edit` | GET, HEAD |
| `double-entry.manual-journal-entries.index` | `/double-entry\/ledger-summary\/manual-journal-entries` | GET, HEAD |
| `double-entry.manual-journal-entries.post` | `/double-entry\/ledger-summary\/manual-journal-entries\/{id}\/post` | POST |
| `double-entry.manual-journal-entries.show` | `/double-entry\/ledger-summary\/manual-journal-entries\/{id}` | GET, HEAD |
| `double-entry.manual-journal-entries.store` | `/double-entry\/ledger-summary\/manual-journal-entries` | POST |
| `double-entry.manual-journal-entries.update` | `/double-entry\/ledger-summary\/manual-journal-entries\/{id}` | PUT |
| `double-entry.profit-loss.index` | `/double-entry\/profit-loss` | GET, HEAD |
| `double-entry.profit-loss.print` | `/double-entry\/profit-loss\/print` | GET, HEAD |
| `double-entry.reports.account-balance` | `/double-entry\/reports\/account-balance` | GET, HEAD |
| `double-entry.reports.account-balance.print` | `/double-entry\/reports\/account-balance\/print` | GET, HEAD |
| `double-entry.reports.account-statement` | `/double-entry\/reports\/account-statement` | GET, HEAD |
| `double-entry.reports.account-statement.print` | `/double-entry\/reports\/account-statement\/print` | GET, HEAD |
| `double-entry.reports.cash-flow` | `/double-entry\/reports\/cash-flow` | GET, HEAD |
| `double-entry.reports.cash-flow.print` | `/double-entry\/reports\/cash-flow\/print` | GET, HEAD |
| `double-entry.reports.expense-report` | `/double-entry\/reports\/expense-report` | GET, HEAD |
| `double-entry.reports.expense-report.print` | `/double-entry\/reports\/expense-report\/print` | GET, HEAD |
| `double-entry.reports.general-ledger` | `/double-entry\/reports\/general-ledger` | GET, HEAD |
| `double-entry.reports.general-ledger.print` | `/double-entry\/reports\/general-ledger\/print` | GET, HEAD |
| `double-entry.reports.index` | `/double-entry\/reports` | GET, HEAD |
| `double-entry.reports.journal-entry` | `/double-entry\/reports\/journal-entry` | GET, HEAD |
| `double-entry.reports.journal-entry.print` | `/double-entry\/reports\/journal-entry\/print` | GET, HEAD |
| `double-entry.trial-balance.index` | `/double-entry\/trial-balance` | GET, HEAD |
| `double-entry.trial-balance.print` | `/double-entry\/trial-balance\/print` | GET, HEAD |
| `easebuzz.plan.pay` | `/easebuzz\/plan\/company\/payment` | POST |
| `easebuzz.plan.status` | `/easebuzz\/plan\/company\/status` | GET, POST, HEAD |
| `easebuzz.settings.update` | `/easebuzz\/settings` | POST |
| `email-templates.edit` | `/email-templates\/{emailTemplate}\/edit` | GET, HEAD |
| `email-templates.index` | `/email-templates` | GET, HEAD |
| `email-templates.language-content` | `/email-templates\/{emailTemplate}\/language\/{lang}` | GET, HEAD |
| `email-templates.update` | `/email-templates\/{emailTemplate}` | PUT |
| `email-templates.update-meta` | `/email-templates\/{emailTemplate}\/update-meta` | PUT |
| `email.notification.setting.store` | `/email-notification-settings-save` | POST |
| `faq.file.import` | `/faq\/import\/export` | GET, HEAD |
| `faq.import` | `/faq\/import` | POST |
| `faq.import.data` | `/faq\/data\/import` | POST |
| `faq.import.modal` | `/faq\/import\/modal` | GET, HEAD |
| `fedapay.settings.update` | `/fedapay\/settings` | POST |
| `flutterwave.settings.update` | `/flutterwave\/settings` | POST |
| `formbuilder.forms.conversion` | `/form-builder\/forms\/{form}\/conversion` | GET, HEAD |
| `formbuilder.forms.conversion.data` | `/form-builder\/forms\/{form}\/conversion-data` | GET, HEAD |
| `formbuilder.forms.conversion.update` | `/form-builder\/forms\/{form}\/conversion` | POST |
| `formbuilder.forms.create` | `/form-builder\/forms\/create` | GET, HEAD |
| `formbuilder.forms.destroy` | `/form-builder\/forms\/{form}` | DELETE |
| `formbuilder.forms.edit` | `/form-builder\/forms\/{form}\/edit` | GET, HEAD |
| `formbuilder.forms.fields.destroy` | `/form-builder\/forms\/{form}\/fields\/{field}` | DELETE |
| `formbuilder.forms.fields.update` | `/form-builder\/forms\/{form}\/fields` | PUT |
| `formbuilder.forms.index` | `/form-builder\/forms` | GET, HEAD |
| `formbuilder.forms.responses` | `/form-builder\/forms\/{form}\/responses` | GET, HEAD |
| `formbuilder.forms.responses.destroy` | `/form-builder\/forms\/{form}\/responses\/{response}` | DELETE |
| `formbuilder.forms.store` | `/form-builder\/forms` | POST |
| `formbuilder.forms.update` | `/form-builder\/forms\/{form}` | POST |
| `formbuilder.public.form.show` | `/form-builder\/{code}` | GET, HEAD |
| `formbuilder.public.form.submit` | `/form-builder\/{code}` | POST |
| `goal.categories.destroy` | `/goal\/categories\/{category}` | DELETE |
| `goal.categories.index` | `/goal\/categories` | GET, HEAD |
| `goal.categories.store` | `/goal\/categories` | POST |
| `goal.categories.update` | `/goal\/categories\/{category}` | PUT |
| `goal.contributions.destroy` | `/goal\/contributions\/{contribution}` | DELETE |
| `goal.contributions.index` | `/goal\/contributions` | GET, HEAD |
| `goal.contributions.store` | `/goal\/contributions` | POST |
| `goal.contributions.update` | `/goal\/contributions\/{contribution}` | PUT |
| `goal.goals.active` | `/goal\/goals\/{goal}` | POST |
| `goal.goals.destroy` | `/goal\/goals\/{goal}` | DELETE |
| `goal.goals.index` | `/goal\/goals` | GET, HEAD |
| `goal.goals.show` | `/goal\/goals\/{goal}` | GET, HEAD |
| `goal.goals.store` | `/goal\/goals` | POST |
| `goal.goals.update` | `/goal\/goals\/{goal}` | PUT |
| `goal.milestones.destroy` | `/goal\/milestones\/{milestone}` | DELETE |
| `goal.milestones.index` | `/goal\/milestones` | GET, HEAD |
| `goal.milestones.show` | `/goal\/milestones\/{milestone}` | GET, HEAD |
| `goal.milestones.store` | `/goal\/milestones` | POST |
| `goal.milestones.update` | `/goal\/milestones\/{milestone}` | PUT |
| `goal.tracking.destroy` | `/goal\/tracking\/{goalTracking}` | DELETE |
| `goal.tracking.index` | `/goal\/tracking` | GET, HEAD |
| `goal.tracking.show` | `/goal\/tracking\/{goalTracking}` | GET, HEAD |
| `goal.tracking.store` | `/goal\/tracking` | POST |
| `goal.tracking.update` | `/goal\/tracking\/{goalTracking}` | PUT |
| `google-captcha.settings.update` | `/google-captcha\/settings\/update` | POST |
| `helpdesk-categories.create` | `/helpdesk-categories\/create` | GET, HEAD |
| `helpdesk-categories.destroy` | `/helpdesk-categories\/{helpdesk_category}` | DELETE |
| `helpdesk-categories.edit` | `/helpdesk-categories\/{helpdesk_category}\/edit` | GET, HEAD |
| `helpdesk-categories.index` | `/helpdesk-categories` | GET, HEAD |
| `helpdesk-categories.show` | `/helpdesk-categories\/{helpdesk_category}` | GET, HEAD |
| `helpdesk-categories.store` | `/helpdesk-categories` | POST |
| `helpdesk-categories.update` | `/helpdesk-categories\/{helpdesk_category}` | PUT, PATCH |
| `helpdesk-replies.destroy` | `/helpdesk-replies\/{reply}` | DELETE |
| `helpdesk-replies.store` | `/helpdesk-tickets\/{ticket}\/replies` | POST |
| `helpdesk-tickets.create` | `/helpdesk-tickets\/create` | GET, HEAD |
| `helpdesk-tickets.destroy` | `/helpdesk-tickets\/{helpdesk_ticket}` | DELETE |
| `helpdesk-tickets.edit` | `/helpdesk-tickets\/{helpdesk_ticket}\/edit` | GET, HEAD |
| `helpdesk-tickets.index` | `/helpdesk-tickets` | GET, HEAD |
| `helpdesk-tickets.show` | `/helpdesk-tickets\/{helpdesk_ticket}` | GET, HEAD |
| `helpdesk-tickets.store` | `/helpdesk-tickets` | POST |
| `helpdesk-tickets.update` | `/helpdesk-tickets\/{helpdesk_ticket}` | PUT, PATCH |
| `hrm.acknowledgments.destroy` | `/hrm\/acknowledgments\/{acknowledgment}` | DELETE |
| `hrm.acknowledgments.edit` | `/hrm\/acknowledgments\/{acknowledgment}\/edit` | GET, HEAD |
| `hrm.acknowledgments.index` | `/hrm\/acknowledgments` | GET, HEAD |
| `hrm.acknowledgments.store` | `/hrm\/acknowledgments` | POST |
| `hrm.acknowledgments.update` | `/hrm\/acknowledgments\/{acknowledgment}` | PUT |
| `hrm.acknowledgments.update-status` | `/hrm\/acknowledgments\/{acknowledgment}\/status` | PUT |
| `hrm.allowance-types.destroy` | `/hrm\/allowance-types\/{allowancetype}` | DELETE |
| `hrm.allowance-types.edit` | `/hrm\/allowance-types\/{allowancetype}\/edit` | GET, HEAD |
| `hrm.allowance-types.index` | `/hrm\/allowance-types` | GET, HEAD |
| `hrm.allowance-types.store` | `/hrm\/allowance-types` | POST |
| `hrm.allowance-types.update` | `/hrm\/allowance-types\/{allowancetype}` | PUT |
| `hrm.allowances.destroy` | `/hrm\/allowances\/{allowance}` | DELETE |
| `hrm.allowances.store` | `/hrm\/allowances` | POST |
| `hrm.allowances.update` | `/hrm\/allowances\/{allowance}` | PUT |
| `hrm.announcement-categories.destroy` | `/hrm\/announcement-categories\/{announcementcategory}` | DELETE |
| `hrm.announcement-categories.edit` | `/hrm\/announcement-categories\/{announcementcategory}\/edit` | GET, HEAD |
| `hrm.announcement-categories.index` | `/hrm\/announcement-categories` | GET, HEAD |
| `hrm.announcement-categories.store` | `/hrm\/announcement-categories` | POST |
| `hrm.announcement-categories.update` | `/hrm\/announcement-categories\/{announcementcategory}` | PUT |
| `hrm.announcements.destroy` | `/hrm\/announcements\/{announcement}` | DELETE |
| `hrm.announcements.edit` | `/hrm\/announcements\/{announcement}\/edit` | GET, HEAD |
| `hrm.announcements.index` | `/hrm\/announcements` | GET, HEAD |
| `hrm.announcements.store` | `/hrm\/announcements` | POST |
| `hrm.announcements.update` | `/hrm\/announcements\/{announcement}` | PUT |
| `hrm.announcements.update-status` | `/hrm\/announcements\/{announcement}\/status` | PUT |
| `hrm.attendances.clock-in` | `/hrm\/attendances\/clock-in` | POST |
| `hrm.attendances.clock-out` | `/hrm\/attendances\/clock-out` | POST |
| `hrm.attendances.clock-status` | `/hrm\/attendances\/clock-status` | GET, HEAD |
| `hrm.attendances.destroy` | `/hrm\/attendances\/{attendance}` | DELETE |
| `hrm.attendances.index` | `/hrm\/attendances` | GET, HEAD |
| `hrm.attendances.store` | `/hrm\/attendances` | POST |
| `hrm.attendances.update` | `/hrm\/attendances\/{attendance}` | PUT |
| `hrm.award-types.destroy` | `/hrm\/award-types\/{awardtype}` | DELETE |
| `hrm.award-types.edit` | `/hrm\/award-types\/{awardtype}\/edit` | GET, HEAD |
| `hrm.award-types.index` | `/hrm\/award-types` | GET, HEAD |
| `hrm.award-types.store` | `/hrm\/award-types` | POST |
| `hrm.award-types.update` | `/hrm\/award-types\/{awardtype}` | PUT |
| `hrm.awards.destroy` | `/hrm\/awards\/{award}` | DELETE |
| `hrm.awards.edit` | `/hrm\/awards\/{award}\/edit` | GET, HEAD |
| `hrm.awards.index` | `/hrm\/awards` | GET, HEAD |
| `hrm.awards.store` | `/hrm\/awards` | POST |
| `hrm.awards.update` | `/hrm\/awards\/{award}` | PUT |
| `hrm.branches.destroy` | `/hrm\/branches\/{branch}` | DELETE |
| `hrm.branches.edit` | `/hrm\/branches\/{branch}\/edit` | GET, HEAD |
| `hrm.branches.index` | `/hrm\/branches` | GET, HEAD |
| `hrm.branches.store` | `/hrm\/branches` | POST |
| `hrm.branches.update` | `/hrm\/branches\/{branch}` | PUT |
| `hrm.complaint-types.destroy` | `/hrm\/complaint-types\/{complainttype}` | DELETE |
| `hrm.complaint-types.edit` | `/hrm\/complaint-types\/{complainttype}\/edit` | GET, HEAD |
| `hrm.complaint-types.index` | `/hrm\/complaint-types` | GET, HEAD |
| `hrm.complaint-types.store` | `/hrm\/complaint-types` | POST |
| `hrm.complaint-types.update` | `/hrm\/complaint-types\/{complainttype}` | PUT |
| `hrm.complaints.destroy` | `/hrm\/complaints\/{complaint}` | DELETE |
| `hrm.complaints.edit` | `/hrm\/complaints\/{complaint}\/edit` | GET, HEAD |
| `hrm.complaints.index` | `/hrm\/complaints` | GET, HEAD |
| `hrm.complaints.store` | `/hrm\/complaints` | POST |
| `hrm.complaints.update` | `/hrm\/complaints\/{complaint}` | PUT |
| `hrm.complaints.update-status` | `/hrm\/complaints\/{complaint}\/status` | PUT |
| `hrm.deduction-types.destroy` | `/hrm\/deduction-types\/{deductiontype}` | DELETE |
| `hrm.deduction-types.edit` | `/hrm\/deduction-types\/{deductiontype}\/edit` | GET, HEAD |
| `hrm.deduction-types.index` | `/hrm\/deduction-types` | GET, HEAD |
| `hrm.deduction-types.store` | `/hrm\/deduction-types` | POST |
| `hrm.deduction-types.update` | `/hrm\/deduction-types\/{deductiontype}` | PUT |
| `hrm.deductions.destroy` | `/hrm\/deductions\/{deduction}\/{employee}` | DELETE |
| `hrm.deductions.store` | `/hrm\/deductions` | POST |
| `hrm.deductions.update` | `/hrm\/deductions\/{deduction}` | PUT |
| `hrm.departments.destroy` | `/hrm\/departments\/{department}` | DELETE |
| `hrm.departments.edit` | `/hrm\/departments\/{department}\/edit` | GET, HEAD |
| `hrm.departments.index` | `/hrm\/departments` | GET, HEAD |
| `hrm.departments.store` | `/hrm\/departments` | POST |
| `hrm.departments.update` | `/hrm\/departments\/{department}` | PUT |
| `hrm.designations.destroy` | `/hrm\/designations\/{designation}` | DELETE |
| `hrm.designations.edit` | `/hrm\/designations\/{designation}\/edit` | GET, HEAD |
| `hrm.designations.index` | `/hrm\/designations` | GET, HEAD |
| `hrm.designations.store` | `/hrm\/designations` | POST |
| `hrm.designations.update` | `/hrm\/designations\/{designation}` | PUT |
| `hrm.document-categories.destroy` | `/hrm\/document-categories\/{documentcategory}` | DELETE |
| `hrm.document-categories.edit` | `/hrm\/document-categories\/{documentcategory}\/edit` | GET, HEAD |
| `hrm.document-categories.index` | `/hrm\/document-categories` | GET, HEAD |
| `hrm.document-categories.store` | `/hrm\/document-categories` | POST |
| `hrm.document-categories.update` | `/hrm\/document-categories\/{documentcategory}` | PUT |
| `hrm.documents.destroy` | `/hrm\/documents\/{hrmDocument}` | DELETE |
| `hrm.documents.edit` | `/hrm\/documents\/{document}\/edit` | GET, HEAD |
| `hrm.documents.index` | `/hrm\/documents` | GET, HEAD |
| `hrm.documents.store` | `/hrm\/documents` | POST |
| `hrm.documents.update` | `/hrm\/documents\/{hrmDocument}` | PUT |
| `hrm.documents.update-status` | `/hrm\/documents\/{hrmDocument}\/status` | PUT |
| `hrm.employee-document-types.destroy` | `/hrm\/employee-document-types\/{employeedocumenttype}` | DELETE |
| `hrm.employee-document-types.edit` | `/hrm\/employee-document-types\/{employeedocumenttype}\/edit` | GET, HEAD |
| `hrm.employee-document-types.index` | `/hrm\/employee-document-types` | GET, HEAD |
| `hrm.employee-document-types.store` | `/hrm\/employee-document-types` | POST |
| `hrm.employee-document-types.update` | `/hrm\/employee-document-types\/{employeedocumenttype}` | PUT |
| `hrm.employee-documents.destroy` | `/hrm\/employees\/{employeeId}\/documents\/{document}` | DELETE |
| `hrm.employee-transfers.destroy` | `/hrm\/employee-transfers\/{employeetransfer}` | DELETE |
| `hrm.employee-transfers.edit` | `/hrm\/employee-transfers\/{employeetransfer}\/edit` | GET, HEAD |
| `hrm.employee-transfers.index` | `/hrm\/employee-transfers` | GET, HEAD |
| `hrm.employee-transfers.show` | `/hrm\/employee-transfers\/{employeetransfer}\/show` | GET, HEAD |
| `hrm.employee-transfers.store` | `/hrm\/employee-transfers` | POST |
| `hrm.employee-transfers.update` | `/hrm\/employee-transfers\/{employeetransfer}` | PUT |
| `hrm.employee-transfers.update-status` | `/hrm\/employee-transfers\/{employeetransfer}\/status` | PUT |
| `hrm.employees.create` | `/hrm\/employees\/create` | GET, HEAD |
| `hrm.employees.destroy` | `/hrm\/employees\/{employee}` | DELETE |
| `hrm.employees.edit` | `/hrm\/employees\/{employee}\/edit` | GET, HEAD |
| `hrm.employees.index` | `/hrm\/employees` | GET, HEAD |
| `hrm.employees.shifts` | `/hrm\/employees\/{employee}\/shifts` | GET, HEAD |
| `hrm.employees.show` | `/hrm\/employees\/{employee}` | GET, HEAD |
| `hrm.employees.store` | `/hrm\/employees` | POST |
| `hrm.employees.update` | `/hrm\/employees\/{employee}` | PUT |
| `hrm.event-types.approved-bies` | `/hrm\/event-types\/{eventType}\/approved-bies` | GET, HEAD |
| `hrm.event-types.destroy` | `/hrm\/event-types\/{eventtype}` | DELETE |
| `hrm.event-types.edit` | `/hrm\/event-types\/{eventtype}\/edit` | GET, HEAD |
| `hrm.event-types.index` | `/hrm\/event-types` | GET, HEAD |
| `hrm.event-types.store` | `/hrm\/event-types` | POST |
| `hrm.event-types.update` | `/hrm\/event-types\/{eventtype}` | PUT |
| `hrm.events.calendar` | `/hrm\/events\/event-calendar` | GET, HEAD |
| `hrm.events.destroy` | `/hrm\/events\/{event}` | DELETE |
| `hrm.events.edit` | `/hrm\/events\/{event}\/edit` | GET, HEAD |
| `hrm.events.index` | `/hrm\/events` | GET, HEAD |
| `hrm.events.status-update` | `/hrm\/events\/{event}\/status-update` | PUT |
| `hrm.events.store` | `/hrm\/events` | POST |
| `hrm.events.update` | `/hrm\/events\/{event}` | PUT |
| `hrm.holiday-types.destroy` | `/hrm\/holiday-types\/{holidaytype}` | DELETE |
| `hrm.holiday-types.edit` | `/hrm\/holiday-types\/{holidaytype}\/edit` | GET, HEAD |
| `hrm.holiday-types.index` | `/hrm\/holiday-types` | GET, HEAD |
| `hrm.holiday-types.store` | `/hrm\/holiday-types` | POST |
| `hrm.holiday-types.update` | `/hrm\/holiday-types\/{holidaytype}` | PUT |
| `hrm.holidays.destroy` | `/hrm\/holidays\/{holiday}` | DELETE |
| `hrm.holidays.edit` | `/hrm\/holidays\/{holiday}\/edit` | GET, HEAD |
| `hrm.holidays.index` | `/hrm\/holidays` | GET, HEAD |
| `hrm.holidays.store` | `/hrm\/holidays` | POST |
| `hrm.holidays.update` | `/hrm\/holidays\/{holiday}` | PUT |
| `hrm.index` | `/dashboard\/hrm` | GET, HEAD |
| `hrm.ip-restricts.destroy` | `/hrm\/ip-restricts\/{iprestrict}` | DELETE |
| `hrm.ip-restricts.index` | `/hrm\/ip-restricts` | GET, HEAD |
| `hrm.ip-restricts.store` | `/hrm\/ip-restricts` | POST |
| `hrm.ip-restricts.toggle-setting` | `/hrm\/ip-restricts\/toggle-setting` | POST |
| `hrm.ip-restricts.update` | `/hrm\/ip-restricts\/{iprestrict}` | PUT |
| `hrm.leave-applications.destroy` | `/hrm\/leave-applications\/{leaveapplication}` | DELETE |
| `hrm.leave-applications.edit` | `/hrm\/leave-applications\/{leaveapplication}\/edit` | GET, HEAD |
| `hrm.leave-applications.index` | `/hrm\/leave-applications` | GET, HEAD |
| `hrm.leave-applications.store` | `/hrm\/leave-applications` | POST |
| `hrm.leave-applications.update` | `/hrm\/leave-applications\/{leaveapplication}` | PUT |
| `hrm.leave-applications.updateStatus` | `/hrm\/leave-applications\/{leaveapplication}\/status` | PUT |
| `hrm.leave-balance` | `/hrm\/leave-balance\/{employee}\/{leaveType}` | GET, HEAD |
| `hrm.leave-balance.index` | `/hrm\/leave-balance` | GET, HEAD |
| `hrm.leave-types.destroy` | `/hrm\/leave-types\/{leavetype}` | DELETE |
| `hrm.leave-types.edit` | `/hrm\/leave-types\/{leavetype}\/edit` | GET, HEAD |
| `hrm.leave-types.index` | `/hrm\/leave-types` | GET, HEAD |
| `hrm.leave-types.store` | `/hrm\/leave-types` | POST |
| `hrm.leave-types.update` | `/hrm\/leave-types\/{leavetype}` | PUT |
| `hrm.loan-types.destroy` | `/hrm\/loan-types\/{loantype}` | DELETE |
| `hrm.loan-types.edit` | `/hrm\/loan-types\/{loantype}\/edit` | GET, HEAD |
| `hrm.loan-types.index` | `/hrm\/loan-types` | GET, HEAD |
| `hrm.loan-types.store` | `/hrm\/loan-types` | POST |
| `hrm.loan-types.update` | `/hrm\/loan-types\/{loantype}` | PUT |
| `hrm.loans.destroy` | `/hrm\/loans\/{loan}\/{employee}` | DELETE |
| `hrm.loans.store` | `/hrm\/loans` | POST |
| `hrm.loans.update` | `/hrm\/loans\/{loan}` | PUT |
| `hrm.overtimes.destroy` | `/hrm\/overtimes\/{overtime}\/{employee}` | DELETE |
| `hrm.overtimes.store` | `/hrm\/overtimes` | POST |
| `hrm.overtimes.update` | `/hrm\/overtimes\/{overtime}` | PUT |
| `hrm.payroll-entries.destroy` | `/hrm\/payroll-entries\/{payrollEntry}` | DELETE |
| `hrm.payroll-entries.pay` | `/hrm\/payroll-entries\/{payrollEntry}\/pay` | PATCH |
| `hrm.payroll-entries.print` | `/hrm\/payroll-entries\/{payrollEntry}\/print` | GET, HEAD |
| `hrm.payrolls.destroy` | `/hrm\/payrolls\/{payroll}` | DELETE |
| `hrm.payrolls.edit` | `/hrm\/payrolls\/{payroll}\/edit` | GET, HEAD |
| `hrm.payrolls.index` | `/hrm\/payrolls` | GET, HEAD |
| `hrm.payrolls.run` | `/hrm\/payrolls\/{payroll}\/run` | POST |
| `hrm.payrolls.show` | `/hrm\/payrolls\/{payroll}` | GET, HEAD |
| `hrm.payrolls.store` | `/hrm\/payrolls` | POST |
| `hrm.payrolls.update` | `/hrm\/payrolls\/{payroll}` | PUT |
| `hrm.promotions.destroy` | `/hrm\/promotions\/{promotion}` | DELETE |
| `hrm.promotions.edit` | `/hrm\/promotions\/{promotion}\/edit` | GET, HEAD |
| `hrm.promotions.index` | `/hrm\/promotions` | GET, HEAD |
| `hrm.promotions.store` | `/hrm\/promotions` | POST |
| `hrm.promotions.update` | `/hrm\/promotions\/{promotion}` | PUT |
| `hrm.promotions.update-status` | `/hrm\/promotions\/{promotion}\/status` | PUT |
| `hrm.resignations.destroy` | `/hrm\/resignations\/{resignation}` | DELETE |
| `hrm.resignations.edit` | `/hrm\/resignations\/{resignation}\/edit` | GET, HEAD |
| `hrm.resignations.index` | `/hrm\/resignations` | GET, HEAD |
| `hrm.resignations.store` | `/hrm\/resignations` | POST |
| `hrm.resignations.update` | `/hrm\/resignations\/{resignation}` | PUT |
| `hrm.resignations.update-status` | `/hrm\/resignations\/{resignation}\/status\/{status}` | PUT |
| `hrm.set-salary.index` | `/hrm\/set-salary` | GET, HEAD |
| `hrm.set-salary.show` | `/hrm\/set-salary\/{employee}` | GET, HEAD |
| `hrm.set-salary.update` | `/hrm\/set-salary\/{employee}` | PUT |
| `hrm.shifts.destroy` | `/hrm\/shifts\/{shift}` | DELETE |
| `hrm.shifts.edit` | `/hrm\/shifts\/{shift}\/edit` | GET, HEAD |
| `hrm.shifts.index` | `/hrm\/shifts` | GET, HEAD |
| `hrm.shifts.store` | `/hrm\/shifts` | POST |
| `hrm.shifts.update` | `/hrm\/shifts\/{shift}` | PUT |
| `hrm.termination-types.destroy` | `/hrm\/termination-types\/{terminationtype}` | DELETE |
| `hrm.termination-types.edit` | `/hrm\/termination-types\/{terminationtype}\/edit` | GET, HEAD |
| `hrm.termination-types.index` | `/hrm\/termination-types` | GET, HEAD |
| `hrm.termination-types.store` | `/hrm\/termination-types` | POST |
| `hrm.termination-types.update` | `/hrm\/termination-types\/{terminationtype}` | PUT |
| `hrm.terminations.destroy` | `/hrm\/terminations\/{termination}` | DELETE |
| `hrm.terminations.edit` | `/hrm\/terminations\/{termination}\/edit` | GET, HEAD |
| `hrm.terminations.index` | `/hrm\/terminations` | GET, HEAD |
| `hrm.terminations.store` | `/hrm\/terminations` | POST |
| `hrm.terminations.update` | `/hrm\/terminations\/{termination}` | PUT |
| `hrm.terminations.update-status` | `/hrm\/terminations\/{termination}\/status` | PUT |
| `hrm.users.leave_types` | `/hrm\/users\/{employee}\/leave_types` | GET, HEAD |
| `hrm.users.warning-bies` | `/hrm\/users\/{employee}\/warning-bies` | GET, HEAD |
| `hrm.users.warning-types` | `/hrm\/users\/{warningBy}\/warning-types` | GET, HEAD |
| `hrm.warning-types.destroy` | `/hrm\/warning-types\/{warningtype}` | DELETE |
| `hrm.warning-types.edit` | `/hrm\/warning-types\/{warningtype}\/edit` | GET, HEAD |
| `hrm.warning-types.index` | `/hrm\/warning-types` | GET, HEAD |
| `hrm.warning-types.store` | `/hrm\/warning-types` | POST |
| `hrm.warning-types.update` | `/hrm\/warning-types\/{warningtype}` | PUT |
| `hrm.warnings.destroy` | `/hrm\/warnings\/{warning}` | DELETE |
| `hrm.warnings.edit` | `/hrm\/warnings\/{warning}\/edit` | GET, HEAD |
| `hrm.warnings.index` | `/hrm\/warnings` | GET, HEAD |
| `hrm.warnings.response` | `/hrm\/warnings\/{warning}\/response` | PUT |
| `hrm.warnings.store` | `/hrm\/warnings` | POST |
| `hrm.warnings.update` | `/hrm\/warnings\/{warning}` | PUT |
| `hrm.working-days.index` | `/hrm\/working-days` | GET, HEAD |
| `hrm.working-days.update` | `/hrm\/working-days` | PUT |
| `ignition.executeSolution` | `/_ignition\/execute-solution` | POST |
| `ignition.healthCheck` | `/_ignition\/health-check` | GET, HEAD |
| `ignition.updateConfig` | `/_ignition\/update-config` | POST |
| `installer.database` | `/install\/database` | GET, HEAD |
| `installer.database.store` | `/install\/database` | POST |
| `installer.environment` | `/install\/environment` | GET, HEAD |
| `installer.environment.store` | `/install\/environment` | POST |
| `installer.final` | `/install\/final` | GET, HEAD |
| `installer.permissions` | `/install\/permissions` | GET, HEAD |
| `installer.requirements` | `/install\/requirements` | GET, HEAD |
| `installer.welcome` | `/install` | GET, HEAD |
| `iyzipay.settings.update` | `/iyzipay\/settings` | POST |
| `khalti.plan.pay` | `/khalti\/plan\/company\/payment` | POST |
| `khalti.plan.status` | `/khalti\/plan\/company\/status` | GET, HEAD |
| `khalti.settings.update` | `/khalti\/settings` | POST |
| `knowledge-category.destroy` | `/support-ticket\/knowledge-categories\/{category}` | DELETE |
| `knowledge-category.import` | `/knowledge-category\/import` | GET, HEAD |
| `knowledge-category.import.data` | `/knowledge-category\/data\/import` | POST |
| `knowledge-category.import.store` | `/knowledge-category\/import` | POST |
| `knowledge-category.index` | `/support-ticket\/knowledge-categories` | GET, HEAD |
| `knowledge-category.store` | `/support-ticket\/knowledge-categories` | POST |
| `knowledge-category.update` | `/support-ticket\/knowledge-categories\/{category}` | PUT |
| `knowledge.file.import` | `/knowledge\/import\/export` | GET, HEAD |
| `knowledge.import` | `/knowledge\/import` | POST |
| `knowledge.import.data` | `/knowledge\/data\/import` | POST |
| `knowledge.import.modal` | `/knowledge\/import\/modal` | GET, HEAD |
| `landing-page.index` | `/landing-page` | GET, HEAD |
| `landing-page.store` | `/landing-page\/store` | POST |
| `landing.page` | `/\/` | GET, HEAD |
| `languages.change` | `/languages\/change` | POST |
| `languages.create` | `/languages\/create` | POST |
| `languages.delete` | `/languages\/{languageCode}` | DELETE |
| `languages.manage` | `/languages\/manage` | GET, HEAD |
| `languages.package.translations` | `/languages\/{locale}\/package\/{packageName}` | GET, HEAD |
| `languages.package.update` | `/languages\/{locale}\/package\/{packageName}\/update` | POST |
| `languages.toggle` | `/languages\/{languageCode}\/toggle` | PATCH |
| `languages.translations` | `/translations\/{locale}` | GET, HEAD |
| `languages.update` | `/languages\/{locale}\/update` | POST |
| `lead.calls.destroy` | `/crm\/calls\/{call}` | DELETE |
| `lead.calls.store` | `/crm\/calls` | POST |
| `lead.calls.update` | `/crm\/calls\/{call}` | PUT |
| `lead.deal-stages.destroy` | `/crm\/deal-stages\/{dealstage}` | DELETE |
| `lead.deal-stages.index` | `/crm\/deal-stages` | GET, HEAD |
| `lead.deal-stages.store` | `/crm\/deal-stages` | POST |
| `lead.deal-stages.update` | `/crm\/deal-stages\/{dealstage}` | PUT |
| `lead.deal-stages.update-order` | `/crm\/deal-stages\/update-order` | POST |
| `lead.deals.assign-clients` | `/crm\/deals\/{deal}\/assign-clients` | POST |
| `lead.deals.assign-products` | `/crm\/deals\/{deal}\/assign-products` | POST |
| `lead.deals.assign-sources` | `/crm\/deals\/{deal}\/assign-sources` | POST |
| `lead.deals.assign-users` | `/crm\/deals\/{deal}\/assign-users` | POST |
| `lead.deals.available-products` | `/crm\/deals\/{deal}\/available-products` | GET, HEAD |
| `lead.deals.change-status` | `/crm\/deals\/{deal}\/change-status` | POST |
| `lead.deals.create` | `/crm\/deals\/create` | GET, HEAD |
| `lead.deals.delete-file` | `/crm\/deals\/{deal}\/files\/{file}` | DELETE |
| `lead.deals.destroy` | `/crm\/deals\/{deal}` | DELETE |
| `lead.deals.edit` | `/crm\/deals\/{deal}\/edit` | GET, HEAD |
| `lead.deals.index` | `/crm\/deals` | GET, HEAD |
| `lead.deals.order` | `/crm\/deals\/order` | POST |
| `lead.deals.remove-client` | `/crm\/deals\/{deal}\/clients\/{client}` | DELETE |
| `lead.deals.remove-product` | `/crm\/deals\/{deal}\/products\/{product}` | DELETE |
| `lead.deals.remove-source` | `/crm\/deals\/{deal}\/sources\/{source}` | DELETE |
| `lead.deals.remove-user` | `/crm\/deals\/{deal}\/users\/{user}` | DELETE |
| `lead.deals.save-default-pipeline` | `/crm\/deals\/save-default-pipeline` | POST |
| `lead.deals.show` | `/crm\/deals\/{deal}` | GET, HEAD |
| `lead.deals.store` | `/crm\/deals` | POST |
| `lead.deals.store-discussion` | `/crm\/deals\/{deal}\/discussions` | POST |
| `lead.deals.store-email` | `/crm\/deals\/{deal}\/emails` | POST |
| `lead.deals.store-file` | `/crm\/deals\/{deal}\/files` | POST |
| `lead.deals.update` | `/crm\/deals\/{deal}` | PUT, PATCH |
| `lead.deals.update-labels` | `/crm\/deals\/{deal}\/labels` | PATCH |
| `lead.index` | `/dashboard\/crm` | GET, HEAD |
| `lead.labels.destroy` | `/crm\/labels\/{label}` | DELETE |
| `lead.labels.index` | `/crm\/labels` | GET, HEAD |
| `lead.labels.store` | `/crm\/labels` | POST |
| `lead.labels.update` | `/crm\/labels\/{label}` | PUT |
| `lead.lead-stages.destroy` | `/crm\/lead-stages\/{leadstage}` | DELETE |
| `lead.lead-stages.index` | `/crm\/lead-stages` | GET, HEAD |
| `lead.lead-stages.store` | `/crm\/lead-stages` | POST |
| `lead.lead-stages.update` | `/crm\/lead-stages\/{leadstage}` | PUT |
| `lead.lead-stages.update-order` | `/crm\/lead-stages\/update-order` | POST |
| `lead.leads.assign-products` | `/crm\/leads\/{lead}\/assign-products` | POST |
| `lead.leads.assign-sources` | `/crm\/leads\/{lead}\/assign-sources` | POST |
| `lead.leads.assign-users` | `/crm\/leads\/{lead}\/assign-users` | POST |
| `lead.leads.available-products` | `/crm\/leads\/{lead}\/available-products` | GET, HEAD |
| `lead.leads.available-sources` | `/crm\/leads\/{lead}\/available-sources` | GET, HEAD |
| `lead.leads.available-users` | `/crm\/leads\/{lead}\/available-users` | GET, HEAD |
| `lead.leads.convert-to-deal` | `/crm\/leads\/{lead}\/convert-to-deal` | POST |
| `lead.leads.create` | `/crm\/leads\/create` | GET, HEAD |
| `lead.leads.delete-file` | `/crm\/leads\/{lead}\/files\/{file}` | DELETE |
| `lead.leads.destroy` | `/crm\/leads\/{lead}` | DELETE |
| `lead.leads.edit` | `/crm\/leads\/{lead}\/edit` | GET, HEAD |
| `lead.leads.existing-clients` | `/crm\/leads\/existing-clients` | GET, HEAD |
| `lead.leads.index` | `/crm\/leads` | GET, HEAD |
| `lead.leads.order` | `/crm\/leads\/order` | POST |
| `lead.leads.remove-product` | `/crm\/leads\/{lead}\/products\/{product}` | DELETE |
| `lead.leads.remove-source` | `/crm\/leads\/{lead}\/sources\/{source}` | DELETE |
| `lead.leads.remove-user` | `/crm\/leads\/{lead}\/users\/{user}` | DELETE |
| `lead.leads.save-default-pipeline` | `/crm\/leads\/save-default-pipeline` | POST |
| `lead.leads.show` | `/crm\/leads\/{lead}` | GET, HEAD |
| `lead.leads.store` | `/crm\/leads` | POST |
| `lead.leads.store-discussion` | `/crm\/leads\/{lead}\/discussions` | POST |
| `lead.leads.store-email` | `/crm\/leads\/{lead}\/emails` | POST |
| `lead.leads.store-file` | `/crm\/leads\/{lead}\/files` | POST |
| `lead.leads.update` | `/crm\/leads\/{lead}` | PUT, PATCH |
| `lead.leads.update-labels` | `/crm\/leads\/{lead}\/labels` | PATCH |
| `lead.pipelines.create` | `/crm\/pipelines\/create` | GET, HEAD |
| `lead.pipelines.destroy` | `/crm\/pipelines\/{pipeline}` | DELETE |
| `lead.pipelines.edit` | `/crm\/pipelines\/{pipeline}\/edit` | GET, HEAD |
| `lead.pipelines.index` | `/crm\/pipelines` | GET, HEAD |
| `lead.pipelines.show` | `/crm\/pipelines\/{pipeline}` | GET, HEAD |
| `lead.pipelines.store` | `/crm\/pipelines` | POST |
| `lead.pipelines.update` | `/crm\/pipelines\/{pipeline}` | PUT, PATCH |
| `lead.reports.deals` | `/crm\/reports\/deals` | GET, HEAD |
| `lead.reports.index` | `/crm\/reports` | GET, HEAD |
| `lead.reports.leads` | `/crm\/reports\/leads` | GET, HEAD |
| `lead.sources.destroy` | `/crm\/sources\/{source}` | DELETE |
| `lead.sources.index` | `/crm\/sources` | GET, HEAD |
| `lead.sources.store` | `/crm\/sources` | POST |
| `lead.sources.update` | `/crm\/sources\/{source}` | PUT |
| `lead.stages.by-pipeline` | `/crm\/stages\/{pipeline}` | GET, HEAD |
| `lead.tasks.create` | `/crm\/tasks\/create` | GET, HEAD |
| `lead.tasks.destroy` | `/crm\/tasks\/{task}` | DELETE |
| `lead.tasks.edit` | `/crm\/tasks\/{task}\/edit` | GET, HEAD |
| `lead.tasks.index` | `/crm\/tasks` | GET, HEAD |
| `lead.tasks.show` | `/crm\/tasks\/{task}` | GET, HEAD |
| `lead.tasks.store` | `/crm\/tasks` | POST |
| `lead.tasks.update` | `/crm\/tasks\/{task}` | PUT, PATCH |
| `login` | `/login` | GET, HEAD |
| `logout` | `/logout` | POST |
| `marketplace` | `/marketplace\/{slug?}` | GET, HEAD |
| `marketplace.settings` | `/marketplace\/settings` | GET, HEAD |
| `marketplace.settings.store` | `/marketplace\/settings` | POST |
| `media-library` | `/media-library` | GET, HEAD |
| `media.batch` | `/media\/batch` | POST |
| `media.destroy` | `/media\/{id}` | DELETE |
| `media.directories.create` | `/media\/directories` | POST |
| `media.directories.destroy` | `/media\/directories\/{id}` | DELETE |
| `media.directories.update` | `/media\/directories\/{id}` | PUT |
| `media.directory.update` | `/media\/{id}\/directory` | PATCH |
| `media.download` | `/media\/{id}\/download` | GET, HEAD |
| `media.index` | `/media` | GET, HEAD |
| `mercado.plan.status` | `/mercado\/plan\/company\/status` | GET, HEAD |
| `mercado.plan.store` | `/mercado\/plan\/company\/payment` | POST |
| `mercado.settings.update` | `/mercado\/settings` | POST |
| `messenger.check-new-messages` | `/messenger\/check-new-messages` | GET, HEAD |
| `messenger.contacts` | `/messenger\/contacts` | GET, HEAD |
| `messenger.delete-message` | `/messenger\/messages\/{messageId}` | DELETE |
| `messenger.edit-message` | `/messenger\/messages\/{messageId}\/edit` | PUT |
| `messenger.favorites` | `/messenger\/favorites` | GET, HEAD |
| `messenger.index` | `/messenger` | GET, HEAD |
| `messenger.messages` | `/messenger\/messages\/{userId}` | GET, HEAD |
| `messenger.online-users` | `/messenger\/online-users` | GET, HEAD |
| `messenger.pinned` | `/messenger\/pinned` | GET, HEAD |
| `messenger.send` | `/messenger\/send` | POST |
| `messenger.set-offline` | `/messenger\/set-offline` | POST |
| `messenger.toggle-favorite` | `/messenger\/toggle-favorite` | POST |
| `messenger.toggle-pin` | `/messenger\/toggle-pin` | POST |
| `messenger.update-presence` | `/messenger\/update-presence` | POST |
| `midtrans.settings.update` | `/midtrans\/settings` | POST |
| `mollie.settings.update` | `/mollie\/settings` | POST |
| `newsletter-subscribers.destroy` | `/newsletter-subscribers\/{subscriber}` | DELETE |
| `newsletter-subscribers.export` | `/newsletter-subscribers\/export` | GET, HEAD |
| `newsletter-subscribers.index` | `/newsletter-subscribers` | GET, HEAD |
| `newsletter.subscribe` | `/newsletter\/subscribe` | POST |
| `notification-templates.edit` | `/notification-templates\/{notificationTemplate}\/edit` | GET, HEAD |
| `notification-templates.index` | `/notification-templates` | GET, HEAD |
| `notification-templates.language-content` | `/notification-templates\/{notificationTemplate}\/language\/{lang}` | GET, HEAD |
| `notification-templates.update` | `/notification-templates\/{notificationTemplate}` | PUT |
| `orders.index` | `/orders` | GET, HEAD |
| `orders.show` | `/orders\/{order}` | GET, HEAD |
| `ozow.plan.pay` | `/ozow\/plan\/company\/payment` | POST |
| `ozow.plan.status` | `/ozow\/plan\/company\/status` | GET, HEAD |
| `ozow.settings.update` | `/ozow\/settings` | POST |
| `paiementpro.settings.update` | `/paiementpro\/settings` | POST |
| `password.confirm` | `/confirm-password` | GET, HEAD |
| `password.email` | `/forgot-password` | POST |
| `password.request` | `/forgot-password` | GET, HEAD |
| `password.reset` | `/reset-password\/{token}` | GET, HEAD |
| `password.store` | `/reset-password` | POST |
| `password.update` | `/password` | PUT |
| `payfast.settings.update` | `/payfast\/settings` | POST |
| `payhere.plan.pay` | `/payhere\/plan\/company\/payment` | POST |
| `payhere.plan.status` | `/payhere\/plan\/company\/status` | GET, HEAD |
| `payhere.settings.update` | `/payhere\/settings` | POST |
| `payment.aamarpay.status` | `/aamarpay\/plan\/company\/status` | GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS |
| `payment.aamarpay.store` | `/aamarpay\/plan\/company\/payment` | POST |
| `payment.authorizenet.status` | `/authorizenet\/plan\/status` | GET, HEAD |
| `payment.authorizenet.store` | `/authorizenet\/plan\/payment` | POST |
| `payment.bank-transfer.store` | `/bank-transfer` | POST |
| `payment.benefit.status` | `/benefit\/plan\/company\/status` | GET, HEAD |
| `payment.benefit.store` | `/benefit\/plan\/company\/payment` | POST |
| `payment.cashfree.status` | `/payment\/cashfree\/status` | GET, HEAD |
| `payment.cashfree.store` | `/payment\/cashfree` | POST |
| `payment.cinetpay.status` | `/payment\/cinetpay\/status` | GET, HEAD |
| `payment.cinetpay.store` | `/payment\/cinetpay` | POST |
| `payment.fedapay.status` | `/fedapay\/plan\/company\/status\/{plan_id}` | GET, HEAD |
| `payment.fedapay.store` | `/fedapay\/plan\/company\/payment` | POST |
| `payment.flutterwave.cancel` | `/flutterwave\/plan\/cancel\/{order_id}` | GET, HEAD |
| `payment.flutterwave.status` | `/flutterwave\/plan\/status\/{order_id}` | GET, HEAD |
| `payment.flutterwave.store` | `/flutterwave\/plan\/payment` | POST |
| `payment.iyzipay.status` | `/iyzipay\/plan\/company\/status\/{plan_id}` | GET, POST, HEAD |
| `payment.iyzipay.store` | `/iyzipay\/plan\/company\/payment` | POST |
| `payment.midtrans.status` | `/midtrans\/plan\/company\/status` | GET, HEAD |
| `payment.midtrans.store` | `/midtrans\/plan\/company\/payment` | POST |
| `payment.mollie.status` | `/mollie\/plan\/company\/status\/{order_id}` | GET, HEAD |
| `payment.mollie.store` | `/mollie\/plan\/company\/payment` | POST |
| `payment.paiementpro.status` | `/paiementpro\/plan\/company\/status\/{plan_id}` | GET, HEAD |
| `payment.paiementpro.store` | `/paiementpro\/plan\/company\/payment` | POST |
| `payment.payfast.status` | `/payfast\/plan\/company\/status\/{order_id}` | GET, HEAD |
| `payment.payfast.store` | `/payfast\/plan\/company\/payment` | POST |
| `payment.paypal.status` | `/paypal\/plan\/company\/status\/{plan_id}` | GET, HEAD |
| `payment.paypal.store` | `/paypal\/plan\/company\/payment` | POST |
| `payment.paystack.status` | `/paystack\/plan\/company\/status\/{plan_id}` | GET, POST, HEAD |
| `payment.paystack.store` | `/paystack\/plan\/company\/payment` | POST |
| `payment.paytab.status` | `/paytab\/plan\/status` | GET, HEAD |
| `payment.paytab.store` | `/paytab\/plan\/payment` | POST |
| `payment.paytr.status` | `/paytr\/plan\/status` | GET, HEAD |
| `payment.paytr.store` | `/paytr\/plan\/payment` | POST |
| `payment.razorpay.status` | `/razorpay\/plan\/company\/status` | GET, HEAD |
| `payment.razorpay.store` | `/razorpay\/plan\/company\/payment` | POST |
| `payment.stripe.status` | `/stripe\/plan\/company\/status` | GET, HEAD |
| `payment.stripe.store` | `/stripe\/plan\/company\/payment` | POST |
| `payment.tap.status` | `/tap\/plan\/company\/status` | GET, HEAD |
| `payment.tap.store` | `/tap\/plan\/company\/payment` | POST |
| `payment.toyyibpay.status` | `/toyyibpay\/plan\/company\/status` | GET, HEAD |
| `payment.toyyibpay.store` | `/toyyibpay\/plan\/company\/payment` | POST |
| `payment.xendit.status` | `/xendit\/plan\/company\/status` | GET, HEAD |
| `payment.xendit.store` | `/xendit\/plan\/company\/payment` | POST |
| `payment.yookassa.status` | `/yookassa\/plan\/company\/status` | GET, HEAD |
| `payment.yookassa.store` | `/yookassa\/plan\/company\/payment` | POST |
| `paypal.settings.update` | `/paypal\/settings` | POST |
| `paystack.settings.update` | `/paystack\/settings` | POST |
| `paytab.settings.update` | `/paytab\/settings` | POST |
| `paytr.settings.update` | `/paytr\/settings` | POST |
| `performance.employee-goals.destroy` | `/performance\/employee-goals\/{employeeGoal}` | DELETE |
| `performance.employee-goals.index` | `/performance\/employee-goals` | GET, HEAD |
| `performance.employee-goals.store` | `/performance\/employee-goals` | POST |
| `performance.employee-goals.update` | `/performance\/employee-goals\/{employeeGoal}` | PUT |
| `performance.employee-reviews.conduct` | `/performance\/employee-reviews\/{employeeReview}\/conduct` | GET, HEAD |
| `performance.employee-reviews.conduct.store` | `/performance\/employee-reviews\/{employeeReview}\/conduct` | POST |
| `performance.employee-reviews.destroy` | `/performance\/employee-reviews\/{employeeReview}` | DELETE |
| `performance.employee-reviews.index` | `/performance\/employee-reviews` | GET, HEAD |
| `performance.employee-reviews.show` | `/performance\/employee-reviews\/{employeeReview}` | GET, HEAD |
| `performance.employee-reviews.store` | `/performance\/employee-reviews` | POST |
| `performance.employee-reviews.update` | `/performance\/employee-reviews\/{employeeReview}` | PUT |
| `performance.goal-types.destroy` | `/performance\/goal-types\/{goalType}` | DELETE |
| `performance.goal-types.index` | `/performance\/goal-types` | GET, HEAD |
| `performance.goal-types.store` | `/performance\/goal-types` | POST |
| `performance.goal-types.update` | `/performance\/goal-types\/{goalType}` | PUT |
| `performance.indicator-categories.destroy` | `/performance\/indicator-categories\/{indicatorCategory}` | DELETE |
| `performance.indicator-categories.index` | `/performance\/indicator-categories` | GET, HEAD |
| `performance.indicator-categories.store` | `/performance\/indicator-categories` | POST |
| `performance.indicator-categories.update` | `/performance\/indicator-categories\/{indicatorCategory}` | PUT |
| `performance.indicators.destroy` | `/performance\/indicators\/{indicator}` | DELETE |
| `performance.indicators.index` | `/performance\/indicators` | GET, HEAD |
| `performance.indicators.store` | `/performance\/indicators` | POST |
| `performance.indicators.update` | `/performance\/indicators\/{indicator}` | PUT |
| `performance.review-cycles.destroy` | `/performance\/review-cycles\/{reviewCycle}` | DELETE |
| `performance.review-cycles.index` | `/performance\/review-cycles` | GET, HEAD |
| `performance.review-cycles.show` | `/performance\/review-cycles\/{reviewCycle}` | GET, HEAD |
| `performance.review-cycles.store` | `/performance\/review-cycles` | POST |
| `performance.review-cycles.update` | `/performance\/review-cycles\/{reviewCycle}` | PUT |
| `plan.payment.coingate.status` | `/coingate\/plan\/payment\/coingate\/status` | GET, HEAD |
| `plan.payment.coingate.store` | `/coingate\/plan\/payment\/coingate` | POST |
| `plans.add-on.update-price` | `/plans\/add-on\/update-price` | POST |
| `plans.apply-coupon` | `/plans\/apply-coupon` | POST |
| `plans.assign-free` | `/plans\/{plan}\/assign-free` | POST |
| `plans.create` | `/plans\/create` | GET, HEAD |
| `plans.destroy` | `/plans\/{plan}` | DELETE |
| `plans.edit` | `/plans\/{plan}\/edit` | GET, HEAD |
| `plans.index` | `/plans` | GET, HEAD |
| `plans.show` | `/plans\/{plan}` | GET, HEAD |
| `plans.start-trial` | `/plans\/{plan}\/start-trial` | POST |
| `plans.store` | `/plans` | POST |
| `plans.subscribe` | `/plans\/{plan}\/subscribe` | GET, HEAD |
| `plans.update` | `/plans\/{plan}` | PUT, PATCH |
| `pos-orders.print` | `/pos\/orders\/{sale}\/print` | GET, HEAD |
| `pos.barcode` | `/pos\/barcode` | GET, HEAD |
| `pos.barcode.print` | `/pos\/barcode\/{sale}` | GET, HEAD |
| `pos.create` | `/pos\/create` | GET, HEAD |
| `pos.index` | `/dashboard\/pos` | GET, HEAD |
| `pos.orders` | `/pos\/orders` | GET, HEAD |
| `pos.pos-number` | `/pos\/pos-number` | GET, HEAD |
| `pos.products` | `/pos\/products` | GET, HEAD |
| `pos.reports.customers` | `/pos\/reports\/customers` | GET, HEAD |
| `pos.reports.products` | `/pos\/reports\/products` | GET, HEAD |
| `pos.reports.sales` | `/pos\/reports\/sales` | GET, HEAD |
| `pos.show` | `/pos\/orders\/{sale}` | GET, HEAD |
| `pos.store` | `/pos\/store` | POST |
| `pricing.page` | `/pricing` | GET, HEAD |
| `product-service.item-categories.destroy` | `/product-service\/item-categories\/{itemCategory}` | DELETE |
| `product-service.item-categories.index` | `/product-service\/item-categories` | GET, HEAD |
| `product-service.item-categories.store` | `/product-service\/item-categories` | POST |
| `product-service.item-categories.update` | `/product-service\/item-categories\/{itemCategory}` | PUT |
| `product-service.items.create` | `/product-service\/items\/create` | GET, HEAD |
| `product-service.items.destroy` | `/product-service\/items\/{item}` | DELETE |
| `product-service.items.edit` | `/product-service\/items\/{item}\/edit` | GET, HEAD |
| `product-service.items.index` | `/product-service\/items` | GET, HEAD |
| `product-service.items.show` | `/product-service\/items\/{item}` | GET, HEAD |
| `product-service.items.store` | `/product-service\/items` | POST |
| `product-service.items.update` | `/product-service\/items\/{item}` | PUT |
| `product-service.stock.index` | `/product-service\/stock` | GET, HEAD |
| `product-service.stock.store` | `/product-service\/stock` | POST |
| `product-service.taxes.destroy` | `/product-service\/taxes\/{tax}` | DELETE |
| `product-service.taxes.index` | `/product-service\/taxes` | GET, HEAD |
| `product-service.taxes.store` | `/product-service\/taxes` | POST |
| `product-service.taxes.update` | `/product-service\/taxes\/{tax}` | PUT |
| `product-service.units.destroy` | `/product-service\/units\/{unit}` | DELETE |
| `product-service.units.index` | `/product-service\/units` | GET, HEAD |
| `product-service.units.store` | `/product-service\/units` | POST |
| `product-service.units.update` | `/product-service\/units\/{unit}` | PUT |
| `profile.destroy` | `/profile` | DELETE |
| `profile.edit` | `/profile` | GET, HEAD |
| `profile.update` | `/profile` | PATCH |
| `project.bug-stages.destroy` | `/project-setup\/bug-stages\/{bugStage}` | DELETE |
| `project.bug-stages.index` | `/project-setup\/bug-stages` | GET, HEAD |
| `project.bug-stages.reorder` | `/project-setup\/bug-stages\/reorder` | PUT |
| `project.bug-stages.store` | `/project-setup\/bug-stages\/store` | POST |
| `project.bug-stages.update` | `/project-setup\/bug-stages\/{bugStage}` | PUT |
| `project.bugs.api` | `/project\/{project}\/bugs\/api` | GET, HEAD |
| `project.bugs.comments.destroy` | `/project\/bugs\/comments\/{comment}` | DELETE |
| `project.bugs.comments.index` | `/project\/bugs\/{bug}\/comments` | GET, HEAD |
| `project.bugs.comments.store` | `/project\/bugs\/{bug}\/comments` | POST |
| `project.bugs.destroy` | `/project\/bugs\/{bug}` | DELETE |
| `project.bugs.index` | `/project\/bugs` | GET, HEAD |
| `project.bugs.kanban` | `/project\/bugs\/kanban\/{project}` | GET, HEAD |
| `project.bugs.move` | `/project\/bugs\/{bug}\/move` | PATCH |
| `project.bugs.show` | `/project\/bugs\/{bug}` | GET, HEAD |
| `project.bugs.store` | `/project\/bugs` | POST |
| `project.bugs.update` | `/project\/bugs\/{bug}` | PUT |
| `project.dashboard.index` | `/dashboard\/project` | GET, HEAD |
| `project.delete-client` | `/project\/{project}\/delete-client` | DELETE |
| `project.delete-member` | `/project\/{project}\/delete-member` | DELETE |
| `project.destroy` | `/project\/{project}` | DELETE |
| `project.duplicate` | `/project\/{project}\/duplicate` | POST |
| `project.edit` | `/project\/{project}\/edit` | GET, HEAD |
| `project.files.delete` | `/project\/files\/{file}` | DELETE |
| `project.files.store` | `/project\/{project}\/files` | POST |
| `project.index` | `/project` | GET, HEAD |
| `project.invite` | `/project\/{project}\/invite` | POST |
| `project.invite-client` | `/project\/{project}\/invite-client` | POST |
| `project.milestones.delete` | `/project\/{project}\/milestones` | DELETE |
| `project.milestones.store` | `/project\/{project}\/milestones` | POST |
| `project.milestones.update` | `/project\/{project}\/milestones` | PUT |
| `project.report.index` | `/project-report` | GET, HEAD |
| `project.report.show` | `/project-report\/{id}` | GET, HEAD |
| `project.show` | `/project\/{project}` | GET, HEAD |
| `project.store` | `/project` | POST |
| `project.task-stages.destroy` | `/project-setup\/task-stages\/{taskStage}` | DELETE |
| `project.task-stages.index` | `/project-setup\/task-stages` | GET, HEAD |
| `project.task-stages.reorder` | `/project-setup\/task-stages\/reorder` | PUT |
| `project.task-stages.store` | `/project-setup\/task-stages\/store` | POST |
| `project.task-stages.update` | `/project-setup\/task-stages\/{taskStage}` | PUT |
| `project.tasks.api` | `/project\/{project}\/tasks\/api` | GET, HEAD |
| `project.tasks.calendar` | `/project\/tasks\/calendar\/{project}` | GET, HEAD |
| `project.tasks.comments.destroy` | `/project\/tasks\/comments\/{comment}` | DELETE |
| `project.tasks.comments.index` | `/project\/tasks\/{task}\/comments` | GET, HEAD |
| `project.tasks.comments.store` | `/project\/tasks\/{task}\/comments` | POST |
| `project.tasks.destroy` | `/project\/tasks\/{task}` | DELETE |
| `project.tasks.index` | `/project\/tasks` | GET, HEAD |
| `project.tasks.kanban` | `/project\/tasks\/kanban\/{project}` | GET, HEAD |
| `project.tasks.move` | `/project\/tasks\/{task}\/move` | PATCH |
| `project.tasks.show` | `/project\/tasks\/{task}` | GET, HEAD |
| `project.tasks.store` | `/project\/tasks\/store` | POST |
| `project.tasks.subtasks.index` | `/project\/tasks\/{task}\/subtasks` | GET, HEAD |
| `project.tasks.subtasks.store` | `/project\/tasks\/{task}\/subtasks` | POST |
| `project.tasks.subtasks.toggle` | `/project\/tasks\/subtasks\/{subtask}\/toggle` | PATCH |
| `project.tasks.update` | `/project\/tasks\/{task}` | PUT |
| `project.update` | `/project\/{project}` | PUT |
| `purchase-invoices.create` | `/purchase-invoices\/create` | GET, HEAD |
| `purchase-invoices.destroy` | `/purchase-invoices\/{purchase_invoice}` | DELETE |
| `purchase-invoices.edit` | `/purchase-invoices\/{purchase_invoice}\/edit` | GET, HEAD |
| `purchase-invoices.index` | `/purchase-invoices` | GET, HEAD |
| `purchase-invoices.post` | `/purchase-invoices\/{purchaseInvoice}\/post` | POST |
| `purchase-invoices.print` | `/purchase-invoices\/{purchaseInvoice}\/print` | GET, HEAD |
| `purchase-invoices.show` | `/purchase-invoices\/{purchase_invoice}` | GET, HEAD |
| `purchase-invoices.store` | `/purchase-invoices` | POST |
| `purchase-invoices.update` | `/purchase-invoices\/{purchase_invoice}` | PUT, PATCH |
| `purchase-returns.approve` | `/purchase-returns\/{return}\/approve` | POST |
| `purchase-returns.complete` | `/purchase-returns\/{return}\/complete` | POST |
| `purchase-returns.create` | `/purchase-returns\/create` | GET, HEAD |
| `purchase-returns.destroy` | `/purchase-returns\/{return}` | DELETE |
| `purchase-returns.index` | `/purchase-returns` | GET, HEAD |
| `purchase-returns.show` | `/purchase-returns\/{return}` | GET, HEAD |
| `purchase-returns.store` | `/purchase-returns` | POST |
| `quotations.approve` | `/quotations\/{quotation}\/approve` | POST |
| `quotations.convert-to-invoice` | `/quotations\/{quotation}\/convert-to-invoice` | POST |
| `quotations.create` | `/quotations\/create` | GET, HEAD |
| `quotations.create-revision` | `/quotations\/{quotation}\/create-revision` | POST |
| `quotations.destroy` | `/quotations\/{quotation}` | DELETE |
| `quotations.duplicate` | `/quotations\/{quotation}\/duplicate` | POST |
| `quotations.edit` | `/quotations\/{quotation}\/edit` | GET, HEAD |
| `quotations.index` | `/quotations` | GET, HEAD |
| `quotations.print` | `/quotations\/{quotation}\/print` | GET, HEAD |
| `quotations.reject` | `/quotations\/{quotation}\/reject` | POST |
| `quotations.sent` | `/quotations\/{quotation}\/sent` | POST |
| `quotations.show` | `/quotations\/{quotation}` | GET, HEAD |
| `quotations.store` | `/quotations` | POST |
| `quotations.update` | `/quotations\/{quotation}` | PUT, PATCH |
| `quotations.warehouse.products` | `/sales-quotations\/warehouse\/products` | GET, HEAD |
| `razorpay.settings.update` | `/razorpay\/settings` | POST |
| `recruitment.about-company.index` | `/recruitment\/about-company` | GET, HEAD |
| `recruitment.about-company.update` | `/recruitment\/about-company` | POST |
| `recruitment.application-tips.index` | `/recruitment\/application-tips` | GET, HEAD |
| `recruitment.application-tips.update` | `/recruitment\/application-tips` | POST |
| `recruitment.candidate-assessments.destroy` | `/recruitment\/candidate-assessments\/{candidateassessment}` | DELETE |
| `recruitment.candidate-assessments.index` | `/recruitment\/candidate-assessments` | GET, HEAD |
| `recruitment.candidate-assessments.store` | `/recruitment\/candidate-assessments` | POST |
| `recruitment.candidate-assessments.update` | `/recruitment\/candidate-assessments\/{candidateassessment}` | PUT |
| `recruitment.candidate-onboardings.destroy` | `/recruitment\/candidate-onboardings\/{candidateonboarding}` | DELETE |
| `recruitment.candidate-onboardings.edit` | `/recruitment\/candidate-onboardings\/{candidateonboarding}\/edit` | GET, HEAD |
| `recruitment.candidate-onboardings.index` | `/recruitment\/candidate-onboardings` | GET, HEAD |
| `recruitment.candidate-onboardings.store` | `/recruitment\/candidate-onboardings` | POST |
| `recruitment.candidate-onboardings.update` | `/recruitment\/candidate-onboardings\/{candidateonboarding}` | PUT |
| `recruitment.candidate-sources.destroy` | `/recruitment\/candidate-sources\/{candidatesources}` | DELETE |
| `recruitment.candidate-sources.index` | `/recruitment\/candidate-sources` | GET, HEAD |
| `recruitment.candidate-sources.store` | `/recruitment\/candidate-sources` | POST |
| `recruitment.candidate-sources.update` | `/recruitment\/candidate-sources\/{candidatesources}` | PUT |
| `recruitment.candidates.checklists` | `/recruitment\/candidates\/{candidate}\/checklists` | GET, HEAD |
| `recruitment.candidates.create` | `/recruitment\/candidates\/create` | GET, HEAD |
| `recruitment.candidates.destroy` | `/recruitment\/candidates\/{candidate}` | DELETE |
| `recruitment.candidates.edit` | `/recruitment\/candidates\/{candidate}\/edit` | GET, HEAD |
| `recruitment.candidates.index` | `/recruitment\/candidates` | GET, HEAD |
| `recruitment.candidates.interview-rounds` | `/recruitment\/candidates\/{candidate}\/interview-rounds` | GET, HEAD |
| `recruitment.candidates.job-location` | `/recruitment\/candidates\/{candidate}\/job-location` | GET, HEAD |
| `recruitment.candidates.jobs` | `/recruitment\/candidates\/{candidate}\/jobs` | GET, HEAD |
| `recruitment.candidates.kanban` | `/recruitment\/candidates\/kanban` | GET, HEAD |
| `recruitment.candidates.show` | `/recruitment\/candidates\/{candidate}` | GET, HEAD |
| `recruitment.candidates.store` | `/recruitment\/candidates` | POST |
| `recruitment.candidates.update` | `/recruitment\/candidates\/{candidate}` | PUT |
| `recruitment.candidates.update-status` | `/recruitment\/candidates\/{candidate}\/update-status` | PATCH |
| `recruitment.checklist-items.destroy` | `/recruitment\/checklist-items\/{checklistitem}` | DELETE |
| `recruitment.checklist-items.index` | `/recruitment\/checklist-items` | GET, HEAD |
| `recruitment.checklist-items.store` | `/recruitment\/checklist-items` | POST |
| `recruitment.checklist-items.update` | `/recruitment\/checklist-items\/{checklistitem}` | PUT |
| `recruitment.custom-domain.index` | `/recruitment\/custom-domain` | GET, HEAD |
| `recruitment.custom-domain.update` | `/recruitment\/custom-domain` | POST |
| `recruitment.custom-questions.destroy` | `/recruitment\/custom-questions\/{customquestion}` | DELETE |
| `recruitment.custom-questions.index` | `/recruitment\/custom-questions` | GET, HEAD |
| `recruitment.custom-questions.store` | `/recruitment\/custom-questions` | POST |
| `recruitment.custom-questions.update` | `/recruitment\/custom-questions\/{customquestion}` | PUT |
| `recruitment.dashboard-welcome-card.index` | `/recruitment\/dashboard-welcome-card` | GET, HEAD |
| `recruitment.dashboard-welcome-card.update` | `/recruitment\/dashboard-welcome-card` | POST |
| `recruitment.frontend.careers.application.success` | `/{userSlug}\/careers\/application-success\/{trackingId?}` | GET, HEAD |
| `recruitment.frontend.careers.jobs.apply` | `/{userSlug}\/careers\/job\/{id}\/apply` | GET, HEAD |
| `recruitment.frontend.careers.jobs.apply.submit` | `/{userSlug}\/careers\/job\/{id}\/apply` | POST |
| `recruitment.frontend.careers.jobs.index` | `/{userSlug}\/careers` | GET, HEAD |
| `recruitment.frontend.careers.jobs.show` | `/{userSlug}\/careers\/job\/{id}` | GET, HEAD |
| `recruitment.frontend.careers.jobs.terms` | `/{userSlug}\/careers\/job\/{id}\/terms` | GET, HEAD |
| `recruitment.frontend.careers.offer.respond` | `/{userSlug}\/careers\/offer\/{offerId}\/respond` | POST |
| `recruitment.frontend.careers.track.details` | `/{userSlug}\/careers\/track\/{trackingId}` | GET, HEAD |
| `recruitment.frontend.careers.track.form` | `/{userSlug}\/careers\/track` | GET, HEAD |
| `recruitment.frontend.careers.track.verify` | `/{userSlug}\/careers\/track\/verify` | POST |
| `recruitment.index` | `/dashboard\/recruitment` | GET, HEAD |
| `recruitment.interview-feedbacks.destroy` | `/recruitment\/interview-feedbacks\/{interviewfeedback}` | DELETE |
| `recruitment.interview-feedbacks.index` | `/recruitment\/interview-feedbacks` | GET, HEAD |
| `recruitment.interview-feedbacks.store` | `/recruitment\/interview-feedbacks` | POST |
| `recruitment.interview-feedbacks.update` | `/recruitment\/interview-feedbacks\/{interviewfeedback}` | PUT |
| `recruitment.interview-rounds.destroy` | `/recruitment\/interview-rounds\/{interviewround}` | DELETE |
| `recruitment.interview-rounds.index` | `/recruitment\/interview-rounds` | GET, HEAD |
| `recruitment.interview-rounds.store` | `/recruitment\/interview-rounds` | POST |
| `recruitment.interview-rounds.update` | `/recruitment\/interview-rounds\/{interviewround}` | PUT |
| `recruitment.interview-types.destroy` | `/recruitment\/interview-types\/{interviewtype}` | DELETE |
| `recruitment.interview-types.index` | `/recruitment\/interview-types` | GET, HEAD |
| `recruitment.interview-types.store` | `/recruitment\/interview-types` | POST |
| `recruitment.interview-types.update` | `/recruitment\/interview-types\/{interviewtype}` | PUT |
| `recruitment.interviews.create-interview-feedback` | `/recruitment\/interviews\/create-interview-feedback\/{interview_id}\/{interviewer_id}` | GET, HEAD |
| `recruitment.interviews.destroy` | `/recruitment\/interviews\/{interview}` | DELETE |
| `recruitment.interviews.edit-interview-feedback` | `/recruitment\/interviews\/{interviewfeedback}\/edit-interview-feedback` | GET, HEAD |
| `recruitment.interviews.index` | `/recruitment\/interviews` | GET, HEAD |
| `recruitment.interviews.kanban` | `/recruitment\/interviews\/kanban` | GET, HEAD |
| `recruitment.interviews.show` | `/recruitment\/interviews\/{interview}` | GET, HEAD |
| `recruitment.interviews.store` | `/recruitment\/interviews` | POST |
| `recruitment.interviews.update` | `/recruitment\/interviews\/{interview}` | PUT |
| `recruitment.interviews.update-status` | `/recruitment\/interviews\/{interview}\/update-status` | PATCH |
| `recruitment.job-locations.destroy` | `/recruitment\/job-locations\/{joblocation}` | DELETE |
| `recruitment.job-locations.index` | `/recruitment\/job-locations` | GET, HEAD |
| `recruitment.job-locations.store` | `/recruitment\/job-locations` | POST |
| `recruitment.job-locations.update` | `/recruitment\/job-locations\/{joblocation}` | PUT |
| `recruitment.job-postings.create` | `/recruitment\/job-postings\/create` | GET, HEAD |
| `recruitment.job-postings.custom-questions` | `/recruitment\/job-postings\/{jobPosting}\/custom-questions` | GET, HEAD |
| `recruitment.job-postings.destroy` | `/recruitment\/job-postings\/{jobposting}` | DELETE |
| `recruitment.job-postings.edit` | `/recruitment\/job-postings\/{jobposting}\/edit` | GET, HEAD |
| `recruitment.job-postings.index` | `/recruitment\/job-postings` | GET, HEAD |
| `recruitment.job-postings.settings` | `/recruitment\/job-postings\/{jobPosting}\/settings` | GET, HEAD |
| `recruitment.job-postings.show` | `/recruitment\/job-postings\/{jobposting}` | GET, HEAD |
| `recruitment.job-postings.store` | `/recruitment\/job-postings` | POST |
| `recruitment.job-postings.toggle-publish` | `/recruitment\/job-postings\/{jobposting}\/toggle-publish` | POST |
| `recruitment.job-postings.update` | `/recruitment\/job-postings\/{jobposting}` | PUT |
| `recruitment.job-postings.update-status` | `/recruitment\/job-postings\/{jobposting}\/update-status` | PATCH |
| `recruitment.job-types.destroy` | `/recruitment\/job-types\/{jobtype}` | DELETE |
| `recruitment.job-types.index` | `/recruitment\/job-types` | GET, HEAD |
| `recruitment.job-types.store` | `/recruitment\/job-types` | POST |
| `recruitment.job-types.update` | `/recruitment\/job-types\/{jobtype}` | PUT |
| `recruitment.need-help.index` | `/recruitment\/need-help` | GET, HEAD |
| `recruitment.need-help.update` | `/recruitment\/need-help` | POST |
| `recruitment.offer-letter-placeholders` | `/recruitment\/offer-letter-placeholders` | GET, HEAD |
| `recruitment.offer-letter-template.index` | `/recruitment\/offer-letter-template` | GET, HEAD |
| `recruitment.offer-letter-template.update` | `/recruitment\/offer-letter-template` | POST |
| `recruitment.offers.approval-status` | `/recruitment\/offers\/{offer}\/approval-status` | POST |
| `recruitment.offers.convert-to-employee` | `/recruitment\/offers\/{offer}\/convert-to-employee` | GET, HEAD |
| `recruitment.offers.convert-to-employee.store` | `/recruitment\/offers\/{offer}\/convert-to-employee` | POST |
| `recruitment.offers.create` | `/recruitment\/offers\/create` | GET, HEAD |
| `recruitment.offers.destroy` | `/recruitment\/offers\/{offer}` | DELETE |
| `recruitment.offers.download` | `/recruitment\/offers\/download\/{encryptedId}` | GET, HEAD |
| `recruitment.offers.edit` | `/recruitment\/offers\/{offer}\/edit` | GET, HEAD |
| `recruitment.offers.index` | `/recruitment\/offers` | GET, HEAD |
| `recruitment.offers.kanban` | `/recruitment\/offers\/kanban` | GET, HEAD |
| `recruitment.offers.public-download` | `/recruitment\/offer-letter\/download\/{encryptedId}` | GET, HEAD |
| `recruitment.offers.send-email` | `/recruitment\/offers\/{offer}\/send-email` | POST |
| `recruitment.offers.store` | `/recruitment\/offers` | POST |
| `recruitment.offers.update` | `/recruitment\/offers\/{offer}` | PUT |
| `recruitment.offers.update-status` | `/recruitment\/offers\/{offer}\/update-status` | PATCH |
| `recruitment.onboarding-checklists.destroy` | `/recruitment\/onboarding-checklists\/{onboardingchecklist}` | DELETE |
| `recruitment.onboarding-checklists.index` | `/recruitment\/onboarding-checklists` | GET, HEAD |
| `recruitment.onboarding-checklists.store` | `/recruitment\/onboarding-checklists` | POST |
| `recruitment.onboarding-checklists.update` | `/recruitment\/onboarding-checklists\/{onboardingchecklist}` | PUT |
| `recruitment.seo-settings.index` | `/recruitment\/seo-settings` | GET, HEAD |
| `recruitment.seo-settings.update` | `/recruitment\/seo-settings` | POST |
| `recruitment.settings.index` | `/recruitment\/settings` | GET, HEAD |
| `recruitment.settings.update` | `/recruitment\/settings` | POST |
| `recruitment.tracking-faq.index` | `/recruitment\/tracking-faq` | GET, HEAD |
| `recruitment.tracking-faq.update` | `/recruitment\/tracking-faq` | POST |
| `recruitment.what-happens-next.index` | `/recruitment\/what-happens-next` | GET, HEAD |
| `recruitment.what-happens-next.update` | `/recruitment\/what-happens-next` | POST |
| `register` | `/register` | GET, HEAD |
| `roles.create` | `/roles\/create` | GET, HEAD |
| `roles.destroy` | `/roles\/{role}` | DELETE |
| `roles.edit` | `/roles\/{role}\/edit` | GET, HEAD |
| `roles.index` | `/roles` | GET, HEAD |
| `roles.show` | `/roles\/{role}` | GET, HEAD |
| `roles.store` | `/roles` | POST |
| `roles.update` | `/roles\/{role}` | PUT, PATCH |
| `sales-invoices.create` | `/sales-invoices\/create` | GET, HEAD |
| `sales-invoices.destroy` | `/sales-invoices\/{sales_invoice}` | DELETE |
| `sales-invoices.edit` | `/sales-invoices\/{sales_invoice}\/edit` | GET, HEAD |
| `sales-invoices.index` | `/sales-invoices` | GET, HEAD |
| `sales-invoices.post` | `/sales-invoices\/{salesInvoice}\/post` | POST |
| `sales-invoices.print` | `/sales-invoices\/{salesInvoice}\/print` | GET, HEAD |
| `sales-invoices.services` | `/sales-invoices\/services\/list` | GET, HEAD |
| `sales-invoices.show` | `/sales-invoices\/{sales_invoice}` | GET, HEAD |
| `sales-invoices.store` | `/sales-invoices` | POST |
| `sales-invoices.update` | `/sales-invoices\/{sales_invoice}` | PUT, PATCH |
| `sales-invoices.warehouse.products` | `/sales-invoices\/warehouse\/products` | GET, HEAD |
| `sales-proposals.accept` | `/sales-proposals\/{salesProposal}\/accept` | POST |
| `sales-proposals.convert-to-invoice` | `/sales-proposals\/{salesProposal}\/convert-to-invoice` | POST |
| `sales-proposals.create` | `/sales-proposals\/create` | GET, HEAD |
| `sales-proposals.destroy` | `/sales-proposals\/{sales_proposal}` | DELETE |
| `sales-proposals.edit` | `/sales-proposals\/{sales_proposal}\/edit` | GET, HEAD |
| `sales-proposals.index` | `/sales-proposals` | GET, HEAD |
| `sales-proposals.print` | `/sales-proposals\/{salesProposal}\/print` | GET, HEAD |
| `sales-proposals.reject` | `/sales-proposals\/{salesProposal}\/reject` | POST |
| `sales-proposals.sent` | `/sales-proposals\/{salesProposal}\/sent` | POST |
| `sales-proposals.show` | `/sales-proposals\/{sales_proposal}` | GET, HEAD |
| `sales-proposals.store` | `/sales-proposals` | POST |
| `sales-proposals.update` | `/sales-proposals\/{sales_proposal}` | PUT, PATCH |
| `sales-proposals.warehouse.products` | `/sales-proposals\/warehouse\/products` | GET, HEAD |
| `sales-returns.approve` | `/sales-returns\/{salesReturn}\/approve` | POST |
| `sales-returns.complete` | `/sales-returns\/{salesReturn}\/complete` | POST |
| `sales-returns.create` | `/sales-returns\/create` | GET, HEAD |
| `sales-returns.destroy` | `/sales-returns\/{salesReturn}` | DELETE |
| `sales-returns.index` | `/sales-returns` | GET, HEAD |
| `sales-returns.show` | `/sales-returns\/{salesReturn}` | GET, HEAD |
| `sales-returns.store` | `/sales-returns` | POST |
| `sanctum.csrf-cookie` | `/sanctum\/csrf-cookie` | GET, HEAD |
| `settings.bank-transfer.update` | `/settings\/bank-transfer` | POST |
| `settings.brand.update` | `/settings\/brand` | POST |
| `settings.cache.clear` | `/settings\/cache\/clear` | POST |
| `settings.company.update` | `/settings\/company` | POST |
| `settings.cookie.download` | `/settings\/cookie\/download` | GET, HEAD |
| `settings.cookie.update` | `/settings\/cookie` | POST |
| `settings.currency.update` | `/settings\/currency` | POST |
| `settings.email.test` | `/settings\/email\/test` | POST |
| `settings.email.update` | `/settings\/email` | POST |
| `settings.index` | `/settings` | GET, HEAD |
| `settings.optimize` | `/settings\/optimize` | POST |
| `settings.pusher.update` | `/settings\/pusher` | POST |
| `settings.seo.update` | `/settings\/seo` | POST |
| `settings.storage.update` | `/settings\/storage` | POST |
| `settings.system.update` | `/settings\/system` | POST |
| `slack.settings.index` | `/slack\/settings` | GET, HEAD |
| `slack.settings.store` | `/slack\/settings\/store` | POST |
| `storage.local` | `/storage\/{path}` | GET, HEAD |
| `storage.local.upload` | `/storage\/{path}` | PUT |
| `stripe.settings.update` | `/stripe\/settings` | POST |
| `subscriptions.store` | `/subscriptions` | POST |
| `support-category.index` | `/support-ticket\/support-categories` | GET, HEAD |
| `support-ticket-contact.create` | `/support-ticket-contact\/create` | GET, HEAD |
| `support-ticket-contact.destroy` | `/support-ticket-contact\/{support_ticket_contact}` | DELETE |
| `support-ticket-contact.edit` | `/support-ticket-contact\/{support_ticket_contact}\/edit` | GET, HEAD |
| `support-ticket-contact.index` | `/support-ticket-contact` | GET, HEAD |
| `support-ticket-contact.show` | `/support-ticket-contact\/{contact}\/show` | GET, HEAD |
| `support-ticket-contact.store` | `/support-ticket-contact` | POST |
| `support-ticket-contact.update` | `/support-ticket-contact\/{support_ticket_contact}` | PUT, PATCH |
| `support-ticket-faq.create` | `/support-ticket-faq\/create` | GET, HEAD |
| `support-ticket-faq.destroy` | `/support-ticket-faq\/{support_ticket_faq}` | DELETE |
| `support-ticket-faq.edit` | `/support-ticket-faq\/{support_ticket_faq}\/edit` | GET, HEAD |
| `support-ticket-faq.index` | `/support-ticket-faq` | GET, HEAD |
| `support-ticket-faq.show` | `/support-ticket-faq\/{support_ticket_faq}` | GET, HEAD |
| `support-ticket-faq.store` | `/support-ticket-faq` | POST |
| `support-ticket-faq.update` | `/support-ticket-faq\/{support_ticket_faq}` | PUT, PATCH |
| `support-ticket-knowledge.create` | `/support-ticket-knowledge\/create` | GET, HEAD |
| `support-ticket-knowledge.destroy` | `/support-ticket-knowledge\/{support_ticket_knowledge}` | DELETE |
| `support-ticket-knowledge.edit` | `/support-ticket-knowledge\/{support_ticket_knowledge}\/edit` | GET, HEAD |
| `support-ticket-knowledge.index` | `/support-ticket-knowledge` | GET, HEAD |
| `support-ticket-knowledge.show` | `/support-ticket-knowledge\/{support_ticket_knowledge}` | GET, HEAD |
| `support-ticket-knowledge.store` | `/support-ticket-knowledge` | POST |
| `support-ticket-knowledge.update` | `/support-ticket-knowledge\/{support_ticket_knowledge}` | PUT, PATCH |
| `support-ticket.admin-send-conversion.store` | `/support-ticket\/{ticketId}\/send-conversion` | POST |
| `support-ticket.attachment.download` | `/support-ticket\/download-attachment` | POST |
| `support-ticket.contact` | `/{slug}\/public-support\/contact` | GET, HEAD |
| `support-ticket.contact-information.index` | `/support-ticket\/contact-information` | GET, HEAD |
| `support-ticket.contact-information.store` | `/support-ticket\/contact-information` | POST |
| `support-ticket.contact.store` | `/{slug}\/public-support\/contact` | POST |
| `support-ticket.create` | `/{slug}\/public-support\/create` | GET, HEAD |
| `support-ticket.create.store` | `/{slug}\/public-support\/store` | POST |
| `support-ticket.cta-sections.index` | `/support-ticket\/cta-sections` | GET, HEAD |
| `support-ticket.cta-sections.store` | `/support-ticket\/cta-sections` | POST |
| `support-ticket.custom-page` | `/{slug}\/public-support\/page\/{pageslug}` | GET, HEAD |
| `support-ticket.custom-pages.destroy` | `/support-ticket\/custom-pages\/{id}` | DELETE |
| `support-ticket.custom-pages.index` | `/support-ticket\/custom-pages` | GET, HEAD |
| `support-ticket.custom-pages.store` | `/support-ticket\/custom-pages` | POST |
| `support-ticket.custom-pages.update` | `/support-ticket\/custom-pages\/{id}` | PUT |
| `support-ticket.faq` | `/{slug}\/public-support\/faq` | GET, HEAD |
| `support-ticket.fields.get` | `/support-ticket\/fields\/get` | GET, HEAD |
| `support-ticket.index` | `/{slug}\/public-support` | GET, HEAD |
| `support-ticket.knowledge` | `/{slug}\/public-support\/knowledge` | GET, HEAD |
| `support-ticket.knowledge.article` | `/{slug}\/public-support\/knowledge\/{id}` | GET, HEAD |
| `support-ticket.note.store` | `/support-ticket\/{id}\/note` | POST |
| `support-ticket.privacy-policy` | `/{slug}\/public-support\/privacy-policy` | GET, HEAD |
| `support-ticket.quick-links.destroy` | `/support-ticket\/quick-links\/{id}` | DELETE |
| `support-ticket.quick-links.index` | `/support-ticket\/quick-links` | GET, HEAD |
| `support-ticket.quick-links.store` | `/support-ticket\/quick-links` | POST |
| `support-ticket.quick-links.update` | `/support-ticket\/quick-links\/{id}` | PUT |
| `support-ticket.reply` | `/{slug}\/public-support\/ticket\/{id}\/reply` | POST |
| `support-ticket.reply-email` | `/{slug}\/public-support\/{ticketId}\/reply-email` | POST |
| `support-ticket.reply.delete` | `/support-ticket\/{ticketId}\/reply\/{conversionId}` | DELETE |
| `support-ticket.reply.edit` | `/support-ticket\/{ticketId}\/reply\/{conversionId}\/edit` | GET, HEAD |
| `support-ticket.reply.update` | `/support-ticket\/{ticketId}\/reply\/{conversionId}` | PUT |
| `support-ticket.search` | `/{slug}\/public-support\/search` | GET, HEAD |
| `support-ticket.search.post` | `/{slug}\/public-support\/search` | POST |
| `support-ticket.send-conversion.store` | `/{slug}\/public-support\/{ticketId}\/send-conversion` | POST |
| `support-ticket.send-email` | `/{slug}\/public-support\/{ticketId}\/send-email` | POST |
| `support-ticket.setting.store` | `/support-ticket\/setting\/store` | POST |
| `support-ticket.settings.brand` | `/support-ticket\/settings\/brand` | GET, HEAD |
| `support-ticket.settings.brand.update` | `/support-ticket\/settings\/brand` | POST |
| `support-ticket.settings.update` | `/support-ticket\/settings\/update` | POST |
| `support-ticket.show` | `/{slug}\/public-support\/show-ticket\/{id}` | GET, HEAD |
| `support-ticket.show.ticket` | `/{slug}\/public-support\/show\/{ticket_id}` | GET, HEAD |
| `support-ticket.store` | `/custom-fields` | POST |
| `support-ticket.support-information.index` | `/support-ticket\/support-information` | GET, HEAD |
| `support-ticket.support-information.store` | `/support-ticket\/support-information` | POST |
| `support-ticket.terms-conditions` | `/{slug}\/public-support\/terms-conditions` | GET, HEAD |
| `support-ticket.title-sections.index` | `/support-ticket\/title-sections` | GET, HEAD |
| `support-ticket.title-sections.store` | `/support-ticket\/title-sections` | POST |
| `support-tickets.attachment.destroy` | `/support-tickets-attachment\/{tid}\/destroy\/{id}` | DELETE |
| `support-tickets.create` | `/support-tickets\/create` | GET, HEAD |
| `support-tickets.destroy` | `/support-tickets\/{support_ticket}` | DELETE |
| `support-tickets.edit` | `/support-tickets\/{support_ticket}\/edit` | GET, HEAD |
| `support-tickets.getuser` | `/support-ticket\/getUser` | POST |
| `support-tickets.grid` | `/support-ticket\/grid\/{status?}` | GET, HEAD |
| `support-tickets.index` | `/support-tickets` | GET, HEAD |
| `support-tickets.search` | `/support-tickets\/list\/search\/{status?}` | GET, HEAD |
| `support-tickets.store` | `/support-tickets` | POST |
| `support-tickets.update` | `/support-tickets\/{support_ticket}` | PUT, PATCH |
| `tap.settings.update` | `/tap\/settings` | POST |
| `telegram.settings.index` | `/telegram\/settings` | GET, HEAD |
| `telegram.settings.store` | `/telegram\/settings\/store` | POST |
| `ticket-category.destroy` | `/support-ticket\/ticket-categories\/{category}` | DELETE |
| `ticket-category.index` | `/support-ticket\/ticket-categories` | GET, HEAD |
| `ticket-category.store` | `/support-ticket\/ticket-categories` | POST |
| `ticket-category.update` | `/support-ticket\/ticket-categories\/{category}` | PUT |
| `timesheet.attendance-hours` | `/timesheet\/attendance-hours` | GET, HEAD |
| `timesheet.destroy` | `/timesheet\/{timesheet}` | DELETE |
| `timesheet.index` | `/timesheet` | GET, HEAD |
| `timesheet.store` | `/timesheet` | POST |
| `timesheet.update` | `/timesheet\/{timesheet}` | PUT |
| `toyyibpay.settings.update` | `/toyyibpay\/settings` | POST |
| `training.tasks.destroy` | `/training\/tasks\/{task}` | DELETE |
| `training.tasks.feedbacks.create` | `/training\/tasks\/{task}\/feedbacks\/create` | GET, HEAD |
| `training.tasks.feedbacks.destroy` | `/training\/tasks\/{task}\/feedbacks\/{feedback}` | DELETE |
| `training.tasks.feedbacks.edit` | `/training\/tasks\/{task}\/feedbacks\/{feedback}\/edit` | GET, HEAD |
| `training.tasks.feedbacks.index` | `/training\/tasks\/{task}\/feedbacks` | GET, HEAD |
| `training.tasks.feedbacks.show` | `/training\/tasks\/{task}\/feedbacks\/{feedback}` | GET, HEAD |
| `training.tasks.feedbacks.store` | `/training\/tasks\/{task}\/feedbacks` | POST |
| `training.tasks.feedbacks.update` | `/training\/tasks\/{task}\/feedbacks\/{feedback}` | PUT, PATCH |
| `training.trainers.create` | `/training\/trainers\/create` | GET, HEAD |
| `training.trainers.destroy` | `/training\/trainers\/{trainer}` | DELETE |
| `training.trainers.edit` | `/training\/trainers\/{trainer}\/edit` | GET, HEAD |
| `training.trainers.index` | `/training\/trainers` | GET, HEAD |
| `training.trainers.show` | `/training\/trainers\/{trainer}` | GET, HEAD |
| `training.trainers.store` | `/training\/trainers` | POST |
| `training.trainers.update` | `/training\/trainers\/{trainer}` | PUT, PATCH |
| `training.training-types.create` | `/training\/training-types\/create` | GET, HEAD |
| `training.training-types.destroy` | `/training\/training-types\/{training_type}` | DELETE |
| `training.training-types.edit` | `/training\/training-types\/{training_type}\/edit` | GET, HEAD |
| `training.training-types.index` | `/training\/training-types` | GET, HEAD |
| `training.training-types.show` | `/training\/training-types\/{training_type}` | GET, HEAD |
| `training.training-types.store` | `/training\/training-types` | POST |
| `training.training-types.update` | `/training\/training-types\/{training_type}` | PUT, PATCH |
| `training.trainings.create` | `/training\/trainings\/create` | GET, HEAD |
| `training.trainings.destroy` | `/training\/trainings\/{training}` | DELETE |
| `training.trainings.edit` | `/training\/trainings\/{training}\/edit` | GET, HEAD |
| `training.trainings.index` | `/training\/trainings` | GET, HEAD |
| `training.trainings.show` | `/training\/trainings\/{training}` | GET, HEAD |
| `training.trainings.store` | `/training\/trainings` | POST |
| `training.trainings.tasks.complete` | `/training\/trainings\/{training}\/tasks\/{task}\/complete` | PATCH |
| `training.trainings.tasks.create` | `/training\/trainings\/{training}\/tasks\/create` | GET, HEAD |
| `training.trainings.tasks.edit` | `/training\/trainings\/{training}\/tasks\/{task}\/edit` | GET, HEAD |
| `training.trainings.tasks.index` | `/training\/trainings\/{training}\/tasks` | GET, HEAD |
| `training.trainings.tasks.show` | `/training\/trainings\/{training}\/tasks\/{task}` | GET, HEAD |
| `training.trainings.tasks.store` | `/training\/trainings\/{training}\/tasks` | POST |
| `training.trainings.tasks.update` | `/training\/trainings\/{training}\/tasks\/{task}` | PUT, PATCH |
| `training.trainings.update` | `/training\/trainings\/{training}` | PUT, PATCH |
| `transfers.create` | `/transfers\/create` | GET, HEAD |
| `transfers.destroy` | `/transfers\/{transfer}` | DELETE |
| `transfers.index` | `/transfers` | GET, HEAD |
| `transfers.show` | `/transfers\/{transfer}` | GET, HEAD |
| `transfers.store` | `/transfers` | POST |
| `twilio.settings.index` | `/twilio\/settings` | GET, HEAD |
| `twilio.settings.store` | `/twilio\/settings\/store` | POST |
| `updater.index` | `/updater` | GET, HEAD |
| `updater.update` | `/updater\/update` | POST |
| `user.active-modules` | `/user\/active-modules` | GET, HEAD |
| `user.active-modules.remove` | `/user\/active-modules\/{moduleId}` | DELETE |
| `users.change-password` | `/users\/{user}\/change-password` | PATCH |
| `users.create` | `/users\/create` | GET, HEAD |
| `users.destroy` | `/users\/{user}` | DELETE |
| `users.edit` | `/users\/{user}\/edit` | GET, HEAD |
| `users.impersonate` | `/users\/{user}\/impersonate` | POST |
| `users.index` | `/users` | GET, HEAD |
| `users.leave-impersonation` | `/users\/leave-impersonation` | POST |
| `users.login-history` | `/users\/login\/history` | GET, HEAD |
| `users.show` | `/users\/{user}` | GET, HEAD |
| `users.store` | `/users` | POST |
| `users.update` | `/users\/{user}` | PUT, PATCH |
| `verification.notice` | `/verify-email` | GET, HEAD |
| `verification.send` | `/email\/verification-notification` | POST |
| `verification.verify` | `/verify-email\/{id}\/{hash}` | GET, HEAD |
| `veyra.voice.api.health` | `/api\/voice\/health` | GET, HEAD |
| `veyra.voice.api.stt` | `/api\/voice\/stt` | POST |
| `veyra.voice.api.tts` | `/api\/voice\/tts` | POST |
| `veyra.voice.inbound` | `/api\/webhooks\/veyra\/voice\/{provider}\/inbound` | POST |
| `veyra.voice.status` | `/api\/webhooks\/veyra\/voice\/{provider}\/status` | POST |
| `warehouses.create` | `/warehouses\/create` | GET, HEAD |
| `warehouses.destroy` | `/warehouses\/{warehouse}` | DELETE |
| `warehouses.edit` | `/warehouses\/{warehouse}\/edit` | GET, HEAD |
| `warehouses.index` | `/warehouses` | GET, HEAD |
| `warehouses.show` | `/warehouses\/{warehouse}` | GET, HEAD |
| `warehouses.store` | `/warehouses` | POST |
| `warehouses.update` | `/warehouses\/{warehouse}` | PUT, PATCH |
| `webhook.settings.destroy` | `/webhook\/settings\/destroy\/{webhook}` | DELETE |
| `webhook.settings.index` | `/webhook\/settings` | GET, HEAD |
| `webhook.settings.store` | `/webhook\/settings\/store` | POST |
| `webhook.settings.toggle` | `/webhook\/settings\/toggle\/{webhook}` | PUT |
| `webhook.settings.update` | `/webhook\/settings\/update\/{webhook}` | PUT |
| `xendit.settings.update` | `/xendit\/settings` | POST |
| `yookassa.settings.update` | `/yookassa\/settings` | POST |
| `zoom-meeting.settings.update` | `/zoom-meeting\/settings` | POST |
| `zoommeeting.zoom-meetings.destroy` | `/zoom-meetings\/{zoommeeting}` | DELETE |
| `zoommeeting.zoom-meetings.index` | `/zoom-meetings` | GET, HEAD |
| `zoommeeting.zoom-meetings.store` | `/zoom-meetings` | POST |
| `zoommeeting.zoom-meetings.update` | `/zoom-meetings\/{zoommeeting}` | PUT |
| `zoommeeting.zoom-meetings.update-status` | `/zoom-meetings\/{zoommeeting}\/status` | PATCH |
