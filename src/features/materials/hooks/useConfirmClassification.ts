import { useMutation, useQueryClient } from "@tanstack/react-query";
import { confirmClassification } from "../../../services/materialService";
import { materialQueryKeys } from "./useMaterialsQuery";
import { projectQueryKeys } from "../../projects/hooks/useProjectsQuery";
import { historyQueryKeys } from "../../history/hooks/useHistoryQuery";
import { dashboardQueryKeys } from "../../dashboard/hooks/useDashboardQuery";

export function useConfirmClassification(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmClassification,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: materialQueryKeys.byProject(projectId),
        }),

        queryClient.invalidateQueries({
          queryKey: projectQueryKeys.detail(projectId),
        }),

        queryClient.invalidateQueries({
          queryKey: projectQueryKeys.all,
        }),

        queryClient.invalidateQueries({
          queryKey: historyQueryKeys.all,
        }),

        queryClient.invalidateQueries({
          queryKey: dashboardQueryKeys.all,
        }),
      ]);
    },
  });
}
