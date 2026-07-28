import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { DashboardPage } from "../pages/DashboardPage";
import { HistoryPage } from "../pages/HistoryPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { WorkspacePage } from "../pages/WorkspacePage";
import { ReviewPage } from "../pages/ReviewPage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/history", element: <HistoryPage /> },
      { path: "/projects", element: <ProjectsPage /> },
      { path: "projects/:projectId/classify", element: <WorkspacePage /> },
      { path: "projects/:projectId/review", element: <ReviewPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
