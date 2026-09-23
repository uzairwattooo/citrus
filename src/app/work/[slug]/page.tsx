import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/animation/reveal";
import { FinalCTA } from "@/components/layout/final-cta";
import { projects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata(
    `${project.title} — Concept Study`,
    project.summary,
    `/work/${slug}`,
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <section className="case-hero">
        <Container>
          <Reveal>
            <Link className="back-link mono" href="/work">
              <ArrowLeft size={15} /> ALL WORK
            </Link>
            <div className="case-heading">
              <span className="eyebrow">
                <span className="eyebrow-dash" />
                {project.category.toUpperCase()} / CONCEPT STUDY{" "}
                {project.number}
              </span>
              <h1>
                {project.title}
                <span className="text-accent">.</span>
              </h1>
              <p>{project.summary}</p>
            </div>
            <div className="case-meta">
              <span>ILLUSTRATIVE PROJECT CONCEPT</span>
              <span>{project.stack.join(" / ")}</span>
            </div>
          </Reveal>
        </Container>
      </section>
      <div className="case-hero-image">
        <Container>
          <Image
            src={project.image}
            alt={`Interface illustration for the ${project.title} concept`}
            width={1400}
            height={820}
            sizes="(max-width: 1400px) 100vw, 1400px"
            priority
          />
        </Container>
      </div>
      <section className="section">
        <Container>
          <div className="case-note">
            <span className="mono">SCOPE NOTE</span>
            <p>
              This is an illustrative concept, not a completed client
              engagement. The approach and intended outcome below are examples
              for discussion.
            </p>
          </div>
          <div className="case-content">
            <div className="case-content-side">
              <span className="mono">THE THINKING BEHIND THE SYSTEM</span>
              <span className="case-side-symbol" aria-hidden="true">
                &#123; &#125;
              </span>
            </div>
            <div className="case-content-main">
              <Reveal>
                <div className="case-block">
                  <span className="mono">01 / THE CHALLENGE</span>
                  <h2>Start with the actual problem.</h2>
                  <p>{project.challenge}</p>
                </div>
              </Reveal>
              <Reveal>
                <div className="case-block">
                  <span className="mono">02 / THE APPROACH</span>
                  <h2>Design the pieces together.</h2>
                  <p>{project.approach}</p>
                </div>
              </Reveal>
              <Reveal>
                <div className="case-block">
                  <span className="mono">03 / THE INTENDED OUTCOME</span>
                  <h2>Make the next step easier.</h2>
                  <p>{project.outcome}</p>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="case-feature-grid">
            <div>
              <span className="mono">FEATURE DIRECTION</span>
              <ul>
                {project.features.map((item) => (
                  <li key={item}>
                    <Check size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="mono">POSSIBLE STACK</span>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>
                    <ArrowUpRight size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="next-project">
            <div>
              <span className="mono">NEXT CONCEPT</span>
              <Link href={`/work/${next.slug}`}>
                {next.title} <ArrowRight size={28} />
              </Link>
            </div>
            <CTAButton href="/contact" variant="outline">
              Discuss a similar project
            </CTAButton>
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
