import type { ClassificationHistory } from "../shared/models";
import type { HistoryFilters } from "../features/history/types/HistoryFilters";

export interface GetHistoryResponse {
  data: ClassificationHistory[];
  total: number;
}

export async function getClassificationHistory(
  filters: HistoryFilters,
): Promise<GetHistoryResponse> {
  const searchParams = new URLSearchParams();

  if (filters.projectId.trim()) {
    searchParams.set("projectId", filters.projectId.trim());
  }

  if (filters.confirmedBy.trim()) {
    searchParams.set("confirmedBy", filters.confirmedBy.trim());
  }

  const queryString = searchParams.toString();
  const url = queryString ? `/api/history?${queryString}` : "/api/history";
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Classification history could not be loaded.");
  }

  return response.json() as Promise<GetHistoryResponse>;
}
