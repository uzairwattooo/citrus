"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";

export function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
        .matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mag-x",
      `${(event.clientX - rect.left - rect.width / 2) * 0.15}px`,
    );
    event.currentTarget.style.setProperty(
      "--mag-y",
      `${(event.clientY - rect.top - rect.height / 2) * 0.15}px`,
    );
  }
  function reset(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--mag-x", "0px");
    event.currentTarget.style.setProperty("--mag-y", "0px");
  }
  return (
    <Link
      href={href}
      className="cta-button cta-primary magnetic-button"
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} />
    </Link>
  );
}
