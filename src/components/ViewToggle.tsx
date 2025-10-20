import { LayoutGrid, Table } from "lucide-react";

interface ViewToggleProps {
  view: "grid" | "table";
  onViewChange: (view: "grid" | "table") => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2 glass rounded-xl p-1.5 border border-white/20 shadow-lg">
      <button
        onClick={() => onViewChange("grid")}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 focus-ring ${
          view === "grid"
            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
            : "text-gray-300 hover:bg-white/10 hover:text-white"
        }`}
        aria-label="Grid view"
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="text-sm font-bold">Cards</span>
      </button>
      <button
        onClick={() => onViewChange("table")}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 focus-ring ${
          view === "table"
            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
            : "text-gray-300 hover:bg-white/10 hover:text-white"
        }`}
        aria-label="Table view"
      >
        <Table className="w-4 h-4" />
        <span className="text-sm font-bold">Table</span>
      </button>
    </div>
  );
}
