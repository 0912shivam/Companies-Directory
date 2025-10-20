import { Search, Filter, X } from "lucide-react";
import { useState, useEffect } from "react";
import type { CompanyFilters } from "../types/company";

interface FilterBarProps {
  filters: CompanyFilters;
  industries: string[];
  onFilterChange: (filters: CompanyFilters) => void;
  resultsCount: number;
}

export function FilterBar({
  filters,
  industries,
  onFilterChange,
  resultsCount,
}: FilterBarProps) {
  // Local state for search input (for debouncing)
  const [searchInput, setSearchInput] = useState(filters.search);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        onFilterChange({ ...filters, search: searchInput });
      }
    }, 300); // 300ms debounce delay

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Sync with external filter changes
  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  const handleIndustryChange = (value: string) => {
    onFilterChange({ ...filters, industry: value });
  };

  const handleLocationChange = (value: string) => {
    onFilterChange({ ...filters, location: value });
  };

  const clearFilters = () => {
    onFilterChange({ search: "", industry: "", location: "" });
  };

  const hasActiveFilters =
    filters.search || filters.industry || filters.location;
  const activeFiltersCount = [
    filters.search,
    filters.industry,
    filters.location,
  ].filter(Boolean).length;

  return (
    <div className="glass rounded-2xl p-6 mb-8 shadow-2xl fade-in backdrop-blur-xl border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
            <Filter className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Filter Companies
          </h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-all duration-300 border border-red-500/30 focus-ring"
          >
            <X className="w-4 h-4" />
            <span className="text-sm font-medium">Clear all</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400 transition-all group-focus-within:text-cyan-300" />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all backdrop-blur-sm focus-ring"
          />
        </div>

        <div className="relative">
          <select
            value={filters.industry}
            onChange={(e) => handleIndustryChange(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer backdrop-blur-sm focus-ring"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2306b6d4' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
              backgroundPosition: "right 0.5rem center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "1.5em 1.5em",
            }}
          >
            <option value="" className="bg-slate-800">
              All Industries
            </option>
            {industries.map((industry) => (
              <option key={industry} value={industry} className="bg-slate-800">
                {industry}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Filter by location..."
            value={filters.location}
            onChange={(e) => handleLocationChange(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all backdrop-blur-sm focus-ring"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-300">
          Showing{" "}
          <span className="font-bold text-cyan-400">{resultsCount}</span>{" "}
          companies
        </div>
        {hasActiveFilters && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
            {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""}{" "}
            active
          </div>
        )}
      </div>
    </div>
  );
}
