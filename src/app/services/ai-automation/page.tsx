import {
  Bot,
  CalendarCheck2,
  FileText,
  GitPullRequest,
  Mail,
  MessageCircle,
  SearchCheck,
  Workflow,
} from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkflowDiagram } from "@/components/home/workflow-diagram";
import { ArchitectureDiagram } from "@/components/home/architecture-diagram";
import { Reveal } from "@/components/animation/reveal";
import { FinalCTA } from "@/components/layout/final-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "AI Agents & Business Automation",
  "CITRUS designs AI agents, chatbots, approval-aware workflows and practical automation connected to your business systems.",
  "/services/ai-automation",
);

const capabilities = [
  {
    icon: Bot,
    title: "AI agents",
    text: "Defined tasks, the right tools, and clear limits on what an agent can do.",
  },
  {
    icon: MessageCircle,
    title: "AI chatbots",
    text: "Helpful conversations connected to your information and escalation rules.",
  },
  {
    icon: SearchCheck,
    title: "Lead research",
    text: "Discovery, verification, scoring, and a queue ready for human review.",
  },
  {
    icon: Mail,
    title: "Email automation",
    text: "Reply classification, drafts, follow-ups, and traceable handoffs.",
  },
  {
    icon: CalendarCheck2,
    title: "Meeting scheduling",
    text: "Request handling and booking support tied to your workflow.",
  },
  {
    icon: GitPullRequest,
    title: "Approval systems",
    text: "Human checkpoints where a decision needs oversight.",
  },
  {
    icon: FileText,
    title: "Automated reports",
    text: "Collect signals, summarize outcomes, and surface next actions.",
  },
  {
    icon: Workflow,
    title: "Business workflows",
    text: "Connect data and tools through events, rules, and monitored actions.",
  },
];

export default function AiAutomationPage() {
  return (
    <>
      <PageIntro
        eyebrow="SERVICES / AI & AUTOMATION"
        title="Make the work"
        accent="move intelligently."
        description="Agents, chatbots, and workflows are most valuable when they understand context, follow business rules, and know when to involve a person."
        aside="EVENT-DRIVEN / APPROVAL-AWARE"
      />
      <section className="section surface-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="01 / HOW IT WORKS"
              title={
                <>
                  A workflow,{" "}
                  <span className="muted-title">not a magic trick.</span>
                </>
              }
              description="Every step has a reason to exist. Start with a trigger, apply intelligence and rules, then take an action that can be traced."
            />
          </Reveal>
          <Reveal>
            <WorkflowDiagram detailed />
          </Reveal>
          <div className="workflow-explainer">
            <span className="mono">EXAMPLE: A NEW INQUIRY ARRIVES</span>
            <p>
              A message is captured, its intent is identified, your rules are
              checked, and the right response or approval request is sent. The
              activity is logged for the team.
            </p>
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="02 / WHAT WE AUTOMATE"
              title={
                <>
                  Real use cases.{" "}
                  <span className="muted-title">Clear boundaries.</span>
                </>
              }
              description="Automation should remove repetitive steps while keeping important decisions visible."
            />
          </Reveal>
          <div className="automation-grid">
            {capabilities.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.06}>
                <div className="automation-card">
                  <div className="automation-card-head">
                    <span className="mono">0{i + 1} / MODULE</span>
                    <item.icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section surface-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / CONNECTED ARCHITECTURE"
              title={
                <>
                  Built into the system,{" "}
                  <span className="muted-title">not bolted on.</span>
                </>
              }
              description="A useful agent can reach the right data and tools through controlled connections."
            />
          </Reveal>
          <Reveal>
            <ArchitectureDiagram />
          </Reveal>
          <div className="service-detail-grid">
            <div>
              <span className="mono">CHANNELS & INTEGRATIONS</span>
              <h3>Meet people where work happens.</h3>
              <p>
                Website forms, email, WhatsApp workflows, APIs, databases, n8n,
                and internal dashboards can share one event-driven flow.
              </p>
            </div>
            <div>
              <span className="mono">HUMAN IN THE LOOP</span>
              <h3>Put the checkpoint in the right place.</h3>
              <p>
                Require review before sending sensitive messages, updating
                important records, or moving work beyond a defined boundary.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
