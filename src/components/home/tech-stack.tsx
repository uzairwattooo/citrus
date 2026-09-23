import { ArrowUpRight } from "lucide-react";
import { stackGroups } from "@/lib/data/content";

export function TechStack() {
  return (
    <div className="stack-list">
      {stackGroups.map((group, index) => (
        <div className="stack-row" key={group.name}>
          <span className="mono stack-index">0{index + 1}</span>
          <h3>{group.name}</h3>
          <div className="stack-tags">
            {group.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <ArrowUpRight className="stack-arrow" size={19} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
