# Live database schema inventory

Database: `veyra_erp_dev` on the current server (MariaDB 10.11). Reading is non-destructive.

Tables: **244**

## AI / comms (14)

```
ai_conversations
ai_messages
ai_phone_calls
ai_prompts
ch_favorites
ch_messages
ch_pinned
email_templates
email_template_langs
notifications
notification_template_langs
webhooks
webhook_modules
zoom_meetings
```

## Accounting / finance (47)

```
account_categories
account_types
balance_sheets
balance_sheet_items
balance_sheet_notes
bank_accounts
bank_transactions
bank_transfers
bank_transfer_payments
budgets
budget_allocations
budget_monitorings
budget_periods
chart_of_accounts
comparative_balance_sheets
credit_notes
credit_note_applications
credit_note_items
credit_note_item_taxes
customer_payments
customer_payment_allocations
debit_notes
debit_note_applications
debit_note_items
debit_note_item_taxes
expenses
expense_categories
journal_entries
journal_entry_items
pos_payments
product_service_taxes
purchase_invoices
purchase_invoice_items
purchase_invoice_item_taxes
purchase_return_item_taxes
revenues
revenue_categories
sales_invoices
sales_invoice_items
sales_invoice_item_taxes
sales_invoice_returns
sales_invoice_return_items
sales_invoice_return_item_taxes
sales_proposal_item_taxes
sales_quotation_item_taxes
vendor_payments
vendor_payment_allocations
```

## CRM / sales (28)

```
bug_stages
client_deals
customers
deals
deal_activity_logs
deal_calls
deal_discussions
deal_emails
deal_files
deal_stages
deal_tasks
leads
lead_activity_logs
lead_calls
lead_discussions
lead_emails
lead_files
lead_stages
lead_tasks
pipelines
project_clients
sales_proposals
sales_proposal_items
sales_quotations
sales_quotation_items
task_stages
user_deals
user_leads
```

## HRM (43)

```
allowances
allowance_types
announcements
announcement_categories
announcement_departments
attendances
awards
award_types
candidates
candidate_assessments
candidate_onboardings
candidate_sources
deductions
deduction_types
departments
designations
employees
employee_documents
employee_document_types
employee_transfers
event_departments
failed_jobs
jobs
job_batches
job_locations
job_postings
job_types
leave_applications
leave_types
payrolls
payroll_entries
performance_employee_goals
performance_employee_reviews
performance_goal_types
performance_indicators
performance_indicator_categories
performance_review_cycles
recruitment_settings
timesheets
trainings
training_feedback
training_tasks
training_types
```

## Other (53)

```
acknowledgments
branches
coupons
custom_pages
custom_questions
document_categories
events
event_types
forms
form_conversions
form_fields
form_responses
goals
goal_categories
goal_contributions
goal_milestones
goal_tracking
helpdesk_categories
helpdesk_replies
holidays
holiday_types
hrm_documents
interviews
interview_feedbacks
interview_rounds
interview_types
ip_restricts
knowledge_base_categories
labels
loans
loan_types
login_histories
media
media_directories
newsletter_subscribers
offers
offer_letters
opening_balances
overtimes
plans
promotions
purchase_returns
purchase_return_items
resignations
shifts
sources
terminations
termination_types
trainers
transfers
vendors
warnings
warning_types
```

## Platform (18)

```
add_ons
cache
cache_locks
landing_page_settings
marketplace_settings
migrations
model_has_permissions
model_has_roles
password_reset_tokens
permissions
personal_access_tokens
roles
role_has_permissions
sessions
settings
users
user_active_modules
user_coupons
```

## Product / inventory / POS (8)

```
orders
pos
pos_items
product_service_categories
product_service_items
product_service_units
warehouses
warehouse_stocks
```

## Support / project (33)

```
bug_comments
checklist_items
complaints
complaint_types
contracts
contract_attachments
contract_comments
contract_notes
contract_renewals
contract_signatures
contract_types
helpdesk_tickets
onboarding_checklists
projects
project_activity_logs
project_bugs
project_files
project_milestones
project_tasks
project_users
support_contacts
support_ticket_conversions
support_ticket_custom_pages
support_ticket_faqs
support_ticket_knowledge_bases
support_ticket_quick_links
support_ticket_settings
task_comments
task_subtasks
tickets
ticket_categories
ticket_fields
ticket_field_values
```
