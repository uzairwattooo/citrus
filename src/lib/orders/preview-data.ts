import type { PublicOrder } from "./types";

// The user confirmed 38 completed orders across approximately two years.
// Names and exact dates were not supplied. Four pharmacy projects are the
// confirmed lower bound of "four or five". Two each of the mentioned restaurant
// and installment categories are generic examples of the reported plural work.
// The remaining records are anonymous; no client names or dates are invented.
export const historicalOrders: PublicOrder[] = Array.from(
  { length: 38 },
  (_, index) => {
    const number = index + 1;
    const pharmacy = number <= 4;
    const installment = number >= 5 && number <= 6;
    const restaurant = number >= 7 && number <= 8;
    const shortNumber = String(number).padStart(2, "0");
    return {
      publicCode: `H-${String(number).padStart(3, "0")}`,
      title: pharmacy
        ? `Local pharmacy project ${shortNumber}`
        : installment
          ? `Installment systems project ${String(number - 4).padStart(2, "0")}`
          : restaurant
            ? `Restaurant project ${String(number - 6).padStart(2, "0")}`
            : `Completed order ${shortNumber}`,
      category: pharmacy
        ? "Pharmacy"
        : installment
          ? "Installments"
          : restaurant
            ? "Restaurants"
            : "Details pending",
      source: "history",
      startedAt: null,
      receivedAt: null,
      completedAt: null,
      manualProgress: 100,
      estimatedStart: false,
    };
  },
);

// Dates are transparent working estimates based on the user's 15–20 day range
// as of September 24, 2026. Replace with actual starts in the database.
export const currentProjects: PublicOrder[] = [
  {
    publicCode: "P-UNIVERSITY-LAB",
    title: "University lab project",
    category: "Project Delivery",
    source: "project",
    startedAt: "2026-09-04T12:00:00.000Z",
    receivedAt: null,
    completedAt: null,
    manualProgress: 0,
    estimatedStart: true,
  },
  {
    publicCode: "P-COMPUTER-LAB",
    title: "Computer lab project",
    category: "Project Delivery",
    source: "project",
    startedAt: "2026-09-06T12:00:00.000Z",
    receivedAt: null,
    completedAt: null,
    manualProgress: 0,
    estimatedStart: true,
  },
  {
    publicCode: "P-INSTALLMENTS",
    title: "Installment management system",
    category: "Business Systems",
    source: "project",
    startedAt: "2026-09-09T12:00:00.000Z",
    receivedAt: null,
    completedAt: null,
    manualProgress: 0,
    estimatedStart: true,
  },
  {
    publicCode: "P-ELECTRONICS-STOCK",
    title: "Electronics stock management system",
    category: "Business Systems",
    source: "project",
    startedAt: "2026-09-07T12:00:00.000Z",
    receivedAt: null,
    completedAt: null,
    manualProgress: 0,
    estimatedStart: true,
  },
];

export const previewOrders = [...currentProjects, ...historicalOrders];
