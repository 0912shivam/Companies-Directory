import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import type { SortField, SortOrder } from "../types/company";

interface SortControlsProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
}

export function SortControls({
  sortField,
  sortOrder,
  onSortChange,
}: SortControlsProps) {
  const sortOptions: { label: string; field: SortField }[] = [
    { label: "Name", field: "name" },
    { label: "Founded Year", field: "founded_year" },
    { label: "Employees", field: "employee_count" },
  ];

  const handleFieldChange = (field: SortField) => {
    if (field === sortField) {
      onSortChange(field, sortOrder === "asc" ? "desc" : "asc");
    } else {
      onSortChange(field, "asc");
    }
  };

  return (
    <div className="flex items-center gap-4 mb-6 glass rounded-xl p-4 border border-white/20 fade-in">
      <div className="flex items-center gap-2 text-sm text-cyan-300">
        <div className="p-1.5 bg-cyan-500/20 rounded-lg">
          <ArrowUpDown className="w-4 h-4" />
        </div>
        <span className="font-bold">Sort by:</span>
      </div>
      <div className="flex gap-2">
        {sortOptions.map(({ label, field }) => (
          <button
            key={field}
            onClick={() => handleFieldChange(field)}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2 focus-ring ${
              sortField === field
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-105"
                : "glass-dark text-gray-300 border border-white/20 hover:bg-white/10 hover:text-white hover-lift"
            }`}
          >
            {label}
            {sortField === field && (
              <>
                {sortOrder === "asc" ? (
                  <ArrowUp className="w-4 h-4 animate-bounce" />
                ) : (
                  <ArrowDown className="w-4 h-4 animate-bounce" />
                )}
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
