export type ProjectStatus = "not-started" | "active" | "completed" | "archived";

export interface Project {
  id: string;
  name: string;
  factory: string;
  country: string;
  status: ProjectStatus;
  totalMaterials: number;
  classifiedMaterials: number;
  validationErrors: number;
  hasDraft: boolean;
  createdAt: string;
  updatedAt: string;
}
