import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../../../services/dashboardService";

export const dashboardQueryKeys = {
  all: ["dashboard"] as const,
};

export function useDashboardQuery() {
  return useQuery({
    queryKey: dashboardQueryKeys.all,
    queryFn: getDashboard,
  });
}
