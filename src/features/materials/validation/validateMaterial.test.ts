import { describe, expect, it } from "vitest";
import type { Material } from "../../../shared/models";
import { validateMaterial } from "./validateMaterial";

function createMaterial(changes: Partial<Material> = {}): Material {
  return {
    id: "MAT-001",
    projectId: "PRJ-001",
    materialNumber: "6ES7511-1AK02-0AB0",
    description: "SIMATIC controller",
    manufacturer: "Siemens",
    quantity: 4,
    unit: "pcs",
    status: "draft",
    category: "automation",
    comment: "",
    createdAt: "2026-07-01T08:00:00.000Z",
    updatedAt: "2026-07-01T08:00:00.000Z",
    ...changes,
  };
}

describe("validateMaterial", () => {
  it("accepts a valid material", () => {
    const result = validateMaterial(createMaterial());

    expect(result).toEqual({
      materialId: "MAT-001",
      errors: [],
      isValid: true,
    });
  });

  it("requires a category", () => {
    const result = validateMaterial(
      createMaterial({
        category: null,
      }),
    );

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("category-required");
  });

  it("requires a positive quantity", () => {
    const result = validateMaterial(
      createMaterial({
        quantity: 0,
      }),
    );

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("quantity-positive");
  });

  it("rejects comments longer than 500 characters", () => {
    const result = validateMaterial(
      createMaterial({
        comment: "a".repeat(501),
      }),
    );

    expect(result.errors).toContain("comment-too-long");
  });

  it("requires a comment for rejected materials", () => {
    const result = validateMaterial(
      createMaterial({
        status: "rejected",
        comment: "   ",
      }),
    );

    expect(result.errors).toContain("rejection-comment-required");
  });

  it("returns every applicable error", () => {
    const result = validateMaterial(
      createMaterial({
        category: null,
        quantity: -1,
        status: "rejected",
        comment: "",
      }),
    );

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual([
      "category-required",
      "quantity-positive",
      "rejection-comment-required",
    ]);
  });
});
