import { useParams, useNavigate } from "react-router-dom";
import { useProjectQuery } from "../features/projects/hooks/useProjectsQuery";
import { useMaterialsQuery } from "../features/materials/hooks/useMaterialsQuery";
import { MaterialTable } from "../features/materials/components/MaterialTable/MaterialTable";
import { EmptyState } from "../shared/components/EmptyState/EmptyState";
import { ErrorState } from "../shared/components/ErrorState/ErrorState";
import { LoadingState } from "../shared/components/LoadingState/LoadingState";
import { PageContainer } from "../shared/components/PageContainer/PageContainer";
import { PageHeader } from "../shared/components/PageHeader/PageHeader";
import { useEffect, useMemo } from "react";
import { useClassificationDraftStore } from "../features/materials/store/useClassificationDraftStore";
import { WorkspaceStatus } from "../features/materials/components/WorkspaceStatus/WorkspaceStatus";
import { useDraftAutosave } from "../features/materials/hooks/useDraftAutosave";
import { validateMaterial } from "../features/materials/validation/validateMaterial";
import { WorkspaceActions } from "../features/projects/components/WorkspaceActions/WorkspaceActions";
import { useTranslation } from "react-i18next";

export function WorkspacePage() {
  const { t } = useTranslation();
  const { projectId } = useParams<{
    projectId: string;
  }>();

  const projectQuery = useProjectQuery(projectId);
  const materialsQuery = useMaterialsQuery(projectId);
  const navigate = useNavigate();

  const draftMaterials = useClassificationDraftStore(
    (state) => state.materials,
  );
  const changedMaterialIds = useClassificationDraftStore(
    (state) => state.changedMaterialIds,
  );
  const initializeDraft = useClassificationDraftStore(
    (state) => state.initializeDraft,
  );
  const updateMaterial = useClassificationDraftStore(
    (state) => state.updateMaterial,
  );

  const autosave = useDraftAutosave();

  const validationResults = useMemo(
    () =>
      draftMaterials
        .filter((material) => material.status !== "classified")
        .map(validateMaterial),
    [draftMaterials],
  );

  const validationErrorCount = validationResults.reduce(
    (total, result) => total + result.errors.length,
    0,
  );

  const lastSavedAt = useClassificationDraftStore((state) => state.lastSavedAt);

  useEffect(() => {
    if (!projectId || !materialsQuery.data) {
      return;
    }

    initializeDraft(projectId, materialsQuery.data.data);
  }, [initializeDraft, materialsQuery.data, projectId]);

  const isPending = projectQuery.isPending || materialsQuery.isPending;
  const isError = projectQuery.isError || materialsQuery.isError;

  if (isPending) {
    return (
      <PageContainer>
        <LoadingState message={t("workspace.states.loading")} />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <ErrorState
          title={t("workspace.states.errorTitle")}
          message={
            projectQuery.error?.message ??
            materialsQuery.error?.message ??
            t("workspace.states.fallbackError")
          }
        />
      </PageContainer>
    );
  }

  const project = projectQuery.data.data;
  const projectMaterials = draftMaterials;
  const canReview =
    validationErrorCount === 0 &&
    changedMaterialIds.length === 0 &&
    !autosave.isSaving &&
    !autosave.isError &&
    projectMaterials.length > 0;
  return (
    <PageContainer>
      <PageHeader
        title={project.name}
        description={t("workspace.description", {
          projectId: project.id,
          factory: project.factory,
          country: project.country,
        })}
      />
      <WorkspaceStatus
        totalMaterials={projectMaterials.length}
        changedMaterials={changedMaterialIds.length}
        validationErrors={validationErrorCount}
        isSaving={autosave.isSaving}
        saveError={autosave.isError ? autosave.error!.message : null}
        lastSavedAt={lastSavedAt}
      />

      {projectMaterials.length === 0 ? (
        <EmptyState
          title={t("workspace.states.noMaterialsTitle")}
          description={t("workspace.states.noMaterialsDescription")}
        />
      ) : (
        <MaterialTable
          materials={projectMaterials}
          onMaterialChange={updateMaterial}
          validationResults={validationResults}
        />
      )}
      <WorkspaceActions
        canReview={canReview}
        isSaving={autosave.isSaving}
        validationErrorCount={validationErrorCount}
        onBack={() => navigate("/projects")}
        onReview={() => {
          if (!projectId) {
            return;
          }

          navigate(`/projects/${projectId}/review`);
        }}
      />
    </PageContainer>
  );
}
