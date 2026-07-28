import { useMemo } from "react";
import { IxButton, showMessage } from "@siemens/ix-react";
import { useNavigate, useParams } from "react-router-dom";
import { MaterialTable } from "../features/materials/components/MaterialTable/MaterialTable";
import { useConfirmClassification } from "../features/materials/hooks/useConfirmClassification";
import { useClassificationDraftStore } from "../features/materials/store/useClassificationDraftStore";
import { validateMaterial } from "../features/materials/validation/validateMaterial";
import { PageContainer } from "../shared/components/PageContainer/PageContainer";
import { PageHeader } from "../shared/components/PageHeader/PageHeader";
import { ErrorState } from "../shared/components/ErrorState/ErrorState";
import { useTranslation } from "react-i18next";
import "./ReviewPage.css";

const MOCK_CURRENT_USER = "Demo User";

export function ReviewPage() {
  const { t } = useTranslation();
  const { projectId } = useParams<{
    projectId: string;
  }>();

  const navigate = useNavigate();
  const materials = useClassificationDraftStore((state) => state.materials);
  const clearDraft = useClassificationDraftStore((state) => state.clearDraft);
  const confirmMutation = useConfirmClassification(projectId ?? "");

  const reviewMaterials = useMemo(
    () => materials.filter((material) => material.status !== "classified"),
    [materials],
  );

  const validationResults = useMemo(
    () => reviewMaterials.map(validateMaterial),
    [reviewMaterials],
  );

  const hasValidationErrors = validationResults.some(
    (result) => !result.isValid,
  );

  if (!projectId) {
    return (
      <PageContainer>
        <ErrorState message={t("review.noProject")} />
      </PageContainer>
    );
  }

  const currentProjectId = projectId;

  function handleConfirm(): void {
    confirmMutation.mutate(
      {
        projectId: currentProjectId,
        materialIds: reviewMaterials.map((material) => material.id),
        confirmedBy: MOCK_CURRENT_USER,
      },
      {
        onSuccess: () => {
          clearDraft();
          navigate("/history");
        },
      },
    );
  }

  async function openConfirmation(): Promise<void> {
    const listener = await showMessage.question(
      t("review.modal.title"),
      t("review.modal.message", {
        count: reviewMaterials.length,
      }),
      t("review.modal.confirm"),
      t("review.modal.cancel"),
    );

    listener.on(({ actionId }) => {
      if (actionId === "okay") {
        handleConfirm();
      }
    });
  }
  return (
    <PageContainer>
      <PageHeader
        title={t("review.title")}
        description={t("review.description", {
          count: reviewMaterials.length,
        })}
      />

      <MaterialTable
        materials={reviewMaterials}
        validationResults={validationResults}
        readOnly
        onMaterialChange={() => {}}
      />

      <div className="review-page-actions">
        <IxButton
          variant="secondary"
          onClick={() => navigate(`/projects/${currentProjectId}/classify`)}
        >
          {t("review.back")}
        </IxButton>

        <IxButton
          disabled={
            hasValidationErrors ||
            reviewMaterials.length === 0 ||
            confirmMutation.isPending
          }
          onClick={() => void openConfirmation()}
        >
          {confirmMutation.isPending
            ? t("review.confirming")
            : t("review.confirm")}
        </IxButton>
      </div>

      {confirmMutation.isError && (
        <ErrorState message={confirmMutation.error.message} />
      )}
    </PageContainer>
  );
}
