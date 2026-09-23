import { NextResponse } from "next/server";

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
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint)
    return NextResponse.json({ code: "not_configured" }, { status: 503 });
  let url: URL;
  try {
    url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return NextResponse.json({ code: "not_configured" }, { status: 503 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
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
    if (!response.ok)
      return NextResponse.json({ code: "delivery_failed" }, { status: 502 });
    return NextResponse.json({ delivered: true });
  } catch {
    return NextResponse.json({ code: "delivery_failed" }, { status: 502 });
  }
}
