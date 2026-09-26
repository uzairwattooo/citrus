# CITRUS Orders update

This is an **update to the existing CITRUS project**. Copy the files from `citrus-orders-update.zip` into the root of your existing `citrus-portfolio` folder, preserving the paths. The ZIP contains only new or changed files. Then run:

```bash
npm install
npm run dev
```

Open `/orders`. The light/dark button is in the existing navbar. It preserves the original orange, typography, spacing, and components, and remembers the visitor's choice. The system preference is used until someone selects a mode.

## What is shown before database setup

The page renders a clearly labeled local preview:

- **38 completed** anonymous records at 100%, based on the agency total provided by the owner.
- **Four local pharmacy** entries, based on the confirmed lower bound of “four or five,” plus two generic entries each for reported restaurant and installment work. These are representative minimum entries, not claims of exact category totals.
- The other **30 historical records** use neutral IDs because their names, exact categories, and completion dates have not been supplied. No client names or order dates have been invented.
- Four current projects: university lab, computer lab, installment management system, and electronics shop stock management system. Their start dates are **estimates** derived from the owner's approximately 15–20 day range on September 24, 2026. Correct them after checking actual dates.

These records are not automatically sent to a database when the page is opened.

## Activate the live orders and contact flow

1. Create or use a PostgreSQL/Supabase database.
2. Run `db/001_orders.sql` once in its SQL editor. It creates the public order table, private inquiry table, indexes, and the idempotent 38 + 4 seed records.
3. Copy `.env.example` to `.env.local`. Add `DATABASE_URL` with a **server-side**, trusted Postgres connection string whose database role owns/can access these tables. Row level security blocks anonymous Supabase API access. Never use a browser-exposed `NEXT_PUBLIC_` database secret.
4. Optionally set `CONTACT_WEBHOOK_URL` to a protected HTTPS webhook to notify the agency when a new inquiry is saved.
5. Restart `npm run dev`.

The contact form now writes two records in one PostgreSQL statement. `/orders` reads **only** the public order table. A form submission appears as an anonymous `Web Development inquiry`, `AI Agent inquiry`, etc.; no name, email, company, budget, or description appears on the public page. Those details stay in `citrus_order_inquiries`. With no database connection, the form truthfully reports that it was not saved or sent and offers the copy-brief action.

## Automatic progress

Progress is calculated from `started_at` whenever the page is visited. No cron job or management dashboard is needed.

| Elapsed time             | Public stage | Progress             |
| ------------------------ | ------------ | -------------------- |
| First 24 hours           | Pending      | 0%                   |
| At 24 hours              | Processing   | 1%                   |
| Every following full day | Processing   | Increases toward 95% |
| Day 30 and later         | Processing   | Stops at 95%         |
| After database approval  | Completed    | 100%                 |

This percentage represents an **estimated timeline**, not measured development milestones. A project that takes longer stays at 95% until approval.

## Approve an order manually in the database

Run this SQL in your database editor, replacing the public code:

```sql
UPDATE citrus_orders
SET manual_progress = 100,
    completed_at = now()
WHERE public_code = 'CX-EXAMPLE';
```

Even if only `manual_progress = 100` is set, the UI changes to Completed; setting `completed_at` also makes the exact date visible. To fix an estimated start date:

```sql
UPDATE citrus_orders
SET started_at = '2026-09-10T12:00:00Z',
    estimated_start = false
WHERE public_code = 'P-UNIVERSITY-LAB';
```

To publish a real historical title and completion date after confirming them:

```sql
UPDATE citrus_orders
SET public_title = 'Approved public project title',
    category = 'Restaurant',
    completed_at = '2025-04-15T12:00:00Z'
WHERE public_code = 'H-005';
```

Use only confirmed details. `published = false` hides a row from the public page. The private inquiry details are never joined into the public query. The history seed can be run repeatedly without making duplicate rows.
