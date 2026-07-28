import { delay, http, HttpResponse } from "msw";
import { projects } from "./data/projects";
import { materials } from "./data/materials";
import { classificationHistory } from "./data/history";
import type { ProjectStatus, Material } from "../shared/models";

const validProjectStatuses: ProjectStatus[] = [
  "not-started",
  "active",
  "completed",
  "archived",
];

interface SaveDraftRequest {
  materials: Material[];
}

interface ConfirmClassificationRequest {
  materialIds: string[];
  confirmedBy: string;
}

function isProjectStatus(value: string): value is ProjectStatus {
  return validProjectStatuses.includes(value as ProjectStatus);
}

export const handlers = [
  http.get("/api/projects", async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);

    const search = url.searchParams.get("q")?.trim().toLowerCase();
    const status = url.searchParams.get("status");
    const country = url.searchParams.get("country");

    let filteredProjects = [...projects];

    if (search) {
      filteredProjects = filteredProjects.filter((project) => {
        return (
          project.id.toLowerCase().includes(search) ||
          project.name.toLowerCase().includes(search) ||
          project.factory.toLowerCase().includes(search)
        );
      });
    }

    if (status && isProjectStatus(status)) {
      filteredProjects = filteredProjects.filter(
        (project) => project.status === status,
      );
    }

    if (country) {
      filteredProjects = filteredProjects.filter(
        (project) => project.country === country,
      );
    }

    return HttpResponse.json({
      data: filteredProjects,
      total: filteredProjects.length,
    });
  }),

  http.get("/api/projects/:projectId", async ({ params }) => {
    await delay(400);

    const projectId = String(params.projectId);
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
      return HttpResponse.json(
        {
          message: "Project not found.",
        },
        {
          status: 404,
        },
      );
    }

    return HttpResponse.json({
      data: project,
    });
  }),

  http.get("/api/projects/:projectId/materials", async ({ params }) => {
    await delay(600);

    const projectId = String(params.projectId);
    const projectExists = projects.some((project) => project.id === projectId);

    if (!projectExists) {
      return HttpResponse.json(
        {
          message: "Project not found.",
        },
        {
          status: 404,
        },
      );
    }

    const projectMaterials = materials.filter(
      (material) => material.projectId === projectId,
    );

    return HttpResponse.json({
      data: projectMaterials,
      total: projectMaterials.length,
    });
  }),

  http.post("/api/projects/:projectId/draft", async ({ params, request }) => {
    await delay(700);

    const projectId = String(params.projectId);

    const project = projects.find((item) => item.id === projectId);

    if (!project) {
      return HttpResponse.json(
        {
          message: "Project not found.",
        },
        {
          status: 404,
        },
      );
    }

    const body = (await request.json()) as SaveDraftRequest;

    if (!Array.isArray(body.materials)) {
      return HttpResponse.json(
        {
          message: "Invalid draft payload.",
        },
        {
          status: 400,
        },
      );
    }

    const savedAt = new Date().toISOString();

    body.materials.forEach((updatedMaterial) => {
      const existingMaterial = materials.find(
        (material) =>
          material.id === updatedMaterial.id &&
          material.projectId === projectId,
      );

      if (!existingMaterial) {
        return;
      }

      Object.assign(existingMaterial, {
        ...updatedMaterial,
        status: "draft",
        updatedAt: savedAt,
      });
    });

    project.hasDraft = true;
    project.updatedAt = savedAt;

    return HttpResponse.json({
      data: {
        savedMaterialIds: body.materials.map((material) => material.id),
        savedAt,
      },
    });
  }),

  http.post("/api/projects/:projectId/confirm", async ({ params, request }) => {
    await delay(700);

    const projectId = String(params.projectId);
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
      return HttpResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
    }

    const body = (await request.json()) as ConfirmClassificationRequest;
    const selectedMaterials = materials.filter(
      (material) =>
        material.projectId === projectId &&
        body.materialIds.includes(material.id),
    );

    if (selectedMaterials.length === 0) {
      return HttpResponse.json(
        { message: "No materials were selected." },
        { status: 400 },
      );
    }

    const invalidMaterial = selectedMaterials.find(
      (material) => !material.category,
    );

    if (invalidMaterial) {
      return HttpResponse.json(
        {
          message: "All selected materials require a category.",
        },
        { status: 400 },
      );
    }

    const confirmedAt = new Date().toISOString();

    selectedMaterials.forEach((material) => {
      material.status = "classified";
      material.updatedAt = confirmedAt;
    });

    project.classifiedMaterials = materials.filter(
      (material) =>
        material.projectId === projectId && material.status === "classified",
    ).length;

    project.hasDraft = false;
    project.updatedAt = confirmedAt;

    const historyEntry = {
      id: `HIST-${Date.now()}`,
      projectId,
      projectName: project.name,
      confirmedBy: body.confirmedBy,
      confirmedAt,
      materialCount: selectedMaterials.length,
      exportFileName: `${projectId}-classification.xlsx`,
    };

    classificationHistory.unshift(historyEntry);

    return HttpResponse.json({
      data: {
        confirmedAt,
        confirmedMaterialIds: selectedMaterials.map((material) => material.id),
        historyEntry,
      },
    });
  }),

  http.get("/api/history", async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const projectId = url.searchParams.get("projectId")?.trim().toLowerCase();
    const confirmedBy = url.searchParams
      .get("confirmedBy")
      ?.trim()
      .toLowerCase();

    let filteredHistory = [...classificationHistory];

    if (projectId) {
      filteredHistory = filteredHistory.filter((entry) =>
        entry.projectId.toLowerCase().includes(projectId),
      );
    }

    if (confirmedBy) {
      filteredHistory = filteredHistory.filter((entry) =>
        entry.confirmedBy.toLowerCase().includes(confirmedBy),
      );
    }

    filteredHistory.sort(
      (firstEntry, secondEntry) =>
        new Date(secondEntry.confirmedAt).getTime() -
        new Date(firstEntry.confirmedAt).getTime(),
    );

    return HttpResponse.json({
      data: filteredHistory,
      total: filteredHistory.length,
    });
  }),

  http.get("/api/dashboard", async () => {
    await delay(500);
    const totalProjects = projects.length;
    const activeProjects = projects.filter(
      (project) => project.status === "active",
    ).length;

    const totalMaterials = projects.reduce(
      (total, project) => total + project.totalMaterials,
      0,
    );

    const classifiedMaterials = projects.reduce(
      (total, project) => total + project.classifiedMaterials,
      0,
    );

    const validationErrors = projects.reduce(
      (total, project) => total + project.validationErrors,
      0,
    );

    const projectsWithDrafts = projects.filter(
      (project) => project.hasDraft,
    ).length;

    const completionPercentage =
      totalMaterials === 0
        ? 0
        : Math.round((classifiedMaterials / totalMaterials) * 100);

    const attentionProjects = projects
      .filter(
        (project) =>
          project.validationErrors > 0 ||
          project.hasDraft ||
          project.status === "active",
      )
      .sort((firstProject, secondProject) => {
        if (firstProject.validationErrors !== secondProject.validationErrors) {
          return secondProject.validationErrors - firstProject.validationErrors;
        }

        return (
          new Date(secondProject.updatedAt).getTime() -
          new Date(firstProject.updatedAt).getTime()
        );
      })
      .slice(0, 5);

    const recentHistory = [...classificationHistory]
      .sort(
        (firstEntry, secondEntry) =>
          new Date(secondEntry.confirmedAt).getTime() -
          new Date(firstEntry.confirmedAt).getTime(),
      )
      .slice(0, 5);

    return HttpResponse.json({
      data: {
        summary: {
          totalProjects,
          activeProjects,
          totalMaterials,
          classifiedMaterials,
          validationErrors,
          projectsWithDrafts,
          completionPercentage,
        },
        attentionProjects,
        recentHistory,
      },
    });
  }),
];
