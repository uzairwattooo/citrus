import {
  Bot,
  CalendarCheck2,
  FileCheck2,
  MailCheck,
  MessageSquareText,
  SearchCheck,
} from "lucide-react";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "Work", href: "/work" },
  { label: "Orders", href: "/orders" },
  { label: "About", href: "/about" },
] as const;

export const stackGroups = [
  {
    name: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    name: "Backend",
    items: ["Node.js", "Server APIs", "REST APIs", "Webhooks"],
  },
  {
    name: "Data",
    items: ["PostgreSQL", "Supabase", "Drizzle ORM", "TanStack Query"],
  },
  {
    name: "AI & workflow",
    items: ["OpenAI APIs", "AI Agents", "n8n", "Workflow Automation"],
  },
  { name: "Infrastructure", items: ["GitHub", "Vercel", "Docker"] },
];

export const processSteps = [
  {
    title: "Discover",
    text: "Understand the people, constraints, and work behind the brief.",
  },
  {
    title: "Design",
    text: "Map the user journey, data model, and interface before building.",
  },
  {
    title: "Develop",
    text: "Build the frontend and backend as one coherent system.",
  },
  {
    title: "Integrate",
    text: "Connect APIs, data, agents, and existing workflows.",
  },
  {
    title: "Test",
    text: "Check real flows, edge cases, accessibility, and performance.",
  },
  {
    title: "Deploy",
    text: "Ship with clear environment and release boundaries.",
  },
  {
    title: "Improve",
    text: "Use feedback to refine the product after launch.",
  },
];

export const agents = [
  {
    title: "Website Audit Agent",
    detail: "Turns page checks into clear, prioritized findings.",
    icon: SearchCheck,
    tag: "ANALYZE",
  },
  {
    title: "Lead Research Agent",
    detail: "Finds, verifies, and queues relevant business leads.",
    icon: Bot,
    tag: "RESEARCH",
  },
  {
    title: "Support Agent",
    detail: "Answers known questions and routes exceptions to people.",
    icon: MessageSquareText,
    tag: "RESPOND",
  },
  {
    title: "Email Reply Agent",
    detail: "Classifies replies and prepares the next action.",
    icon: MailCheck,
    tag: "TRIAGE",
  },
  {
    title: "Meeting Agent",
    detail: "Helps coordinate bookings and timely follow-ups.",
    icon: CalendarCheck2,
    tag: "SCHEDULE",
  },
  {
    title: "Workflow Agent",
    detail: "Moves approved work between tools with a clear log.",
    icon: FileCheck2,
    tag: "ORCHESTRATE",
  },
];

export const faqs = [
  {
    question: "Can you build both the interface and the underlying system?",
    answer:
      "Yes. We design and build responsive interfaces, server APIs, database models, integrations, and the workflows that connect them.",
  },
  {
    question: "Do AI agents make decisions without review?",
    answer:
      "They can handle defined tasks, but sensitive steps can pause for a person to approve. The right boundary depends on your process and risk.",
  },
  {
    question: "Can you work with software we already use?",
    answer:
      "Usually. We start by reviewing available APIs, webhooks, data formats, and access limits before planning the integration.",
  },
  {
    question: "What do you need to start a project?",
    answer:
      "A short description of the problem, who uses the system, your existing tools, and any deadline. We can help shape the technical scope from there.",
  },
];
