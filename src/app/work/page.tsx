import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { ProjectFilter } from "@/components/work/project-filter";
import { FinalCTA } from "@/components/layout/final-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Work & Concept Studies",
  "Explore illustrative concept studies for web applications, business systems, AI agents and automation from CITRUS.",
  "/work",
);

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="WORK / CONCEPT STUDIES"
        title="Built around"
        accent="the work that matters."
        description="A look at the software and automation problems we like to solve. These are illustrative concepts, ready to be replaced with approved case studies."
        aside="01—04 / EXPLORE BY CATEGORY"
      />
      <section className="section work-page">
        <Container>
          <div className="concept-disclaimer">
            <span className="mono">ABOUT THESE PROJECTS</span>
            <p>
              The examples below describe product concepts and potential
              approaches. They are not claims of completed client engagements or
              measured outcomes.
            </p>
          </div>
          <ProjectFilter />
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
