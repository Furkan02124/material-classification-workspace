import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { saveMaterialDraft } from "../../../services/materialService";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import { useClassificationDraftStore } from "../store/useClassificationDraftStore";

export function useDraftAutosave() {
  const projectId = useClassificationDraftStore((state) => state.projectId);
  const revision = useClassificationDraftStore((state) => state.revision);
  const debouncedRevision = useDebouncedValue(revision, 1000);
  const lastAttemptedRevision = useRef<number>(0);
  const { mutate, isPending, isError, error, reset } = useMutation({
    mutationFn: saveMaterialDraft,
    retry: 1,
  });

  useEffect(() => {
    if (!projectId) {
      return;
    }

    if (debouncedRevision === 0) {
      return;
    }

    if (debouncedRevision !== revision) {
      return;
    }

    if (lastAttemptedRevision.current === revision) {
      return;
    }

    const state = useClassificationDraftStore.getState();

    if (state.changedMaterialIds.length === 0) {
      return;
    }

    const changedIds = new Set(state.changedMaterialIds);

    const changedMaterials = state.materials.filter((material) =>
      changedIds.has(material.id),
    );

    const revisionBeingSaved = revision;

    lastAttemptedRevision.current = revisionBeingSaved;

    reset();

    mutate(
      {
        projectId,
        materials: changedMaterials,
      },
      {
        onSuccess: (response) => {
          useClassificationDraftStore
            .getState()
            .markDraftSaved(revisionBeingSaved, response.data.savedAt);
        },

        onError: () => {
          lastAttemptedRevision.current = 0;
        },
      },
    );
  }, [debouncedRevision, mutate, projectId, reset, revision]);

  return {
    isSaving: isPending,
    isError,
    error,
  };
}
