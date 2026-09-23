import {
  AppWindow,
  Component,
  LayoutGrid,
  Layers3,
  MousePointer2,
  Smartphone,
} from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WebVisual } from "@/components/home/web-visual";
import { Reveal } from "@/components/animation/reveal";
import { FinalCTA } from "@/components/layout/final-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Product UI/UX Design",
  "Developer-ready interface design for dashboards, SaaS products, portals and custom software by CITRUS.",
  "/services/ui-ux",
);

const items = [
  {
    icon: LayoutGrid,
    title: "Information architecture",
    text: "Make the structure clear before drawing the screens.",
  },
  {
    icon: AppWindow,
    title: "Product interfaces",
    text: "Build purposeful journeys across dashboards, portals, and SaaS tools.",
  },
  {
    icon: MousePointer2,
    title: "Usability",
    text: "Give each state, action, and piece of feedback a clear role.",
  },
  {
    icon: Component,
    title: "Design systems",
    text: "Reusable decisions that keep the interface consistent as it grows.",
  },
  {
    icon: Smartphone,
    title: "Responsive layouts",
    text: "Plan how the product behaves across screen sizes and inputs.",
  },
  {
    icon: Layers3,
    title: "Developer-ready UI",
    text: "Define components, states, and behavior with implementation in mind.",
  },
];

export default function UiUxPage() {
  return (
    <>
      <PageIntro
        eyebrow="SERVICES / UI & UX"
        title="Interfaces that make"
        accent="complex work feel clear."
        description="Good product design helps people understand what matters, complete tasks with confidence, and use the full capability of the software behind the screen."
        aside="DESIGN THAT IS READY TO BUILD"
      />
      <section className="section service-page-feature">
        <Container className="feature-grid">
          <div className="feature-copy">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dash" />
                PRODUCT THINKING
              </span>
              <h2 className="section-title">Designed for the real workflow.</h2>
              <p className="feature-lede">
                We connect research, information structure, interface states,
                and implementation so the result feels coherent from first click
                to final action.
              </p>
              <div className="feature-list">
                <span>01 &nbsp; Understand the task</span>
                <span>02 &nbsp; Map the information</span>
                <span>03 &nbsp; Design the system</span>
                <span>04 &nbsp; Build and refine</span>
              </div>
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
              eyebrow="01 / PRACTICE"
              title={
                <>
                  Small decisions.{" "}
                  <span className="muted-title">Better products.</span>
                </>
              }
              description="A practical design practice rooted in how software is built and used."
            />
          </Reveal>
          <div className="capability-grid">
            {items.map((item, index) => (
              <Reveal key={item.title}>
                <div className="capability-card">
                  <span className="mono">0{index + 1} / DESIGN</span>
                  <item.icon size={27} strokeWidth={1.45} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
