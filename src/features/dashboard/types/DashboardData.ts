import type { ClassificationHistory, Project } from "../../../shared/models";

export interface DashboardSummary {
  totalProjects: number;
  activeProjects: number;
  totalMaterials: number;
  classifiedMaterials: number;
  validationErrors: number;
  projectsWithDrafts: number;
  completionPercentage: number;
}

export interface DashboardData {
  summary: DashboardSummary;
  attentionProjects: Project[];
  recentHistory: ClassificationHistory[];
}
