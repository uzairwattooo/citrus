# CITRUS portfolio

A complete multi-page portfolio for a software development and AI automation company. Built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and Motion for React.

## 1. Requirements

- Node.js 20.9 or newer (Node.js 22 or 24 recommended)
- npm

## 2. Installation

Extract the ZIP, open the `citrus-portfolio` folder in VS Code, and run:

```bash
npm install
```

The project includes `package-lock.json` for reproducible installs. `npm ci` is also supported.

## 3. Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 4. Build

```bash
npm run build
npm start
```

Optional code checks:

```bash
npm run typecheck
npm run lint
```

## 5. Project structure

```text
public/
  brand/                 Custom SVG favicon
  images/projects/       Illustrated concept-study thumbnails
src/
  app/                   App Router pages, SEO endpoints, contact API
    services/            Web development, AI automation, UI/UX
    work/[slug]/         Reusable concept case-study template
    orders/              Public orders and daily progress
    about/               Engineering approach
    contact/             Project inquiry form
  components/
    animation/           Cursor, reveals, progress, magnetic CTA
    contact/             Validated inquiry form
    orders/              Order filters and progress cards
    home/                Architecture, workflow and interface visuals
    layout/              Header, footer, logo, page intro, CTA
    ui/                  Shared layout and interface pieces
    work/                Project cards and filters
  lib/data/              Navigation, FAQs, process, technologies, projects
  lib/orders/            Public records, database access, progress calculation
  types/                 Shared TypeScript types
db/                     PostgreSQL tables and seed data
```

## 6. Editing company content

- Site copy and sections: `src/app/page.tsx`, individual route files, and `src/lib/data/content.ts`
- Project concepts and case studies: `src/lib/data/projects.ts`
- Brand wordmark: `src/components/layout/logo.tsx`
- Colors, spacing, and interface styles: `src/app/globals.css`
- Orders page and dark appearance: `src/app/theme-orders.css`
- Confirmed completed-order count and current project estimates: `src/lib/orders/preview-data.ts` and `db/001_orders.sql`
- Metadata and default SEO copy: `src/app/layout.tsx` and each page's `metadata`

The four supplied portfolio items are **illustrative concepts**, not claims of delivered client projects. Replace their content and labels only when approved real work is available. No client names, metrics, or testimonials are fabricated.

## 7. Replacing project images

Replace the four SVG files in `public/images/projects/` with your own approved assets. Then update each `image` value in `src/lib/data/projects.ts` if filenames change. Project cards and case-study pages use `next/image` with responsive sizes. The custom favicon is in `public/brand/favicon.svg`.

## 8. Environment variables and inquiry delivery

Copy `.env.example` to `.env.local` and configure:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
DATABASE_URL=postgresql://user:password@host:5432/database
CONTACT_WEBHOOK_URL=https://your-secure-webhook.example/your-endpoint
```

- `NEXT_PUBLIC_SITE_URL` is used for absolute sitemap URLs and metadata. Without it, local development defaults to `http://localhost:3000`.
- `DATABASE_URL` is required for live orders. Run `db/001_orders.sql` on PostgreSQL or Supabase before accepting contact inquiries. Without it, the Orders page shows a clearly marked local preview and the form provides a copy-brief fallback.
- `CONTACT_WEBHOOK_URL` is an optional **server-only** HTTPS endpoint for notification after the order and private inquiry have been saved. A failed notification does not discard the saved order. Protect the webhook on your own infrastructure. Do not put either secret in a `NEXT_PUBLIC_` variable.
- Change the example budget ranges in `src/components/contact/contact-form.tsx` and the matching allowlist in `src/app/api/contact/route.ts` to suit your market.

The Orders page uses PostgreSQL through Postgres.js. Other integrations can be added when needed. The contact form creates a public anonymous status record; personal inquiry data stays in a separate private table.

See `ORDERS_SETUP.md` for the daily progress rule, manual approval SQL, and how to replace anonymous historical records with confirmed details.

## 9. Deployment

Deploy to a Next.js-capable Node hosting platform (for example Vercel) or run `npm run build` and `npm start` on a server. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. For the live Orders and Contact flow, set `DATABASE_URL`, run the SQL setup, and optionally configure `CONTACT_WEBHOOK_URL`. Rebuild after public environment variables change. Other portfolio pages can run without a database.

## Accessibility and motion

The site includes keyboard navigation, a skip link, semantic headings, visible focus states, accessible filters and form errors, and a reduced-motion mode. The custom cursor runs only on fine-pointer desktop devices without reduced-motion preference. Core content and navigation work without motion.
