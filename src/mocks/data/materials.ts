import type { Material } from "../../shared/models";

type MaterialTemplate = {
  materialNumber: string;
  description: string;
  manufacturer: string;
  unit: string;
  category: NonNullable<Material["category"]>;
  comment: string;
};

type ProjectMaterialConfig = {
  projectId: string;
  total: number;
  classified: number;
  draft: number;
  startDate: string;
  updatedDate: string;
};

const materialTemplates: MaterialTemplate[] = [
  {
    materialNumber: "6ES7511-1AK02-0AB0",
    description: "SIMATIC S7-1500 CPU",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "automation",
    comment: "Main PLC controller verified against the latest BOM revision",
  },
  {
    materialNumber: "3SU1050-1HB20-0AA0",
    description: "Emergency stop pushbutton",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "safety",
    comment: "Emergency stop device for the operator control station",
  },
  {
    materialNumber: "6SL3210-1KE18-8UF1",
    description: "SINAMICS V20 frequency converter",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "automation",
    comment: "Variable-speed motor control unit",
  },
  {
    materialNumber: "6ES7134-6GD01-0BA1",
    description: "SIMATIC ET 200SP analog input module",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "automation",
    comment: "Remote input module confirmed by electrical engineering",
  },
  {
    materialNumber: "6ES7193-6BP00-0BA0",
    description: "SIMATIC ET 200SP base unit",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "automation",
    comment: "Base unit for distributed I/O assembly",
  },
  {
    materialNumber: "3SK1111-1AB30",
    description: "SIRIUS safety relay",
    manufacturer: "Siemens",
    unit: "pcs",
    category: "safety",
    comment: "Safety relay used in the emergency shutdown circuit",
  },
  {
    materialNumber: "2961105",
    description: "PLC interface relay module",
    manufacturer: "Phoenix Contact",
    unit: "pcs",
    category: "automation",
    comment: "Interface relay between PLC outputs and field equipment",
  },
  {
    materialNumber: "750-8212",
    description: "PFC200 industrial controller",
    manufacturer: "WAGO",
    unit: "pcs",
    category: "automation",
    comment: "Controller documentation verified against supplier data",
  },
  {
    materialNumber: "X20CP1586",
    description: "Industrial automation controller",
    manufacturer: "B&R",
    unit: "pcs",
    category: "automation",
    comment: "Controller for the local machine automation system",
  },
  {
    materialNumber: "PNOZ-X3",
    description: "Emergency stop safety relay",
    manufacturer: "Pilz",
    unit: "pcs",
    category: "safety",
    comment: "Safety circuit component requiring periodic inspection",
  },
  {
    materialNumber: "C2000-RES",
    description: "Safety light curtain receiver",
    manufacturer: "SICK",
    unit: "pcs",
    category: "safety",
    comment: "Personnel protection device for the robotic work cell",
  },
  {
    materialNumber: "FS-N11N",
    description: "Digital fiber optic sensor amplifier",
    manufacturer: "Keyence",
    unit: "pcs",
    category: "automation",
    comment: "Sensor amplifier for component-presence detection",
  },
  {
    materialNumber: "BES-M12MI",
    description: "Inductive proximity sensor",
    manufacturer: "Balluff",
    unit: "pcs",
    category: "automation",
    comment: "Position sensor used on the conveyor assembly",
  },
  {
    materialNumber: "SMC-SY3000",
    description: "Pneumatic solenoid valve manifold",
    manufacturer: "SMC",
    unit: "set",
    category: "automation",
    comment: "Valve manifold controlled through the PLC system",
  },
  {
    materialNumber: "FESTO-VUVG",
    description: "Compact solenoid valve",
    manufacturer: "Festo",
    unit: "pcs",
    category: "automation",
    comment: "Pneumatic actuator control valve",
  },
  {
    materialNumber: "CBL-4X2.5",
    description: "Industrial power cable 4 x 2.5 mm²",
    manufacturer: "Lapp",
    unit: "m",
    category: "automation",
    comment: "Power cable specification verified against wiring diagram",
  },
  {
    materialNumber: "ETHER-CAT6A",
    description: "Shielded industrial Ethernet cable",
    manufacturer: "Helukabel",
    unit: "m",
    category: "automation",
    comment: "Industrial communication cable for field network",
  },
  {
    materialNumber: "MURR-M12-5P",
    description: "M12 five-pin sensor connector",
    manufacturer: "Murrelektronik",
    unit: "pcs",
    category: "automation",
    comment: "Field connector for sensor and actuator wiring",
  },
  {
    materialNumber: "RITTAL-AE",
    description: "Industrial control enclosure",
    manufacturer: "Rittal",
    unit: "pcs",
    category: "safety",
    comment: "Enclosure protects electrical control components",
  },
  {
    materialNumber: "ABB-S201-C16",
    description: "Miniature circuit breaker 16 A",
    manufacturer: "ABB",
    unit: "pcs",
    category: "safety",
    comment: "Branch circuit protection component",
  },
  {
    materialNumber: "SCHN-LC1D",
    description: "Three-pole motor contactor",
    manufacturer: "Schneider Electric",
    unit: "pcs",
    category: "automation",
    comment: "Motor switching component for control cabinet",
  },
  {
    materialNumber: "EATON-PKZM0",
    description: "Motor protection circuit breaker",
    manufacturer: "Eaton",
    unit: "pcs",
    category: "safety",
    comment: "Motor overload and short-circuit protection",
  },
  {
    materialNumber: "IFM-IGT200",
    description: "Inductive proximity switch",
    manufacturer: "ifm",
    unit: "pcs",
    category: "automation",
    comment: "Machine position feedback sensor",
  },
  {
    materialNumber: "PEPPERL-NBB",
    description: "Inductive sensor M18",
    manufacturer: "Pepperl+Fuchs",
    unit: "pcs",
    category: "automation",
    comment: "Non-contact sensor for metallic target detection",
  },
];

const projectConfigurations: ProjectMaterialConfig[] = [
  {
    projectId: "PRJ-001",
    total: 120,
    classified: 78,
    draft: 39,
    startDate: "2026-06-02T08:00:00.000Z",
    updatedDate: "2026-07-27T14:30:00.000Z",
  },
  {
    projectId: "PRJ-002",
    total: 86,
    classified: 0,
    draft: 0,
    startDate: "2026-07-10T09:20:00.000Z",
    updatedDate: "2026-07-20T11:00:00.000Z",
  },
  {
    projectId: "PRJ-003",
    total: 64,
    classified: 64,
    draft: 0,
    startDate: "2026-04-13T07:45:00.000Z",
    updatedDate: "2026-07-18T16:20:00.000Z",
  },
  {
    projectId: "PRJ-004",
    total: 142,
    classified: 119,
    draft: 21,
    startDate: "2026-05-21T08:30:00.000Z",
    updatedDate: "2026-07-28T07:45:00.000Z",
  },
  {
    projectId: "PRJ-005",
    total: 87,
    classified: 87,
    draft: 0,
    startDate: "2026-05-29T10:00:00.000Z",
    updatedDate: "2026-07-27T15:10:00.000Z",
  },
  {
    projectId: "PRJ-006",
    total: 54,
    classified: 39,
    draft: 11,
    startDate: "2026-06-19T06:50:00.000Z",
    updatedDate: "2026-07-26T13:25:00.000Z",
  },
  {
    projectId: "PRJ-007",
    total: 133,
    classified: 133,
    draft: 0,
    startDate: "2026-03-05T07:20:00.000Z",
    updatedDate: "2026-07-11T12:40:00.000Z",
  },
  {
    projectId: "PRJ-008",
    total: 96,
    classified: 52,
    draft: 39,
    startDate: "2026-06-25T11:10:00.000Z",
    updatedDate: "2026-07-28T08:15:00.000Z",
  },
  {
    projectId: "PRJ-009",
    total: 74,
    classified: 68,
    draft: 5,
    startDate: "2026-05-15T09:00:00.000Z",
    updatedDate: "2026-07-27T16:35:00.000Z",
  },
  {
    projectId: "PRJ-010",
    total: 520,
    classified: 391,
    draft: 117,
    startDate: "2026-04-22T07:30:00.000Z",
    updatedDate: "2026-07-28T09:00:00.000Z",
  },
  {
    projectId: "PRJ-011",
    total: 48,
    classified: 48,
    draft: 0,
    startDate: "2026-02-17T08:15:00.000Z",
    updatedDate: "2026-06-29T14:20:00.000Z",
  },
  {
    projectId: "PRJ-012",
    total: 71,
    classified: 0,
    draft: 0,
    startDate: "2026-07-22T10:45:00.000Z",
    updatedDate: "2026-07-22T10:45:00.000Z",
  },
];

function getMaterialStatus(
  index: number,
  config: ProjectMaterialConfig,
): Material["status"] {
  if (index < config.classified) {
    return "classified";
  }

  if (index < config.classified + config.draft) {
    return "draft";
  }

  return "unclassified";
}

function getMaterialCategory(
  status: Material["status"],
  template: MaterialTemplate,
): Material["category"] {
  if (status === "unclassified") {
    return null;
  }

  return template.category;
}

function getMaterialComment(
  status: Material["status"],
  template: MaterialTemplate,
  index: number,
): string {
  if (status === "unclassified") {
    return "";
  }

  if (status === "draft") {
    const draftComments = [
      "Supplier documentation is pending final verification",
      "Requires final review by the responsible material engineer",
      "Classification selected from preliminary engineering data",
      "Awaiting confirmation against the latest drawing revision",
      "Material family must be confirmed before project review",
    ];

    return draftComments[index % draftComments.length];
  }

  return template.comment;
}

function createProjectMaterials(
  config: ProjectMaterialConfig,
  projectIndex: number,
): Material[] {
  return Array.from({ length: config.total }, (_, index) => {
    const template =
      materialTemplates[(index + projectIndex * 3) % materialTemplates.length];

    const status = getMaterialStatus(index, config);
    const numericId = projectIndex * 1000 + index + 1;
    const sequence = String(index + 1).padStart(4, "0");

    return {
      id: `MAT-${String(numericId).padStart(5, "0")}`,
      projectId: config.projectId,
      materialNumber: `${template.materialNumber}-${sequence}`,
      description: template.description,
      manufacturer: template.manufacturer,
      quantity:
        template.unit === "m"
          ? 25 + ((index * 25) % 500)
          : 1 + ((index * 7) % 40),
      unit: template.unit,
      status,
      category: getMaterialCategory(status, template),
      comment: getMaterialComment(status, template, index),
      createdAt: config.startDate,
      updatedAt:
        status === "unclassified" ? config.startDate : config.updatedDate,
    };
  });
}

export const materials: Material[] = projectConfigurations.flatMap(
  (configuration, projectIndex) =>
    createProjectMaterials(configuration, projectIndex),
);
