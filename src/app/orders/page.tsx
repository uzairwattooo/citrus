import { connection } from "next/server";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  DatabaseZap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/animation/reveal";
import { OrdersExplorer } from "@/components/orders/orders-explorer";
import { FinalCTA } from "@/components/layout/final-cta";
import { getOrderProgress } from "@/lib/orders/progress";
import { loadPublishedOrders } from "@/lib/orders/db";
import { previewOrders } from "@/lib/orders/preview-data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Orders & Project Progress",
  "Follow CITRUS project orders, current work, and the progress of publicly listed projects.",
  "/orders",
);

export default async function OrdersPage() {
  await connection();
  const isPreview = !process.env.DATABASE_URL;
  let orders = previewOrders;
  let unavailable = false;
  if (!isPreview) {
    try {
      orders = await loadPublishedOrders();
    } catch (error) {
      console.error("Orders could not be loaded", error);
      unavailable = true;
      orders = [];
    }
  }
  const now = new Date();
  const completed = orders.filter(
    (order) => getOrderProgress(order, now).stage === "completed",
  ).length;
  const active = orders.length - completed;

  return (
    <>
      <section className="orders-hero">
        <Container>
          <Reveal>
            <div className="orders-hero-top mono">
              <span>
                <span className="live-dot" /> CITRUS / DELIVERY INDEX
              </span>
              <span>BUILD • AUTOMATE • SCALE</span>
            </div>
            <div className="orders-hero-main">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dash" /> ORDERS / PUBLIC PROGRESS
                </span>
                <h1>
                  Work you can <em>follow.</em>
                </h1>
                <p>
                  A clear view of completed orders and work currently moving
                  through the CITRUS process. Public entries keep inquiry
                  details private.
                </p>
                <CTAButton href="#order-list" variant="outline">
                  Explore the orders
                </CTAButton>
              </div>
              <div className="orders-hero-symbol" aria-hidden="true">
                <span>&#123;</span>
                <span className="orders-orbit">
                  <i />
                  <i />
                  <i />
                </span>
                <span>&#125;</span>
              </div>
            </div>
            <div className="orders-stat-band">
              <div>
                <CheckCircle2 size={22} aria-hidden="true" />
                <strong>
                  {unavailable ? "—" : String(completed).padStart(2, "0")}
                </strong>
                <span>COMPLETED ORDERS</span>
              </div>
              <div>
                <Clock3 size={22} aria-hidden="true" />
                <strong>
                  {unavailable ? "—" : String(active).padStart(2, "0")}
                </strong>
                <span>CURRENTLY ACTIVE</span>
              </div>
              <div>
                <DatabaseZap size={22} aria-hidden="true" />
                <strong>
                  95<span>%</span>
                </strong>
                <span>BEFORE MANUAL APPROVAL</span>
              </div>
              <div className="orders-stat-aside mono">
                01 / PENDING <ArrowDownRight size={16} /> 02 / PROCESSING{" "}
                <ArrowDownRight size={16} /> 03 / APPROVED
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="orders-list-section" id="order-list">
        <Container>
          {isPreview && (
            <div className="orders-preview-message">
              <span className="mono">LOCAL PREVIEW</span>
              <p>
                These 38 completed records reflect the total supplied by CITRUS.
                Individual dates and most titles are still unconfirmed. Connect
                the database and run the included SQL to accept new inquiries
                automatically.
              </p>
            </div>
          )}
          {unavailable ? (
            <div className="orders-empty" role="status">
              <h2>Order history is temporarily unavailable.</h2>
              <p>Please try again shortly.</p>
              <CTAButton href="/contact" variant="outline">
                Contact CITRUS
              </CTAButton>
            </div>
          ) : (
            <OrdersExplorer
              orders={orders}
              nowIso={now.toISOString()}
              isPreview={isPreview}
            />
          )}
          <div className="orders-signoff mono">
            <span>THE WORK IS VISIBLE. THE DETAILS STAY PRIVATE.</span>
            <ArrowUpRight size={17} />
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
