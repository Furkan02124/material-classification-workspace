import { IxButton } from "@siemens/ix-react";
import { useNavigate } from "react-router-dom";
import { AttentionProjects } from "../features/dashboard/components/AttentionProjects/AttentionProjects";
import { ClassificationProgress } from "../features/dashboard/components/ClassificationProgress/ClassificationProgress";
import { DashboardKpis } from "../features/dashboard/components/DashboardKpis/DashboardKpis";
import { RecentActivity } from "../features/dashboard/components/RecentActivity/RecentActivity";
import { useDashboardQuery } from "../features/dashboard/hooks/useDashboardQuery";
import { EmptyState } from "../shared/components/EmptyState/EmptyState";
import { ErrorState } from "../shared/components/ErrorState/ErrorState";
import { LoadingState } from "../shared/components/LoadingState/LoadingState";
import { PageContainer } from "../shared/components/PageContainer/PageContainer";
import { PageHeader } from "../shared/components/PageHeader/PageHeader";
import { useTranslation } from "react-i18next";
import "./DashboardPage.css";

export function DashboardPage() {
  const navigate = useNavigate();
  const dashboardQuery = useDashboardQuery();
  const { t } = useTranslation();

  return (
    <PageContainer>
      <div className="dashboard">
        <PageHeader
          title={t("dashboard.title")}
          description={t("dashboard.description")}
          actions={
            <IxButton onClick={() => navigate("/projects")}>
              {t("dashboard.findProject")}
            </IxButton>
          }
        />

        {dashboardQuery.isPending && (
          <LoadingState message={t("states.dashboardLoading")} />
        )}

        {dashboardQuery.isError && (
          <ErrorState
            title={t("states.dashboardErrorTitle")}
            message={dashboardQuery.error.message}
            onRetry={() => void dashboardQuery.refetch()}
          />
        )}

        {dashboardQuery.isSuccess &&
          dashboardQuery.data.data.summary.totalProjects === 0 && (
            <EmptyState
              title={t("states.noProjectsTitle")}
              description={t("states.noProjectsDescription")}
            />
          )}

        {dashboardQuery.isSuccess &&
          dashboardQuery.data.data.summary.totalProjects > 0 && (
            <>
              <DashboardKpis summary={dashboardQuery.data.data.summary} />

              <div className="dashboard-overview-grid">
                <ClassificationProgress
                  summary={dashboardQuery.data.data.summary}
                />

                <RecentActivity
                  entries={dashboardQuery.data.data.recentHistory}
                />
              </div>

              <AttentionProjects
                projects={dashboardQuery.data.data.attentionProjects}
              />
            </>
          )}
      </div>
    </PageContainer>
  );
}
