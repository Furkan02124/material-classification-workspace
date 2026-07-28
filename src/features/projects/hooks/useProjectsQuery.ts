import { useQuery } from "@tanstack/react-query";
import { getProjects, getProject } from "../../../services/projectService.ts";
import type { ProjectFilters } from "../types/ProjectFilters.ts";

export const projectQueryKeys = {
  all: ["projects"] as const,
  list: (filters: ProjectFilters) => ["projects", "list", filters] as const,
  detail: (projectId: string) => ["projects", "detail", projectId] as const,
};

export function useProjectsQuery(filters: ProjectFilters) {
  return useQuery({
    queryKey: projectQueryKeys.list(filters),
    queryFn: () => getProjects(filters),
  });
}

export function useProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: projectQueryKeys.detail(projectId ?? ""),
    queryFn: () => getProject(projectId!),
    enabled: Boolean(projectId),
  });
}
