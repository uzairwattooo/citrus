import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/animation/reveal";

export function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <Container>
        <Reveal>
          <div className="final-cta-top">
            <span className="eyebrow">
              <span className="eyebrow-dash" />
              START SOMETHING
            </span>
            <span className="mono">
              A GOOD IDEA NEEDS GOOD ENGINEERING / 001
            </span>
          </div>
          <div className="final-cta-content">
            <h2 id="final-cta-title">
              Have a system
              <br />
              in mind? <span>Let&apos;s build it.</span>
            </h2>
            <CTAButton href="/contact" variant="outline">
              Start a conversation
            </CTAButton>
          </div>
          <div className="final-cta-bottom">
            <span>FROM FIRST SKETCH TO WORKING SOFTWARE.</span>
            <span className="asterisk" aria-hidden="true">
              ✳
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
