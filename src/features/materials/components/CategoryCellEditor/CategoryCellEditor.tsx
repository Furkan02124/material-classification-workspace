import { useEffect, useRef } from "react";
import type { CustomCellEditorProps } from "ag-grid-react";
import type { Material, MaterialCategory } from "../../../../shared/models";
import "./CategoryCellEditor.css";

const categoryOptions: Array<{
  value: MaterialCategory;
  label: string;
}> = [
  {
    value: "mechanical",
    label: "Mechanical",
  },
  {
    value: "electrical",
    label: "Electrical",
  },
  {
    value: "automation",
    label: "Automation",
  },
  {
    value: "safety",
    label: "Safety",
  },
  {
    value: "other",
    label: "Other",
  },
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

  useEffect(() => {
    selectRef.current?.focus();
  }, []);

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>): void {
    const nextValue = event.target.value as MaterialCategory;

    onValueChange(nextValue);

    /*
     * Commit the value immediately after selection.
     * This makes both keyboard usage and E2E testing reliable.
     */
    stopEditing();
  }

  return (
    <select
      ref={selectRef}
      className="category-cell-editor"
      aria-label="Material category"
      data-testid="material-category-editor"
      value={value ?? ""}
      onChange={handleChange}
      onBlur={() => stopEditing()}
    >
      <option value="" disabled>
        Select category
      </option>

      {categoryOptions.map((category) => (
        <option key={category.value} value={category.value}>
          {category.label}
        </option>
      ))}
    </select>
  );
}
