import type { ProjectStatus } from "../../../shared/models";

export interface ProjectFilters {
  search: string;
  status: ProjectStatus | "all";
  country: string;
}

export const defaultProjectFilters: ProjectFilters = {
  search: "",
  status: "all",
  country: "all",
};
