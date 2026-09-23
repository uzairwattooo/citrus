import {
  ArrowRight,
  Blocks,
  Braces,
  Database,
  Gauge,
  LayoutDashboard,
  LockKeyhole,
  PanelsTopLeft,
  PlugZap,
  Smartphone,
} from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { WebVisual } from "@/components/home/web-visual";
import { Reveal } from "@/components/animation/reveal";
import { FinalCTA } from "@/components/layout/final-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Web & Software Development",
  "Custom web applications, dashboards, backend APIs, databases and full-stack systems by CITRUS.",
  "/services/web-development",
);

const capabilities = [
  {
    icon: PanelsTopLeft,
    title: "Frontend engineering",
    description:
      "Fast, accessible interfaces that feel precise on every screen.",
    code: "01 / INTERFACE",
  },
  {
    icon: Braces,
    title: "Backend systems",
    description:
      "APIs, data rules, and secure application logic behind the interface.",
    code: "02 / LOGIC",
  },
  {
    icon: Blocks,
    title: "Full-stack products",
    description: "Connected SaaS applications, portals, and operational tools.",
    code: "03 / PRODUCT",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & panels",
    description:
      "Role-aware views that make complex information easier to act on.",
    code: "04 / WORKSPACE",
  },
  {
    icon: Database,
    title: "Database architecture",
    description:
      "Well-structured data built for the way the business actually works.",
    code: "05 / DATA",
  },
  {
    icon: PlugZap,
    title: "API integrations",
    description:
      "Useful connections to payments, communications, and other systems.",
    code: "06 / CONNECTION",
  },
];

export default function WebDevelopmentPage() {
  return (
    <>
      <PageIntro
        eyebrow="SERVICES / WEB DEVELOPMENT"
        title="Software built"
        accent="all the way through."
        description="The best digital products are more than screens. We design the interface, engineer the logic behind it, and connect the whole system."
        aside="FRONTEND / BACKEND / FULL-STACK"
      />
      <section className="section service-page-feature">
        <Container className="feature-grid">
          <div className="feature-copy">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dash" />
                THE BUILD
              </span>
              <h2 className="section-title">
                Good software starts with a clear model.
              </h2>
              <p className="feature-lede">
                We begin with the user journey and the shape of the data, then
                build an interface that makes the underlying system easy to use.
              </p>
              <div className="feature-list">
                <span>
                  <Smartphone size={17} /> Responsive by design
                </span>
                <span>
                  <LockKeyhole size={17} /> Thoughtful access and authentication
                </span>
                <span>
                  <Gauge size={17} /> Performance from the start
                </span>
              </div>
              <CTAButton href="/contact">Discuss a web project</CTAButton>
            </Reveal>
          </div>
          <Reveal className="feature-visual-wrap">
            <WebVisual />
          </Reveal>
        </Container>
      </section>
      <section className="section surface-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="01 / CAPABILITIES"
              title={
                <>
                  From interface{" "}
                  <span className="muted-title">to infrastructure.</span>
                </>
              }
              description="The right parts, developed as one product rather than a collection of disconnected features."
            />
          </Reveal>
          <div className="capability-grid">
            {capabilities.map((item) => (
              <Reveal key={item.title}>
                <div className="capability-card">
                  <span className="mono">{item.code}</span>
                  <item.icon size={27} strokeWidth={1.45} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="02 / SYSTEM DESIGN"
              title={
                <>
                  A straightforward architecture.{" "}
                  <span className="muted-title">Room to grow.</span>
                </>
              }
              description="A clear flow from what people see to the logic and data supporting it."
            />
          </Reveal>
          <div className="architecture-flow">
            {["Responsive UI", "Server APIs", "Business Logic", "Database"].map(
              (name, index) => (
                <div key={name}>
                  <span className="mono">0{index + 1}</span>
                  <strong>{name}</strong>
                  {index < 3 && <ArrowRight size={19} aria-hidden="true" />}
                </div>
              ),
            )}
          </div>
          <div className="service-detail-grid">
            <div>
              <span className="mono">PRODUCT TYPES</span>
              <h3>Built for real workflows.</h3>
              <p>
                SaaS platforms, management systems, dashboards, customer
                portals, admin panels, and custom internal software.
              </p>
            </div>
            <div>
              <span className="mono">OUR WORKFLOW</span>
              <h3>Plan. Build. Verify. Ship.</h3>
              <p>
                We scope the data and user journeys, design key states, develop
                iteratively, integrate services, test important paths, and
                deploy.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <section className="section surface-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / TOOLS WE USE"
              title={
                <>
                  Modern stack.{" "}
                  <span className="muted-title">Practical choices.</span>
                </>
              }
            />
          </Reveal>
          <div className="service-tech-row">
            <span>Next.js</span>
            <span>React</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
            <span>Node.js</span>
            <span>PostgreSQL</span>
            <span>Supabase</span>
            <span>Drizzle ORM</span>
            <span>REST APIs</span>
            <span>TanStack Query</span>
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
