export type WorkCategory =
  | "Web Apps"
  | "Business Systems"
  | "AI Agents"
  | "Automation";

export type Project = {
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  features: string[];
  stack: string[];
  image: string;
  number: string;
};
