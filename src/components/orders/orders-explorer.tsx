"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Search,
} from "lucide-react";
import { getOrderProgress } from "@/lib/orders/progress";
import type { PublicOrder } from "@/lib/orders/types";

type Filter = "all" | "active" | "completed";

function dateLabel(order: PublicOrder) {
  if (order.manualProgress === 100 && !order.completedAt) {
    return "Completion date to be confirmed";
  }
  const date = order.completedAt ?? order.startedAt ?? order.receivedAt;
  if (!date) return "Start date to be confirmed";
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

function OrderCard({
  order,
  now,
  compact = false,
}: {
  order: PublicOrder;
  now: Date;
  compact?: boolean;
}) {
  const progress = getOrderProgress(order, now);
  const label =
    progress.stage === "completed"
      ? "Completed"
      : progress.stage === "pending"
        ? "Pending"
        : "Processing";
  const fillStyle = {
    "--order-fill": `${progress.percentage}%`,
  } as CSSProperties;

  return (
    <article
      id={`order-${order.publicCode}`}
      className={`order-card ${compact ? "order-card-compact" : ""}`}
    >
      <div className="order-card-top">
        <div className="order-card-identity">
          <span className="mono order-code">{order.publicCode}</span>
          <span className="mono order-category">{order.category}</span>
        </div>
        <span className={`order-badge order-badge-${progress.stage}`}>
          {progress.stage === "completed" ? (
            <Check size={13} aria-hidden="true" />
          ) : (
            <span className="order-badge-dot" aria-hidden="true" />
          )}
          {label}
        </span>
      </div>
      <div className="order-card-body">
        <h3>{order.title}</h3>
        {!compact && (
          <p>
            {order.source === "inquiry"
              ? "Inquiry received. Project details remain private while the brief is reviewed."
              : "Project timeline in progress. Final completion requires a manual review."}
          </p>
        )}
      </div>
      <div className="order-progress-meta">
        <span className="mono">
          {order.source === "history"
            ? "COMPLETED RECORD"
            : order.estimatedStart
              ? "ESTIMATED START"
              : order.source === "inquiry"
                ? "INQUIRY RECEIVED"
                : "PROJECT START"}
          <span className="order-date"> / {dateLabel(order)}</span>
        </span>
        <strong>{progress.percentage}%</strong>
      </div>
      <div
        className="order-progress-track"
        role="progressbar"
        aria-label={`${order.title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress.percentage}
      >
        <div
          className={`order-progress-fill ${progress.stage === "completed" ? "order-progress-done" : ""}`}
          style={fillStyle}
        />
      </div>
      {!compact && (
        <div className="order-card-foot mono">
          <span>
            {progress.stage === "pending"
              ? "DAY 00 / 30"
              : "30-DAY BUILD WINDOW"}
          </span>
          <span>
            {progress.stage === "processing"
              ? "AUTOMATIC PROGRESS / CAPPED AT 95%"
              : progress.stage === "pending"
                ? "PENDING FOR FIRST 24 HOURS"
                : "APPROVED IN DATABASE"}
          </span>
        </div>
      )}
    </article>
  );
}

export function OrdersExplorer({
  orders,
  nowIso,
  isPreview,
}: {
  orders: PublicOrder[];
  nowIso: string;
  isPreview: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [showAllCompleted, setShowAllCompleted] = useState(false);
  const [currentTime, setCurrentTime] = useState(nowIso);
  useEffect(() => {
    const timer = window.setInterval(
      () => setCurrentTime(new Date().toISOString()),
      60_000,
    );
    return () => window.clearInterval(timer);
  }, []);
  const now = useMemo(() => new Date(currentTime), [currentTime]);
  const categories = [
    "all",
    ...Array.from(new Set(orders.map((order) => order.category))).sort(),
  ];

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return orders.filter((order) => {
      const stage = getOrderProgress(order, now).stage;
      const matchesStage =
        filter === "all" ||
        (filter === "completed"
          ? stage === "completed"
          : stage !== "completed");
      const matchesCategory = category === "all" || order.category === category;
      const matchesTerm =
        !term ||
        `${order.title} ${order.publicCode} ${order.category}`
          .toLowerCase()
          .includes(term);
      return matchesStage && matchesCategory && matchesTerm;
    });
  }, [orders, now, filter, query, category]);

  const active = filtered.filter(
    (order) => getOrderProgress(order, now).stage !== "completed",
  );
  const completed = filtered.filter(
    (order) => getOrderProgress(order, now).stage === "completed",
  );
  const displayedCompleted =
    showAllCompleted || query || category !== "all" || filter === "completed"
      ? completed
      : completed.slice(0, 12);

  return (
    <>
      <div className="orders-toolbar">
        <div
          className="orders-tabs"
          role="group"
          aria-label="Filter orders by status"
        >
          {(
            [
              ["all", "All orders"],
              ["active", "In progress"],
              ["completed", "Completed"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              className={filter === value ? "orders-tab-active" : ""}
              onClick={() => {
                setFilter(value);
                setShowAllCompleted(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="orders-tools">
          <label className="orders-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search orders</span>
            <input
              type="search"
              placeholder="Search an order"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="orders-select">
            <span className="sr-only">Filter by category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option === "all" ? "All categories" : option}
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </label>
        </div>
      </div>

      {active.length > 0 && (
        <section className="orders-group" aria-labelledby="active-orders-title">
          <div className="orders-group-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dash" /> ACTIVE PIPELINE
              </span>
              <h2 id="active-orders-title">Work in motion.</h2>
            </div>
            <span className="mono orders-group-count">
              {String(active.length).padStart(2, "0")} CURRENT
            </span>
          </div>
          <div className="orders-active-grid">
            {active.map((order) => (
              <OrderCard key={order.publicCode} order={order} now={now} />
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section
          className="orders-group orders-completed"
          aria-labelledby="completed-orders-title"
        >
          <div className="orders-group-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dash" /> ORDER HISTORY
              </span>
              <h2 id="completed-orders-title">Completed work.</h2>
            </div>
            <span className="mono orders-group-count">
              {String(completed.length).padStart(2, "0")} COMPLETED
            </span>
          </div>
          <div className="orders-history-intro">
            <Clock3 size={18} aria-hidden="true" />
            <p>
              {isPreview
                ? "The agency reports 38 completed orders across roughly two years. Four local pharmacy entries and two each from the reported restaurant and installment categories are shown with generic titles. Specific client names, category totals, and completion dates are still unconfirmed."
                : "Historical records with missing names or dates are displayed anonymously until the underlying order details are confirmed."}
            </p>
          </div>
          <div className="orders-completed-grid">
            {displayedCompleted.map((order) => (
              <OrderCard
                key={order.publicCode}
                order={order}
                now={now}
                compact
              />
            ))}
          </div>
          {displayedCompleted.length < completed.length && (
            <button
              className="orders-show-more"
              type="button"
              onClick={() => setShowAllCompleted(true)}
            >
              Show remaining {completed.length - displayedCompleted.length}{" "}
              orders
              <ArrowDownRight size={18} aria-hidden="true" />
            </button>
          )}
        </section>
      )}

      {filtered.length === 0 && (
        <div className="orders-empty" role="status">
          <p>No orders match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setCategory("all");
              setQuery("");
            }}
          >
            Clear filters <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="orders-approval-note">
        <span className="mono">PROGRESS RULE / 001</span>
        <p>
          New inquiries remain pending for 24 hours. Processing then moves from
          1% to a maximum of 95% by day 30. The final 100% requires manual
          approval in the database. A percentage is a timeline indicator, not a
          claim that specific development milestones are finished.
        </p>
        <Link href="/contact">
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
