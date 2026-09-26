import type { OrderProgress, PublicOrder } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Day 0: pending 0%; day 1: processing 1%; day 30+: capped at 95%.
 * Only a manual database value of 100 marks an order completed.
 */
export function getOrderProgress(
  order: Pick<PublicOrder, "startedAt" | "manualProgress">,
  now: Date = new Date(),
): OrderProgress {
  if (order.manualProgress === 100) {
    return { stage: "completed", percentage: 100 };
  }
  if (!order.startedAt) return { stage: "pending", percentage: 0 };

  const start = new Date(order.startedAt).getTime();
  if (!Number.isFinite(start)) return { stage: "pending", percentage: 0 };
  const elapsedDays = Math.floor((now.getTime() - start) / DAY_MS);
  if (elapsedDays < 1) return { stage: "pending", percentage: 0 };

  const percentage = Math.min(
    95,
    1 + Math.floor(((Math.min(elapsedDays, 30) - 1) * 94) / 29),
  );
  return { stage: "processing", percentage };
}
