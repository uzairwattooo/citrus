import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>
              Software that works.
              <br />
              Automation that makes sense.
            </p>
            <p style={{ overflowWrap: "anywhere", color: "#d3ddd0" }}>
              <strong>Business Contact</strong>
              <br />
              Muhammad Uzair — Founder of CITRUS
              <br />
              <a href="mailto:codenixdevelopment@gmail.com">
                codenixdevelopment@gmail.com
              </a>
              <br />
              <a href="tel:+923448593798">+92 344 8593798</a>
            </p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Explore</strong>
              <Link href="/">Home</Link>
              <Link href="/work">Work</Link>
              <Link href="/orders">Orders</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <strong>Services</strong>
              <Link href="/services/web-development">Web Development</Link>
              <Link href="/services/ai-automation">AI & Automation</Link>
              <Link href="/services/ui-ux">UI/UX Design</Link>
            </div>
          </div>
          <Link href="/contact" className="footer-contact">
            Have something in mind?
            <span>
              Let&apos;s talk <ArrowUpRight size={24} />
            </span>
          </Link>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} CITRUS. Built with intention.
          </span>
          <span>
            BUILD <b>•</b> AUTOMATE <b>•</b> SCALE
          </span>
          <Link href="#top">Back to top ↑</Link>
        </div>
      </Container>
    </footer>
  );
}
