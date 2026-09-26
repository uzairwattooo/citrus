-- Run once against the PostgreSQL / Supabase database used by DATABASE_URL.
-- Public orders and private inquiry details are deliberately separate tables.

CREATE TABLE IF NOT EXISTS citrus_orders (
  id uuid PRIMARY KEY,
  public_code text NOT NULL UNIQUE,
  public_title text NOT NULL,
  category text NOT NULL,
  source text NOT NULL CHECK (source IN ('history', 'project', 'inquiry')),
  received_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  manual_progress smallint NOT NULL DEFAULT 0 CHECK (manual_progress IN (0, 100)),
  estimated_start boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS citrus_order_inquiries (
  order_id uuid PRIMARY KEY REFERENCES citrus_orders(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL DEFAULT '',
  project_type text NOT NULL DEFAULT '',
  budget text NOT NULL DEFAULT '',
  description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Supabase may expose public-schema tables through its API. With no policies,
-- RLS blocks direct anonymous access to the private details (and writes to
-- public orders). The server's trusted DATABASE_URL must use the table owner
-- or another role that can access the tables from the Next.js server only.
ALTER TABLE citrus_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE citrus_order_inquiries ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS citrus_orders_public_idx
  ON citrus_orders (published, manual_progress, started_at DESC);
CREATE INDEX IF NOT EXISTS citrus_inquiries_email_created_idx
  ON citrus_order_inquiries (lower(email), created_at DESC);

-- Four generic pharmacy, two installment, and two restaurant records follow
-- the reported categories. The remaining 30 are anonymous. These are lower
-- bounds and do not imply exact category totals or completion dates.
INSERT INTO citrus_orders (
  id, public_code, public_title, category, source,
  started_at, completed_at, manual_progress, published
)
SELECT
  ('10000000-0000-4000-8000-' || lpad(i::text, 12, '0'))::uuid,
  'H-' || lpad(i::text, 3, '0'),
  CASE WHEN i <= 4 THEN 'Local pharmacy project ' || lpad(i::text, 2, '0')
       WHEN i <= 6 THEN 'Installment systems project ' || lpad((i - 4)::text, 2, '0')
       WHEN i <= 8 THEN 'Restaurant project ' || lpad((i - 6)::text, 2, '0')
       ELSE 'Completed order ' || lpad(i::text, 2, '0') END,
  CASE WHEN i <= 4 THEN 'Pharmacy'
       WHEN i <= 6 THEN 'Installments'
       WHEN i <= 8 THEN 'Restaurants'
       ELSE 'Details pending' END,
  'history', NULL, NULL, 100, true
FROM generate_series(1, 38) AS i
ON CONFLICT (public_code) DO NOTHING;

-- The four dates below are estimates from the 15–20 day range given on
-- September 24, 2026. Correct started_at once the real dates are known.
INSERT INTO citrus_orders (
  id, public_code, public_title, category, source,
  started_at, manual_progress, estimated_start, published
)
VALUES
  ('20000000-0000-4000-8000-000000000001', 'P-UNIVERSITY-LAB',
   'University lab project', 'Project Delivery', 'project',
   '2026-09-04T12:00:00Z', 0, true, true),
  ('20000000-0000-4000-8000-000000000002', 'P-COMPUTER-LAB',
   'Computer lab project', 'Project Delivery', 'project',
   '2026-09-06T12:00:00Z', 0, true, true),
  ('20000000-0000-4000-8000-000000000003', 'P-INSTALLMENTS',
   'Installment management system', 'Business Systems', 'project',
   '2026-09-09T12:00:00Z', 0, true, true),
  ('20000000-0000-4000-8000-000000000004', 'P-ELECTRONICS-STOCK',
   'Electronics stock management system', 'Business Systems', 'project',
   '2026-09-07T12:00:00Z', 0, true, true)
ON CONFLICT (public_code) DO NOTHING;
