import { useQuery } from "@tanstack/react-query";
import { getClassificationHistory } from "../../../services/historyService";
import type { HistoryFilters } from "../types/HistoryFilters";

export const historyQueryKeys = {
  all: ["classification-history"] as const,
  list: (filters: HistoryFilters) =>
    ["classification-history", "list", filters] as const,
};

export function useHistoryQuery(filters: HistoryFilters) {
  return useQuery({
    queryKey: historyQueryKeys.list(filters),
    queryFn: () => getClassificationHistory(filters),
  });
}
