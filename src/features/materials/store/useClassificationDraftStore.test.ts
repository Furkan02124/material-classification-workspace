import { beforeEach, describe, expect, it } from "vitest";
import type { Material } from "../../../shared/models";
import { useClassificationDraftStore } from "./useClassificationDraftStore";

const material: Material = {
  id: "MAT-001",
  projectId: "PRJ-001",
  materialNumber: "MAT-NO-001",
  description: "Industrial sensor",
  manufacturer: "Siemens",
  quantity: 2,
  unit: "pcs",
  status: "unclassified",
  category: null,
  comment: "",
  createdAt: "2026-07-01T08:00:00.000Z",
  updatedAt: "2026-07-01T08:00:00.000Z",
};

describe("useClassificationDraftStore", () => {
  beforeEach(() => {
    useClassificationDraftStore.getState().clearDraft();
  });

  it("initializes a project draft", () => {
    useClassificationDraftStore
      .getState()
      .initializeDraft("PRJ-001", [material]);

    const state = useClassificationDraftStore.getState();

    expect(state.projectId).toBe("PRJ-001");
    expect(state.materials).toHaveLength(1);
    expect(state.changedMaterialIds).toEqual([]);
    expect(state.revision).toBe(0);
  });

  it("updates a material and marks it as changed", () => {
    const store = useClassificationDraftStore.getState();

    store.initializeDraft("PRJ-001", [material]);

    useClassificationDraftStore.getState().updateMaterial("MAT-001", {
      category: "automation",
    });

    const state = useClassificationDraftStore.getState();

    expect(state.materials[0].category).toBe("automation");

    expect(state.materials[0].status).toBe("draft");

    expect(state.changedMaterialIds).toEqual(["MAT-001"]);

    expect(state.revision).toBe(1);
  });

  it("does not duplicate changed material IDs", () => {
    const store = useClassificationDraftStore.getState();

    store.initializeDraft("PRJ-001", [material]);

    store.updateMaterial("MAT-001", {
      category: "electrical",
    });

    useClassificationDraftStore.getState().updateMaterial("MAT-001", {
      comment: "Checked",
    });

    const state = useClassificationDraftStore.getState();

    expect(state.changedMaterialIds).toEqual(["MAT-001"]);

    expect(state.revision).toBe(2);
  });

  it("does not clear newer edits after an older save finishes", () => {
    const store = useClassificationDraftStore.getState();

    store.initializeDraft("PRJ-001", [material]);

    store.updateMaterial("MAT-001", {
      category: "safety",
    });

    const savedRevision = useClassificationDraftStore.getState().revision;

    useClassificationDraftStore.getState().updateMaterial("MAT-001", {
      comment: "Newer edit",
    });

    useClassificationDraftStore
      .getState()
      .markDraftSaved(savedRevision, "2026-07-28T10:00:00.000Z");

    const state = useClassificationDraftStore.getState();

    expect(state.changedMaterialIds).toContain("MAT-001");

    expect(state.lastSavedAt).toBe("2026-07-28T10:00:00.000Z");
  });

  it("clears changed IDs when the latest revision is saved", () => {
    const store = useClassificationDraftStore.getState();

    store.initializeDraft("PRJ-001", [material]);

    store.updateMaterial("MAT-001", {
      category: "mechanical",
    });

    const currentRevision = useClassificationDraftStore.getState().revision;

    useClassificationDraftStore
      .getState()
      .markDraftSaved(currentRevision, "2026-07-28T10:00:00.000Z");

    const state = useClassificationDraftStore.getState();

    expect(state.changedMaterialIds).toEqual([]);
    expect(state.lastSavedAt).not.toBeNull();
  });
});
