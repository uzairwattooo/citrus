import {
  ArrowUpRight,
  Braces,
  Component,
  GitBranch,
  ScanSearch,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animation/reveal";
import { CTAButton } from "@/components/ui/cta-button";
import { FinalCTA } from "@/components/layout/final-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About CITRUS",
  "How CITRUS approaches software engineering, product design, AI automation and maintainable systems.",
  "/about",
);

const beliefs = [
  {
    icon: ScanSearch,
    title: "Understand before building",
    text: "We map the people, the process, and the edge cases before choosing a tool.",
  },
  {
    icon: Component,
    title: "Design for use",
    text: "A clear interface is an engineering advantage, not a final layer of polish.",
  },
  {
    icon: Braces,
    title: "Keep the code readable",
    text: "Systems last longer when their parts have clear responsibilities.",
  },
  {
    icon: GitBranch,
    title: "Integrate deliberately",
    text: "APIs, data flows, and failure paths deserve the same care as the screen.",
  },
  {
    icon: ShieldCheck,
    title: "Automate responsibly",
    text: "Important decisions remain observable and can pause for a person.",
  },
  {
    icon: Workflow,
    title: "Leave room to improve",
    text: "The first launch should make future changes easier, not harder.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT / OUR APPROACH"
        title="Built with"
        accent="intention."
        description="CITRUS brings product thinking, frontend craft, backend engineering, and practical automation into the same conversation."
        aside="BUILD / AUTOMATE / SCALE"
      />
      <section className="section">
        <Container className="about-two-column">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dash" />
              MEET THE FOUNDER
            </span>
            <h2 className="section-title">Muhammad Uzair</h2>
            <p>Founder of CITRUS</p>
          </div>
          <div>
            <p>
              CITRUS was founded by Muhammad Uzair. We provide web
              development, custom software, UI/UX design, AI agents and
              workflow automation services.
            </p>
            <p>For business inquiries, contact our founder directly.</p>
            <div style={{ display: "grid", gap: "10px", overflowWrap: "anywhere" }}>
                <strong>Muhammad Uzair — Founder of CITRUS</strong>
                <a href="mailto:codenixdevelopment@gmail.com">codenixdevelopment@gmail.com</a>
                <a href="tel:+923448593798">+92 344 8593798</a>
              </div>
          </div>
        </Container>
      </section>
      <section className="section about-manifesto">
        <Container>
          <Reveal>
            <div className="manifesto-grid">
              <span className="mono">THE SHORT VERSION / 001</span>
              <p>
                Software should make a business <em>easier to run.</em> Every
                screen, API, workflow, and agent should support that goal.
              </p>
            </div>
          </Reveal>
          <div className="manifesto-rule">
            <span>PRODUCT THINKING</span>
            <span>ENGINEERING DISCIPLINE</span>
            <span>HUMAN OVERSIGHT</span>
          </div>
        </Container>
      </section>
      <section className="section surface-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="01 / ENGINEERING PHILOSOPHY"
              title={
                <>
                  The details{" "}
                  <span className="muted-title">are the product.</span>
                </>
              }
              description="How a system behaves under pressure matters as much as how it looks in a demo."
            />
          </Reveal>
          <div className="capability-grid">
            {beliefs.map((item, index) => (
              <Reveal key={item.title}>
                <div className="capability-card">
                  <span className="mono">0{index + 1} / PRINCIPLE</span>
                  <item.icon size={27} strokeWidth={1.45} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section">
        <Container className="about-two-column">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-dash" />
              02 / PRODUCT THINKING
            </span>
            <h2 className="section-title">
              Start with the problem. Build the right system.
            </h2>
          </Reveal>
          <Reveal>
            <p>
              We look at what people need to accomplish, where information gets
              lost, and what a useful change would make easier. That leads to
              better decisions about interfaces, architecture, and automation.
            </p>
            <p>
              AI belongs in the workflow where it can help with a defined task.
              Business rules, review points, and the path back to a human are
              designed alongside it.
            </p>
            <CTAButton href="/work" variant="outline">
              Explore concept studies
            </CTAButton>
          </Reveal>
        </Container>
      </section>
      <section className="about-signoff">
        <Container>
          <span className="mono">OUR WORK IN ONE LINE</span>
          <p>
            Make the complicated <em>work clearly.</em>{" "}
            <ArrowUpRight size={33} aria-hidden="true" />
          </p>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
