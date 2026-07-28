export interface HistoryFilters {
  projectId: string;
  confirmedBy: string;
}

export const defaultHistoryFilters: HistoryFilters = {
  projectId: "",
  confirmedBy: "",
};
