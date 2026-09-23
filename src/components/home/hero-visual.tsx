"use client";

import type { PointerEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Braces,
  Check,
  CircleDot,
  Database,
  Layers3,
  Sparkles,
  Workflow,
} from "lucide-react";

const nodes = [
  { icon: Layers3, label: "Frontend", detail: "Next.js / React", id: "01" },
  { icon: Braces, label: "API Layer", detail: "REST / Webhooks", id: "02" },
  { icon: Database, label: "Data Layer", detail: "PostgreSQL", id: "03" },
  { icon: Sparkles, label: "AI Agent", detail: "Reason / Route", id: "04" },
  { icon: Workflow, label: "Automation", detail: "n8n / Actions", id: "05" },
];

export function HeroVisual() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
        .matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${((event.clientX - rect.left) / rect.width - 0.5) * 13}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${((event.clientY - rect.top) / rect.height - 0.5) * 13}px`,
    );
  }
  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  }
  return (
    <div
      className="hero-visual"
      onPointerMove={move}
      onPointerLeave={reset}
      aria-label="Diagram of frontend, API, database, AI agent and automation connected in one software system"
      role="img"
    >
      <div className="hero-visual-grid" aria-hidden="true" />
      <div className="hero-canvas-caption mono">
        <span>
          <span className="live-dot" /> SYSTEM ARCHITECTURE
        </span>
        <span>FIG. 01 / CITRUS</span>
      </div>
      <div className="hero-floating-tag tag-left mono">
        &lt;/&gt; TYPESCRIPT
      </div>
      <div className="hero-floating-tag tag-right mono">WEBHOOKS ↗</div>
      <div className="system-window">
        <div className="system-window-head">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">workspace / overview</span>
          <span className="system-head-icon">
            <CircleDot size={13} /> MODEL
          </span>
        </div>
        <div className="system-window-body">
          <div className="window-title-row">
            <div>
              <span className="mono mini-label">
                BUILD / CONNECT / AUTOMATE
              </span>
              <strong>One connected system.</strong>
            </div>
            <ArrowDownRight size={22} strokeWidth={1.3} />
          </div>
          <div className="system-diagram">
            {nodes.map((node, index) => (
              <div
                className="diagram-row"
                key={node.id}
                style={{ animationDelay: `${0.36 + index * 0.12}s` }}
              >
                <span className="mono diagram-index">{node.id}</span>
                <span
                  className={`diagram-icon ${index === 3 ? "diagram-icon-ai" : ""}`}
                >
                  <node.icon size={18} strokeWidth={1.7} />
                </span>
                <div className="diagram-text">
                  <strong>{node.label}</strong>
                  <small>{node.detail}</small>
                </div>
                <span className="diagram-status">
                  <Check size={13} />
                </span>
                {index < nodes.length - 1 && (
                  <span className="diagram-connector" aria-hidden="true">
                    <i />
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="system-window-foot mono">
            <span>
              <span className="foot-square" /> LAYERS IN SYNC
            </span>
            <span>
              05 / 05 <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </div>
      <div className="hero-bottom-label mono">
        <span>PRODUCTION-MINDED BY DESIGN</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </div>
  );
}
