import { useQuery } from "@tanstack/react-query";
import { getProjectMaterials } from "../../../services/materialService";

export const materialQueryKeys = {
  all: ["materials"] as const,
  byProject: (projectId: string) =>
    ["materials", "project", projectId] as const,
};

export function useMaterialsQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: materialQueryKeys.byProject(projectId ?? ""),
    queryFn: () => getProjectMaterials(projectId!),
    enabled: Boolean(projectId),
  });
}
