"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

export function Accordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [active, setActive] = useState<number | null>(0);
  const reduce = useReducedMotion();
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <div
          className={`faq-item ${active === index ? "faq-open" : ""}`}
          key={item.question}
        >
          <h3>
            <button
              type="button"
              aria-expanded={active === index}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setActive(active === index ? null : index)}
            >
              <span className="mono faq-number">0{index + 1}</span>
              <span>{item.question}</span>
              <Plus className="faq-plus" size={20} aria-hidden="true" />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {active === index && (
              <motion.div
                id={`faq-panel-${index}`}
                role="region"
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
                className="faq-panel"
              >
                <p>{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
