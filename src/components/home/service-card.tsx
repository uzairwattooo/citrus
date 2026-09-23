import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, CheckCircle2 } from "lucide-react";

export function ServiceCard({ kind }: { kind: "web" | "ai" }) {
  const web = kind === "web";
  return (
    <Link
      href={web ? "/services/web-development" : "/services/ai-automation"}
      className={`service-panel ${web ? "service-panel-web" : "service-panel-ai"}`}
    >
      <div className="service-panel-top">
        <span className="mono">
          {web ? "01 / ENGINEERING" : "02 / INTELLIGENCE"}
        </span>
        <ArrowUpRight size={22} />
      </div>
      {web ? (
        <div className="service-panel-graphic" aria-hidden="true">
          <span className="service-bracket">&lt;</span>
          <span className="service-graphic-lines">
            <i />
            <i />
            <i />
          </span>
          <span className="service-bracket">/&gt;</span>
        </div>
      ) : (
        <div className="service-ai-graphic" aria-hidden="true">
          <span>
            <span className="live-dot" /> INPUT
          </span>
          <i />
          <span className="ai-graphic-core">
            <Bot size={29} />
          </span>
          <i />
          <span>
            <CheckCircle2 size={14} /> ACTION
          </span>
        </div>
      )}
      <div>
        <span className="service-panel-kicker mono">
          {web ? "BUILD THE PRODUCT" : "CONNECT THE WORK"}
        </span>
        <h3>
          {web ? (
            <>
              Web & Software
              <br />
              Development
            </>
          ) : (
            <>
              AI & Business
              <br />
              Automation
            </>
          )}
        </h3>
        <p>
          {web
            ? "From a precise frontend to the APIs, databases, and logic behind it."
            : "Agents and workflows that move the right work forward, with oversight built in."}
        </p>
        <span className="service-panel-link">
          Explore {web ? "development" : "automation"} <ArrowRight size={17} />
        </span>
      </div>
    </Link>
  );
}
