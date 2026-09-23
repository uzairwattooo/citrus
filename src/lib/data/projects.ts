import type { Project } from "@/types";

// Illustrative concepts. Replace these records and images with approved client work.
export const projects: Project[] = [
  {
    slug: "operations-console",
    title: "Operations Console",
    category: "Business Systems",
    summary:
      "One clear workspace for contracts, payments, and daily operations.",
    challenge:
      "Operational data spread across disconnected sheets makes follow-up and reporting difficult.",
    approach:
      "Model a single source of truth, role-aware views, payment status, and an auditable event trail.",
    outcome:
      "Concept direction: faster access to the right record and a clearer view of work awaiting action.",
    features: [
      "Contract timeline",
      "Payment tracking",
      "Role-aware dashboard",
      "Search and export",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    image: "/images/projects/operations.svg",
    number: "01",
  },
  {
    slug: "signal-finder",
    title: "Signal Finder",
    category: "AI Agents",
    summary: "A research pipeline that turns discovery into reviewable leads.",
    challenge:
      "Finding relevant businesses is only useful when the evidence can be checked before outreach.",
    approach:
      "Connect discovery, verification, scoring, and a human approval step in a traceable pipeline.",
    outcome:
      "Concept direction: structured lead research with the final decision still in human hands.",
    features: [
      "Source intake",
      "Website verification",
      "Evidence-based scoring",
      "Approval queue",
    ],
    stack: ["Next.js", "OpenAI API", "Supabase", "n8n"],
    image: "/images/projects/signal.svg",
    number: "02",
  },
  {
    slug: "site-observer",
    title: "Site Observer",
    category: "Web Apps",
    summary:
      "A readable website audit experience built around actionable findings.",
    challenge:
      "Technical audits often leave teams with dense reports and no clear order of work.",
    approach:
      "Combine page checks, performance data, and concise findings in a product-like report flow.",
    outcome:
      "Concept direction: make performance and usability issues easier to understand and prioritize.",
    features: [
      "URL-based audits",
      "Device views",
      "Issue summaries",
      "Shareable reports",
    ],
    stack: ["React", "TypeScript", "REST APIs", "Lighthouse"],
    image: "/images/projects/observer.svg",
    number: "03",
  },
  {
    slug: "flow-desk",
    title: "Flow Desk",
    category: "Automation",
    summary: "An approval-aware workflow for incoming requests and follow-ups.",
    challenge:
      "Manual handoffs make it hard to see what arrived, what happened, and who needs to approve it.",
    approach:
      "Route events through validation, automation, approval, and a logged notification layer.",
    outcome:
      "Concept direction: a more visible process with clear checkpoints and fewer missed follow-ups.",
    features: [
      "Webhook intake",
      "Routing rules",
      "Human approval",
      "Activity history",
    ],
    stack: ["Next.js", "Webhooks", "n8n", "PostgreSQL"],
    image: "/images/projects/flow.svg",
    number: "04",
  },
];

export const categories = [
  "All",
  "Web Apps",
  "Business Systems",
  "AI Agents",
  "Automation",
] as const;
