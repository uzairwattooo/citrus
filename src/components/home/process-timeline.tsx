"use client";

import { motion, useReducedMotion } from "motion/react";
import { processSteps } from "@/lib/data/content";

export function ProcessTimeline() {
  const reduce = useReducedMotion();
  return (
    <div className="process-timeline">
      <motion.div
        className="process-track"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
      />
      {processSteps.map((step, index) => (
        <motion.div
          className="process-step"
          key={step.title}
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: index * 0.09 }}
        >
          <span className="process-dot" />
          <span className="mono process-index">0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
