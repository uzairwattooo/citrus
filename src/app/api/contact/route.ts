import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getOrdersDb } from "@/lib/orders/db";

const allowedTypes = new Set([
  "",
  "Web Development",
  "Custom Software",
  "AI Agent",
  "Business Automation",
  "UI/UX",
  "Other",
]);
const allowedBudgets = new Set([
  "",
  "Not sure yet",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Prefer to discuss",
]);

export async function POST(request: Request) {
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    return NextResponse.json({ code: "invalid_request" }, { status: 400 });
  }
  if (!value || typeof value !== "object")
    return NextResponse.json({ code: "invalid_request" }, { status: 400 });
  const data = value as Record<string, unknown>;
  const field = (key: string) =>
    typeof data[key] === "string" ? (data[key] as string).trim() : "";
  if (field("website"))
    return NextResponse.json({ code: "invalid_request" }, { status: 400 });
  const name = field("name"),
    email = field("email"),
    company = field("company"),
    projectType = field("projectType"),
    budget = field("budget"),
    description = field("description");
  if (
    name.length < 2 ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 250 ||
    company.length > 150 ||
    description.length < 20 ||
    description.length > 5000 ||
    !allowedTypes.has(projectType) ||
    !allowedBudgets.has(budget)
  ) {
    return NextResponse.json({ code: "invalid_fields" }, { status: 400 });
  }
  let sql;
  try {
    sql = getOrdersDb();
  } catch (error) {
    console.error("Order database configuration is invalid", error);
    return NextResponse.json({ code: "storage_unavailable" }, { status: 503 });
  }
  if (!sql)
    return NextResponse.json({ code: "not_configured" }, { status: 503 });

  const publicCode = `CX-${randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
  const orderId = randomUUID();
  const publicTitle =
    projectType && projectType !== "Other"
      ? `${projectType} inquiry`
      : "New project inquiry";

  try {
    const recent = await sql`
      SELECT count(*)::int AS count
      FROM citrus_order_inquiries
      WHERE lower(email) = lower(${email})
        AND created_at > now() - interval '24 hours'
    `;
    if (Number(recent[0]?.count ?? 0) >= 3) {
      return NextResponse.json({ code: "rate_limited" }, { status: 429 });
    }

    // A single PostgreSQL statement writes the public anonymous order and
    // the private inquiry together. No contact information reaches /orders.
    await sql`
      WITH new_order AS (
        INSERT INTO citrus_orders (
          id, public_code, public_title, category, source,
          received_at, started_at, manual_progress, published
        ) VALUES (
          ${orderId}, ${publicCode}, ${publicTitle},
          ${projectType || "Other"}, 'inquiry', now(), now(), 0, true
        )
        RETURNING id
      )
      INSERT INTO citrus_order_inquiries (
        order_id, name, email, company, project_type, budget, description
      )
      SELECT id, ${name}, ${email}, ${company},
             ${projectType}, ${budget}, ${description}
      FROM new_order
    `;
  } catch (error) {
    console.error("Inquiry could not be recorded", error);
    return NextResponse.json({ code: "storage_unavailable" }, { status: 503 });
  }

  let notificationSent = false;
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (endpoint) {
    try {
      const url = new URL(endpoint);
      if (url.protocol !== "https:") throw new Error("HTTPS required");
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          publicCode,
          name,
          email,
          company,
          projectType,
          budget,
          description,
          source: "citrus-portfolio",
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      notificationSent = response.ok;
    } catch (error) {
      console.error("Inquiry saved, notification could not be sent", error);
    }
  }

  return NextResponse.json(
    { accepted: true, publicCode, notificationSent },
    { status: 201 },
  );
}
