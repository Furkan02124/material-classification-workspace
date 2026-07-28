import type { Project } from "../shared/models/Project";
import type { ProjectFilters } from "../features/projects/types/ProjectFilters";

export interface GetProjectsResponse {
  data: Project[];
  total: number;
}

export interface GetProjectResponse {
  data: Project;
}

export async function getProjects(
  filters: ProjectFilters,
): Promise<GetProjectsResponse> {
  const searchParams = new URLSearchParams();

  if (filters.search.trim()) {
    searchParams.set("q", filters.search.trim());
  }

  if (filters.status !== "all") {
    searchParams.set("status", filters.status);
  }

  if (filters.country !== "all") {
    searchParams.set("country", filters.country);
  }

  const queryString = searchParams.toString();
  const url = queryString ? `/api/projects?${queryString}` : "/api/projects";
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch projects: ${response.status} ${response.statusText}`,
    );
  }
  const data = await response.json();
  return data as Promise<GetProjectsResponse>;
}

export async function getProject(
  projectId: string,
): Promise<GetProjectResponse> {
  const response = await fetch(`/api/projects/${projectId}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Project not found.");
    }

    throw new Error("Project could not be loaded.");
  }

  return response.json() as Promise<GetProjectResponse>;
}
