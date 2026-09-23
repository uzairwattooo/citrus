import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/animation/reveal";

export function PageIntro({
  eyebrow,
  title,
  accent,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  aside?: string;
}) {
  return (
    <section className="page-intro">
      <Container>
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-dash" />
            {eyebrow}
          </span>
          <div className="page-intro-grid">
            <h1>
              {title}
              {accent && (
                <>
                  {" "}
                  <em>{accent}</em>
                </>
              )}
            </h1>
            <div className="page-intro-copy">
              <p>{description}</p>
              {aside && <span className="mono intro-aside">{aside}</span>}
            </div>
          </div>
        </Reveal>
      </Container>
      <div className="page-intro-rule" />
    </section>
  );
}
