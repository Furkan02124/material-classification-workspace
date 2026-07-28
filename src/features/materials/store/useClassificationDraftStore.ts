import { create } from "zustand";
import type { Material } from "../../../shared/models";

interface ClassificationDraftState {
  projectId: string | null;
  materials: Material[];
  changedMaterialIds: string[];
  revision: number;
  lastSavedAt: string | null;

  initializeDraft: (projectId: string, materials: Material[]) => void;

  updateMaterial: (materialId: string, changes: Partial<Material>) => void;

  markDraftSaved: (savedRevision: number, savedAt: string) => void;

  clearDraft: () => void;
}

export const useClassificationDraftStore = create<ClassificationDraftState>(
  (set) => ({
    projectId: null,
    materials: [],
    changedMaterialIds: [],
    revision: 0,
    lastSavedAt: null,

    initializeDraft: (projectId, materials) => {
      set((state) => {
        if (state.projectId === projectId && state.materials.length > 0) {
          return state;
        }

        return {
          projectId,
          materials: materials.map((material) => ({
            ...material,
          })),
          changedMaterialIds: [],
          revision: 0,
          lastSavedAt: null,
        };
      });
    },

    updateMaterial: (materialId, changes) => {
      set((state) => ({
        materials: state.materials.map((material) =>
          material.id === materialId
            ? {
                ...material,
                ...changes,
                status: "draft",
                updatedAt: new Date().toISOString(),
              }
            : material,
        ),

        changedMaterialIds: state.changedMaterialIds.includes(materialId)
          ? state.changedMaterialIds
          : [...state.changedMaterialIds, materialId],

        revision: state.revision + 1,
      }));
    },

    markDraftSaved: (savedRevision, savedAt) => {
      set((state) => {
        /*
         * If another edit happened while the request was running,
         * do not clear the dirty rows. A new autosave will follow.
         */
        if (state.revision !== savedRevision) {
          return {
            lastSavedAt: savedAt,
          };
        }

        return {
          changedMaterialIds: [],
          lastSavedAt: savedAt,
        };
      });
    },

    clearDraft: () => {
      set({
        projectId: null,
        materials: [],
        changedMaterialIds: [],
        revision: 0,
        lastSavedAt: null,
      });
    },
  }),
);
