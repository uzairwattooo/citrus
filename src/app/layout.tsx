import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/animation/custom-cursor";
import { ScrollProgress } from "@/components/animation/scroll-progress";
import { siteUrl } from "@/lib/utils";
import "./globals.css";
import "./theme-orders.css";

const themeInit = `try{const saved=localStorage.getItem("citrus-theme");document.documentElement.dataset.theme=saved==="dark"||saved==="light"?saved:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{document.documentElement.dataset.theme="light"}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "CITRUS — Software & AI Automation",
    template: "%s | CITRUS",
  },
  description:
    "CITRUS builds modern web platforms, scalable software systems, AI agents and practical business automation.",
  applicationName: "CITRUS",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "CITRUS",
    title: "CITRUS — Software & AI Automation",
    description:
      "Modern software. Intelligent automation. Built for real work.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "CITRUS — Software & AI Automation",
    description:
      "Modern software. Intelligent automation. Built for real work.",
  },
  icons: { icon: "/brand/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f7f3",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable}`} id="top" cz-shortcut-listen="true">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <CustomCursor />
      </body>
    </html>
  );
}
