import type { Material } from "../../../shared/models";

export type MaterialValidationError =
  | "category-required"
  | "quantity-positive"
  | "comment-too-long"
  | "rejection-comment-required";

export interface MaterialValidationResult {
  materialId: string;
  errors: MaterialValidationError[];
  isValid: boolean;
}

export function validateMaterial(material: Material): MaterialValidationResult {
  const errors: MaterialValidationError[] = [];

  if (!material.category) {
    errors.push("category-required");
  }

  if (material.quantity <= 0) {
    errors.push("quantity-positive");
  }

  if (material.comment.length > 500) {
    errors.push("comment-too-long");
  }

  if (material.status === "rejected" && material.comment.trim() === "") {
    errors.push("rejection-comment-required");
  }

  return {
    materialId: material.id,
    errors,
    isValid: errors.length === 0,
  };
}
