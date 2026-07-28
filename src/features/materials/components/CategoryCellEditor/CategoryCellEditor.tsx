import { useEffect, useRef } from "react";
import type { CustomCellEditorProps } from "ag-grid-react";
import type { Material, MaterialCategory } from "../../../../shared/models";
import { useTranslation } from "react-i18next";
import "./CategoryCellEditor.css";

const categoryOptions: MaterialCategory[] = [
  "mechanical",
  "electrical",
  "automation",
  "safety",
  "other",
];

type CategoryCellEditorProps = CustomCellEditorProps<
  Material,
  MaterialCategory | null
>;

export function CategoryCellEditor({
  value,
  onValueChange,
  stopEditing,
}: CategoryCellEditorProps) {
  const selectRef = useRef<HTMLSelectElement>(null);
  const { t } = useTranslation();

  const labels: Record<MaterialCategory, string> = {
    mechanical: t("materials.categories.mechanical"),
    electrical: t("materials.categories.electrical"),
    automation: t("materials.categories.automation"),
    safety: t("materials.categories.safety"),
    other: t("materials.categories.other"),
  };

  useEffect(() => {
    selectRef.current?.focus();
  }, []);

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>): void {
    const nextValue = event.target.value as MaterialCategory;

    onValueChange(nextValue);

    stopEditing();
  }

  return (
    <select
      ref={selectRef}
      className="category-cell-editor"
      aria-label={t("materials.table.category")}
      data-testid="material-category-editor"
      value={value ?? ""}
      onChange={handleChange}
      onBlur={() => stopEditing()}
    >
      <option value="" disabled>
        {t("materials.categories.notAssigned")}
      </option>

      {categoryOptions.map((category) => (
        <option key={category} value={category}>
          {labels[category]}
        </option>
      ))}
    </select>
  );
}
