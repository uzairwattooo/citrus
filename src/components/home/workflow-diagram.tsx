"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bell,
  BrainCircuit,
  CircleCheck,
  Database,
  GitBranch,
  Radio,
  ShieldCheck,
} from "lucide-react";

const homeNodes = [
  { icon: Radio, label: "Trigger", desc: "An event arrives" },
  { icon: BrainCircuit, label: "AI Agent", desc: "Understand intent" },
  { icon: GitBranch, label: "Logic", desc: "Apply the rules" },
  { icon: Database, label: "Database", desc: "Keep context" },
  { icon: ShieldCheck, label: "Approval", desc: "Human checkpoint" },
  { icon: Bell, label: "Action", desc: "Notify or update" },
];

const detailNodes = [
  { icon: Radio, label: "Input", desc: "Message / data" },
  { icon: CircleCheck, label: "Trigger", desc: "Event captured" },
  { icon: BrainCircuit, label: "AI", desc: "Interpret" },
  { icon: GitBranch, label: "Decision", desc: "Rules + context" },
  { icon: ShieldCheck, label: "Approval", desc: "When required" },
  { icon: Database, label: "Database", desc: "Store the result" },
  { icon: Bell, label: "Notify", desc: "Take action" },
];

export function WorkflowDiagram({ detailed = false }: { detailed?: boolean }) {
  const reduce = useReducedMotion();
  const nodes = detailed ? detailNodes : homeNodes;
  return (
    <div
      className="workflow"
      aria-label={nodes.map((node) => node.label).join(" then ")}
      role="img"
    >
      <div className="workflow-header mono">
        <span>
          <span className="live-dot" /> WORKFLOW / MODEL
        </span>
        <span>FLOW {detailed ? "07" : "06"} / NODES</span>
      </div>
      <div className="workflow-nodes">
        {nodes.map((node, index) => (
          <motion.div
            className={`workflow-unit ${index === 2 ? "workflow-unit-featured" : ""}`}
            key={`${node.label}-${index}`}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.085 }}
          >
            <div className="workflow-node">
              <span className="mono workflow-number">0{index + 1}</span>
              <node.icon size={24} strokeWidth={1.5} />
              <strong>{node.label}</strong>
              <small>{node.desc}</small>
            </div>
            {index < nodes.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="workflow-arrow"
                size={18}
              />
            )}
          </motion.div>
        ))}
      </div>
      <div className="workflow-footer mono">
        <span>EVENT RECEIVED</span>
        <span>RULES EVALUATED</span>
        <span>
          ACTIVITY LOGGED <CircleCheck size={14} />
        </span>
      </div>
    </div>
  );
}
