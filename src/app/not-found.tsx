import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="not-found">
      <Container>
        <span className="mono">404 / ROUTE NOT FOUND</span>
        <h1>
          Looks like this
          <br />
          route <em>doesn&apos;t exist.</em>
        </h1>
        <p>Let&apos;s get you back to the work.</p>
        <Link href="/">
          Return home <ArrowUpRight size={18} />
        </Link>
      </Container>
    </section>
  );
}
