export type MaterialStatus =
  | "unclassified"
  | "classified"
  | "in-review"
  | "draft"
  | "rejected";

export type MaterialCategory =
  | "mechanical"
  | "electrical"
  | "automation"
  | "safety"
  | "other";

export interface Material {
  id: string;
  projectId: string;
  materialNumber: string;
  description: string;
  manufacturer: string;
  quantity: number;
  unit: string;
  status: MaterialStatus;
  category: MaterialCategory | null;
  comment: string;
  createdAt: string;
  updatedAt: string;
}
