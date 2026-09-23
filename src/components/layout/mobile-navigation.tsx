"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/lib/data/content";

export function MobileNavigation({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}
      id="mobile-navigation"
      role="dialog"
      aria-label="Navigation menu"
      aria-modal={open}
      inert={!open}
    >
      <nav aria-label="Mobile navigation" className="mobile-menu-content">
        {navigation.map(({ href, label }, index) => (
          <Link href={href} key={label} onClick={onNavigate}>
            <span className="mono mobile-nav-index">0{index + 1}</span>
            {label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
        <Link href="/services/ui-ux" onClick={onNavigate}>
          <span className="mono mobile-nav-index">07</span>UI/UX Design
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/contact" onClick={onNavigate} className="mobile-contact">
          <span className="mono mobile-nav-index">08</span>Start a Project
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
