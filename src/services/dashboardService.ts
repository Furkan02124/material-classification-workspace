import type { DashboardData } from "../features/dashboard/types/DashboardData";

export interface GetDashboardResponse {
  data: DashboardData;
}

export async function getDashboard(): Promise<GetDashboardResponse> {
  const response = await fetch("/api/dashboard");

  if (!response.ok) {
    throw new Error("Dashboard information could not be loaded.");
  }

  return response.json() as Promise<GetDashboardResponse>;
}
