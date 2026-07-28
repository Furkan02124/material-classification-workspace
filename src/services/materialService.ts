import type { Material } from "../shared/models";

export interface GetMaterialsResponse {
  data: Material[];
  total: number;
}

export interface SaveDraftInput {
  projectId: string;
  materials: Material[];
}

export interface SaveDraftResponse {
  data: {
    savedMaterialIds: string[];
    savedAt: string;
  };
}

export interface ConfirmClassificationInput {
  projectId: string;
  materialIds: string[];
  confirmedBy: string;
}

export interface ConfirmClassificationResponse {
  data: {
    confirmedAt: string;
    confirmedMaterialIds: string[];
  };
}

export async function getProjectMaterials(
  projectId: string,
): Promise<GetMaterialsResponse> {
  const response = await fetch(`/api/projects/${projectId}/materials`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Project not found.");
    }
    throw new Error("Materials could not be loaded.");
  }

  return response.json() as Promise<GetMaterialsResponse>;
}

export async function saveMaterialDraft({
  projectId,
  materials,
}: SaveDraftInput): Promise<SaveDraftResponse> {
  const response = await fetch(`/api/projects/${projectId}/draft`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      materials,
    }),
  });

  if (!response.ok) {
    throw new Error("The draft could not be saved.");
  }

  return response.json() as Promise<SaveDraftResponse>;
}

export async function confirmClassification({
  projectId,
  materialIds,
  confirmedBy,
}: ConfirmClassificationInput): Promise<ConfirmClassificationResponse> {
  const response = await fetch(`/api/projects/${projectId}/confirm`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      materialIds,
      confirmedBy,
    }),
  });

  if (!response.ok) {
    throw new Error("The classification could not be confirmed.");
  }

  return response.json() as Promise<ConfirmClassificationResponse>;
}
