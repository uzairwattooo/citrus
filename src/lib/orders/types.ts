export type PublicOrder = {
  publicCode: string;
  title: string;
  category: string;
  source: "history" | "project" | "inquiry";
  startedAt: string | null;
  receivedAt: string | null;
  completedAt: string | null;
  manualProgress: number;
  estimatedStart: boolean;
};

export type OrderStage = "pending" | "processing" | "completed";

export type OrderProgress = { stage: OrderStage; percentage: number };
