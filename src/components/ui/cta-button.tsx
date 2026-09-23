import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "text";
  className?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
}: Props) {
  return (
    <Link href={href} className={cn("cta-button", `cta-${variant}`, className)}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.9} />
    </Link>
  );
}
