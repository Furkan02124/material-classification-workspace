export const en = {
  translation: {
    app: {
      name: "Material Classification Workspace",
    },

    navigation: {
      overview: "Overview",
      projects: "Projects",
      history: "History",
    },

    common: {
      retry: "Retry",
      genericError: "Something went wrong",
      clearFilters: "Clear filters",
      loading: "Loading...",
      viewAllProjects: "View all projects",
    },

    notFound: {
      title: "Page not found",
      description: "The requested page could not be found.",
      back: "Return to overview",
    },

    dashboard: {
      title: "Overview",
      description:
        "Monitor classification progress and continue work on active factory projects.",
      overviewLabel: "Classification overview",
      findProject: "Find a project",

      kpis: {
        totalProjects: "Total projects",
        activeProjects: "Active projects",
        classificationProgress: "Classification progress",
        validationErrors: "Validation errors",
        currentlyActive: "{{count}} currently active",
        openWork: "Open classification work",
        materialProgress: "{{classified}} of {{total}} materials",
        requireResolution: "Require resolution",
      },

      progress: {
        title: "Overall classification progress",
        description: "Progress across all available factory projects",
        classified: "Classified",
        remaining: "Remaining",
        totalMaterials: "Total materials",
        savedDraft_one: "{{count}} saved draft",
        savedDraft_other: "{{count}} saved drafts",
        validationError_one: "{{count}} validation error",
        validationError_other: "{{count}} validation errors",
      },

      attention: {
        title: "Projects requiring attention",
        description:
          "Continue drafts and resolve outstanding validation issues.",
        classificationProgress: "Classification progress",
        draftAvailable: "Draft available",
        continue: "Continue",
        noProjects: "No projects currently require attention.",
      },

      recent: {
        title: "Recent confirmations",
        description: "Latest completed classification activity",
        noEntries: "No classifications have been confirmed yet.",
        confirmed_one: "{{count}} material confirmed by {{name}}",
        confirmed_other: "{{count}} materials confirmed by {{name}}",
        viewHistory: "View classification history",
      },
    },

    states: {
      dashboardLoading: "Loading dashboard...",
      dashboardErrorTitle: "Dashboard could not be loaded",
      noProjectsTitle: "No projects available",
      noProjectsDescription:
        "Projects will appear here when they become available.",
    },

    projects: {
      title: "Projects",
      description:
        "Search for factory projects and open their material classification workspace.",

      filters: {
        searchLabel: "Search projects",
        searchPlaceholder: "Search by project name, ID, or factory",
        statusLabel: "Status",
        allStatuses: "All statuses",
        countryLabel: "Country",
        allCountries: "All countries",
      },

      statuses: {
        notStarted: "Not started",
        active: "Active",
        completed: "Completed",
        archived: "Archived",
      },

      table: {
        projectId: "Project ID",
        projectName: "Project name",
        factory: "Factory",
        country: "Country",
        status: "Status",
        progress: "Progress",
        errors: "Errors",
        lastUpdated: "Last updated",
      },

      states: {
        loading: "Loading projects...",
        errorTitle: "Projects could not be loaded",
        noProjectsTitle: "No projects available",
        noProjectsDescription:
          "There are currently no factory projects to display.",
        noMatchesTitle: "No matching projects",
        noMatchesDescription: "Try changing or clearing the current filters.",
      },

      resultCount_one: "{{count}} project found",
      resultCount_other: "{{count}} projects found",
    },
    materials: {
      categories: {
        mechanical: "Mechanical",
        electrical: "Electrical",
        automation: "Automation",
        safety: "Safety",
        other: "Other",
        notAssigned: "Not assigned",
      },

      statuses: {
        unclassified: "Unclassified",
        classified: "Classified",
        inReview: "In review",
        draft: "Draft",
        rejected: "Rejected",
      },

      table: {
        materialNumber: "Material number",
        description: "Description",
        manufacturer: "Manufacturer",
        quantity: "Quantity",
        unit: "Unit",
        category: "Category",
        status: "Status",
        comment: "Comment",
        validation: "Validation",
        lastUpdated: "Last updated",
        ready: "Ready",
      },

      validation: {
        categoryRequired: "Category is required.",
        quantityPositive: "Quantity must be greater than zero.",
        commentTooLong: "Comment cannot exceed 500 characters.",
        rejectionCommentRequired: "A rejection comment is required.",
      },
    },

    workspace: {
      title: "Material classification",
      description: "{{projectId}} · {{factory}}, {{country}}",
      statusLabel: "Classification status",

      states: {
        loading: "Loading material workspace...",
        errorTitle: "Workspace could not be loaded",
        fallbackError: "The workspace could not be loaded.",
        noMaterialsTitle: "No materials available",
        noMaterialsDescription:
          "This project does not contain any materials to classify.",
      },

      status: {
        material_one: "{{count}} material",
        material_other: "{{count}} materials",
        validationError_one: "{{count}} validation error",
        validationError_other: "{{count}} validation errors",
        unsavedChange_one: "{{count}} unsaved change",
        unsavedChange_other: "{{count}} unsaved changes",
        allSaved: "All changes saved",
        saving: "Saving…",
        saveFailed: "Save failed",
        lastSaved: "Last saved {{time}}",
      },

      actions: {
        back: "Back to projects",
        review: "Review changes",
        waitForSave: "Wait until the draft finishes saving.",
        resolveErrors: "Resolve all validation errors before review.",
      },
    },
    review: {
      title: "Review classification",
      description_one: "Review {{count}} material before confirmation.",
      description_other: "Review {{count}} materials before confirmation.",

      noProject: "No project was selected.",
      back: "Back to classification",
      confirm: "Confirm classification",
      confirming: "Confirming…",

      modal: {
        title: "Confirm classification",
        message_one:
          "You are about to confirm {{count}} material. Confirmed materials will become read-only and be added to classification history.",
        message_other:
          "You are about to confirm {{count}} materials. Confirmed materials will become read-only and be added to classification history.",
        confirm: "Confirm classification",
        cancel: "Cancel",
      },

      error: "The classification could not be confirmed.",
    },
    history: {
      title: "Classification history",
      description:
        "Review confirmed material classifications and export their results.",

      filters: {
        projectId: "Project ID",
        projectIdPlaceholder: "For example, PRJ-003",
        confirmedBy: "Confirmed by",
        confirmedByPlaceholder: "Search by user name",
      },

      table: {
        confirmedAt: "Confirmed at",
        projectId: "Project ID",
        projectName: "Project name",
        confirmedBy: "Confirmed by",
        materials: "Materials",
        exportFile: "Export file",
      },

      states: {
        loading: "Loading classification history...",
        errorTitle: "History could not be loaded",

        noHistoryTitle: "No classification history",
        noHistoryDescription: "Confirmed classifications will appear here.",

        noMatchesTitle: "No matching history",
        noMatchesDescription: "Try changing or clearing the current filters.",
      },

      resultCount_one: "{{count}} history entry",
      resultCount_other: "{{count}} history entries",

      export: {
        button: "Export XLSX",
        preparing: "Preparing export…",
        error: "The Excel file could not be created.",

        fileName: "classification-history",

        historyWorksheet: "Classification History",
        informationWorksheet: "Export Information",

        columns: {
          confirmedAt: "Confirmed At",
          projectId: "Project ID",
          projectName: "Project Name",
          confirmedBy: "Confirmed By",
          materialCount: "Material Count",
          exportFileName: "Export File Name",
        },

        metadata: {
          property: "Property",
          value: "Value",
          generatedAt: "Generated At",
          recordCount: "Number of Records",
          projectFilter: "Project ID Filter",
          userFilter: "Confirmed By Filter",
          all: "All",
        },
      },
    },
  },
} as const;
