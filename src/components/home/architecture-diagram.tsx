"use client";

import type { PointerEvent } from "react";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Database,
  Globe2,
  Workflow,
} from "lucide-react";

const items = [
  { icon: Globe2, title: "Website", detail: "The human interface", key: "01" },
  { icon: Code2, title: "API", detail: "Business rules", key: "02" },
  { icon: Bot, title: "AI Agent", detail: "Reasoning layer", key: "03" },
  { icon: Workflow, title: "n8n", detail: "Orchestration", key: "04" },
  { icon: Database, title: "Database", detail: "Shared context", key: "05" },
  { icon: Cloud, title: "Services", detail: "Outside systems", key: "06" },
];

export function ArchitectureDiagram() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)")
        .matches
    )
      return;
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - r.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - r.top}px`,
    );
  }
  return (
    <div className="architecture" onPointerMove={move}>
      <div className="architecture-top mono">
        <span>CITRUS / CONNECTED SYSTEM</span>
        <span>INTERACTION MODEL 01</span>
      </div>
      <div className="architecture-grid">
        {items.map((item, i) => (
          <div
            className={`architecture-item ${i === 2 ? "architecture-item-agent" : ""}`}
            key={item.title}
            data-cursor
          >
            <span className="architecture-item-top mono">
              NODE / {item.key} <ArrowRight size={13} aria-hidden="true" />
            </span>
            <item.icon size={26} strokeWidth={1.35} aria-hidden="true" />
            <strong>{item.title}</strong>
            <small>{item.detail}</small>
          </div>
        ))}
      </div>
      <div className="architecture-bottom mono">
        <span>
          <span className="live-dot" /> EVERY STEP CAN BE OBSERVED
        </span>
        <span>INTERFACES → ACTIONS</span>
      </div>
    </div>
  );
}
