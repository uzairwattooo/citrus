import postgres from "postgres";
import type { PublicOrder } from "./types";

type Sql = ReturnType<typeof postgres>;
const globalForOrders = globalThis as typeof globalThis & {
  citrusOrdersSql?: Sql;
};

export function getOrdersDb(): Sql | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalForOrders.citrusOrdersSql) {
    const host = new URL(url).hostname;
    const isSupabase =
      host.endsWith(".supabase.com") || host.endsWith(".supabase.co");
    globalForOrders.citrusOrdersSql = postgres(url, {
      // One connection per warm server instance keeps the Supabase pool small.
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
      ...(isSupabase ? { ssl: "require" as const } : {}),
    });
  }
  return globalForOrders.citrusOrdersSql;
}

function isConnectTimeout(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const failure = error as { code?: string; message?: string };
  return (
    failure.code === "CONNECT_TIMEOUT" ||
    failure.message?.includes("CONNECT_TIMEOUT") === true
  );
}

async function queryPublishedOrders(sql: Sql): Promise<PublicOrder[]> {
  const rows = await sql`
    SELECT public_code, public_title, category, source, started_at,
           received_at, completed_at, manual_progress, estimated_start
    FROM citrus_orders
    WHERE published = true
    ORDER BY (manual_progress = 100) ASC,
             COALESCE(started_at, received_at) DESC NULLS LAST,
             public_code ASC
    LIMIT 500
  `;
  return rows.map((row) => ({
    publicCode: String(row.public_code),
    title: String(row.public_title),
    category: String(row.category),
    source: row.source as PublicOrder["source"],
    startedAt: row.started_at ? new Date(row.started_at).toISOString() : null,
    receivedAt: row.received_at
      ? new Date(row.received_at).toISOString()
      : null,
    completedAt: row.completed_at
      ? new Date(row.completed_at).toISOString()
      : null,
    manualProgress: Number(row.manual_progress),
    estimatedStart: Boolean(row.estimated_start),
  }));
}

export async function loadPublishedOrders(): Promise<PublicOrder[]> {
  const sql = getOrdersDb();
  if (!sql) throw new Error("DATABASE_URL is missing");
  try {
    return await queryPublishedOrders(sql);
  } catch (error) {
    if (!isConnectTimeout(error)) throw error;

    // Serverless instances can resume with a stale TCP socket. Retry a read
    // once with a fresh client; never automatically retry an inquiry write.
    if (globalForOrders.citrusOrdersSql === sql) {
      globalForOrders.citrusOrdersSql = undefined;
      void sql.end({ timeout: 1 }).catch(() => {});
    }
    const replacement = getOrdersDb();
    if (!replacement) throw error;
    return queryPublishedOrders(replacement);
  }
}
