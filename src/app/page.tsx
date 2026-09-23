import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  Bot,
  Braces,
  ChartNoAxesCombined,
  CheckCircle2,
  Code2,
  Component,
  DatabaseZap,
  GitBranch,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, AnimatedHeading } from "@/components/animation/reveal";
import { MagneticButton } from "@/components/animation/magnetic-button";
import { HeroVisual } from "@/components/home/hero-visual";
import { WebVisual } from "@/components/home/web-visual";
import { WorkflowDiagram } from "@/components/home/workflow-diagram";
import { TechStack } from "@/components/home/tech-stack";
import { ServiceCard } from "@/components/home/service-card";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { ArchitectureDiagram } from "@/components/home/architecture-diagram";
import { Accordion } from "@/components/ui/accordion";
import { ProjectCard } from "@/components/work/project-card";
import { FinalCTA } from "@/components/layout/final-cta";
import { agents, faqs } from "@/lib/data/content";
import { projects } from "@/lib/data/projects";

const principles = [
  {
    icon: Braces,
    title: "Built for your process",
    text: "The system fits the work. The work does not have to fit a template.",
  },
  {
    icon: DatabaseZap,
    title: "Ready to connect",
    text: "Clear APIs and data models make integrations easier to maintain.",
  },
  {
    icon: ShieldCheck,
    title: "People stay in control",
    text: "Approvals and audit trails belong wherever judgment matters.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Made to hold up",
    text: "Performance, accessibility, and maintainability are part of the build.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <Container className="hero-layout">
          <div className="hero-copy">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dash" />
                SOFTWARE <span className="eyebrow-dot">•</span> AI{" "}
                <span className="eyebrow-dot">•</span> AUTOMATION
              </span>
            </Reveal>
            <AnimatedHeading
              className="hero-title"
              lines={[
                { text: "Software" },
                { text: "that works." },
                { text: "Systems that" },
                { text: "think ahead.", accent: true },
              ]}
            />
            <Reveal delay={0.52}>
              <p className="hero-description">
                We design and build modern web platforms, scalable software
                systems, AI agents, and automation for the work businesses do
                every day.
              </p>
              <div className="hero-actions">
                <MagneticButton href="/contact">Start a Project</MagneticButton>
                <CTAButton href="/work" variant="text">
                  Explore Our Work
                </CTAButton>
              </div>
              <div className="hero-proof">
                <span className="hero-proof-icon">
                  <Blocks size={19} />
                </span>
                <span>
                  FROM INTERFACE TO INFRASTRUCTURE
                  <br />
                  <strong>ONE CONNECTED BUILD PROCESS.</strong>
                </span>
              </div>
            </Reveal>
          </div>
          <HeroVisual />
        </Container>
        <Container>
          <Link href="#services" className="hero-scroll mono">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </Link>
        </Container>
      </section>

      <section className="capability-strip" aria-label="CITRUS capabilities">
        <Container>
          <span className="mono capability-label">WHAT WE CONNECT</span>
          <div>
            <span>
              <Code2 size={16} /> Web platforms
            </span>
            <i />
            <span>
              <Component size={16} /> Product interfaces
            </span>
            <i />
            <span>
              <DatabaseZap size={16} /> Business systems
            </span>
            <i />
            <span>
              <Bot size={16} /> AI agents
            </span>
            <i />
            <span>
              <Workflow size={16} /> Automation
            </span>
          </div>
        </Container>
      </section>

      <section className="section section-services" id="services">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="01 / WHAT WE BUILD"
                title={
                  <>
                    Two disciplines.{" "}
                    <span className="muted-title">One connected approach.</span>
                  </>
                }
                description="Strong software and useful automation work best together. We engineer both."
              />
              <span className="mono section-side-note">
                DESIGN → BUILD → CONNECT
              </span>
            </div>
          </Reveal>
          <div className="service-grid">
            <Reveal>
              <ServiceCard kind="web" />
            </Reveal>
            <Reveal delay={0.12}>
              <ServiceCard kind="ai" />
            </Reveal>
          </div>
          <Reveal>
            <div className="uiux-bridge">
              <span className="mono">THE LAYER PEOPLE USE</span>
              <span>
                Great systems deserve interfaces people can actually understand.
              </span>
              <Link href="/services/ui-ux">
                Explore UI/UX Design <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section section-web" id="web-development">
        <Container className="feature-grid">
          <div className="feature-copy">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dash" />
                02 / WEB DEVELOPMENT
              </span>
              <h2 className="section-title">
                More than a good-looking frontend.
              </h2>
              <p className="feature-lede">
                A useful product has to work all the way through. We connect
                thoughtful interfaces to dependable software underneath.
              </p>
              <div className="feature-list">
                <span>
                  <CheckCircle2 size={17} /> Frontend and backend engineering
                </span>
                <span>
                  <CheckCircle2 size={17} /> Dashboards and business portals
                </span>
                <span>
                  <CheckCircle2 size={17} /> Databases, APIs, and integrations
                </span>
                <span>
                  <CheckCircle2 size={17} /> Performance and responsive design
                </span>
              </div>
              <CTAButton href="/services/web-development" variant="outline">
                Explore web development
              </CTAButton>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="feature-visual-wrap">
            <WebVisual />
          </Reveal>
        </Container>
      </section>

      <section className="section section-ai" id="automation">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="03 / AI & AUTOMATION"
                title={
                  <>
                    Automation with{" "}
                    <span className="muted-title">a clear logic.</span>
                  </>
                }
                description="AI is useful when it is connected to real data, real rules, and the people responsible for the outcome."
              />
              <CTAButton href="/services/ai-automation" variant="text">
                Explore the systems
              </CTAButton>
            </div>
          </Reveal>
          <Reveal>
            <WorkflowDiagram />
          </Reveal>
          <div className="ai-below">
            <span className="mono">
              EVENT → INTELLIGENCE → DECISION → ACTION
            </span>
            <p>
              From lead research and support to reporting and approvals, each
              step is visible, testable, and built around your process.
            </p>
          </div>
        </Container>
      </section>

      <section className="section section-stack" id="stack">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="04 / DEVELOPMENT STACK"
                title={
                  <>
                    Good tools.{" "}
                    <span className="muted-title">Used on purpose.</span>
                  </>
                }
                description="A practical stack chosen for the product, the team, and what needs to change later."
              />
              <span className="mono section-side-note">
                TOOLS / NOT THE WHOLE STORY
              </span>
            </div>
          </Reveal>
          <TechStack />
        </Container>
      </section>

      <section className="section section-process">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="05 / OUR PROCESS"
              title={
                <>
                  From messy brief{" "}
                  <span className="muted-title">to working system.</span>
                </>
              }
              description="A clear build process keeps the product, the data, and the people aligned."
            />
          </Reveal>
          <ProcessTimeline />
        </Container>
      </section>

      <section className="section section-work" id="work">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="06 / SELECTED WORK"
                title={
                  <>
                    Systems with{" "}
                    <span className="muted-title">a point of view.</span>
                  </>
                }
                description="Illustrative concept studies show the kinds of software and automation we build. Replace with approved client work as it becomes available."
              />
              <CTAButton href="/work" variant="text">
                View all concepts
              </CTAButton>
            </div>
          </Reveal>
          <div className="project-grid home-project-grid">
            {projects.slice(0, 2).map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.1}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-agents">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="07 / AGENT MODULES"
                title={
                  <>
                    Intelligence you can{" "}
                    <span className="muted-title">put to work.</span>
                  </>
                }
                description="Each module solves a defined task and connects to a wider workflow when needed."
              />
              <span className="mono section-side-note">
                PRACTICAL USE CASES / 06
              </span>
            </div>
          </Reveal>
          <div className="agent-grid">
            {agents.map((agent, index) => (
              <Reveal delay={index * 0.06} key={agent.title}>
                <div className="agent-card" data-cursor>
                  <div className="agent-card-top">
                    <span className="mono">
                      0{index + 1} / {agent.tag}
                    </span>
                    <agent.icon size={22} strokeWidth={1.55} />
                  </div>
                  <div>
                    <h3>{agent.title}</h3>
                    <p>{agent.detail}</p>
                  </div>
                  <span className="agent-card-line" />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="agent-note mono">
            MODULES SHOWN AS SERVICE EXAMPLES, NOT DEPLOYED PRODUCTS.
          </p>
        </Container>
      </section>

      <section className="section section-architecture">
        <Container>
          <Reveal>
            <div className="section-split-head">
              <SectionHeading
                eyebrow="08 / THE BIGGER PICTURE"
                title={
                  <>
                    Every piece{" "}
                    <span className="muted-title">in conversation.</span>
                  </>
                }
                description="A website, API, AI agent, workflow, and database should behave like one system — not six disconnected tools."
              />
              <span className="mono section-side-note">
                ONE FLOW / CLEAR OWNERSHIP
              </span>
            </div>
          </Reveal>
          <Reveal>
            <ArchitectureDiagram />
          </Reveal>
        </Container>
      </section>

      <section className="section section-why">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="09 / WHY CITRUS"
              title={
                <>
                  Engineering is{" "}
                  <span className="muted-title">a design decision.</span>
                </>
              }
              description="Technical decisions should make the business simpler to run and the software easier to extend."
            />
          </Reveal>
          <div className="principle-grid">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="principle-card">
                  <span className="mono">0{index + 1} / PRINCIPLE</span>
                  <item.icon size={28} strokeWidth={1.45} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-faq">
        <Container className="faq-layout">
          <Reveal>
            <SectionHeading
              eyebrow="10 / QUESTIONS"
              title={
                <>
                  Good questions.
                  <br />
                  <span className="muted-title">Clear answers.</span>
                </>
              }
              description="A few useful things to know before we start."
            />
            <div className="faq-decoration mono">
              CITRUS / FAQ <GitBranch size={32} strokeWidth={1} />
            </div>
          </Reveal>
          <Accordion items={faqs} />
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
