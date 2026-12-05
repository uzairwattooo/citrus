import { ArrowDownRight, Braces } from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/animation/reveal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Start a Project",
  "Tell CITRUS about your web development, custom software, AI agent or business automation project.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="CONTACT / START A PROJECT"
        title="Tell us what"
        accent="you are building."
        description="A brief outline is enough to start. Describe the problem, the people it affects, and where you want the system to go."
        aside="GOOD WORK BEGINS WITH A CONVERSATION"
      />
      <section className="section contact-section">
        <Container className="contact-grid">
          <Reveal>
            <div className="contact-aside">
              <span className="mono">PROJECT INQUIRY / 001</span>
              <h2>
                Let&apos;s make it
                <br />
                <em>work better.</em>
              </h2>
              <p>
                Share your idea, your current workflow, or a system that needs
                rethinking. We&apos;ll have the context to start a useful
                conversation.
              </p>
              <div style={{ marginTop: "24px", marginBottom: "24px" }}>
                <h3>Business Contact Information</h3>
                <div style={{ display: "grid", gap: "10px", overflowWrap: "anywhere" }}>
                <strong>Muhammad Uzair — Founder of CITRUS</strong>
                <a href="mailto:codenixdevelopment@gmail.com">codenixdevelopment@gmail.com</a>
                <a href="tel:+923448593798">+92 344 8593798</a>
              </div>
              </div>
              <div className="contact-process">
                <div>
                  <span>01</span> Tell us what is happening{" "}
                  <ArrowDownRight size={17} />
                </div>
                <div>
                  <span>02</span> Describe what needs to change{" "}
                  <ArrowDownRight size={17} />
                </div>
                <div>
                  <span>03</span> Choose a suitable next step{" "}
                  <Braces size={17} />
                </div>
              </div>
              <p className="contact-honesty">
                A connected order database records inquiries and adds an
                anonymous pending entry to the Orders page. Until it is
                connected, you can prepare and copy your brief.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
