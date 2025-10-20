import { useState, useEffect, useCallback } from "react";
import { Building2 } from "lucide-react";
import { CompanyCard } from "./components/CompanyCard";
import { CompanyTable } from "./components/CompanyTable";
import { FilterBar } from "./components/FilterBar";
import { SortControls } from "./components/SortControls";
import { Pagination } from "./components/Pagination";
import { ErrorState } from "./components/ErrorState";
import { EmptyState } from "./components/EmptyState";
import { ViewToggle } from "./components/ViewToggle";
import { SkeletonLoading } from "./components/SkeletonLoading";
import { Stats } from "./components/Stats";
import { companyService } from "./services/companyService";
import type {
  Company,
  CompanyFilters,
  SortField,
  SortOrder,
} from "./types/company";

/**
 * Main application component for the Companies Directory
 * Manages state for companies, filters, sorting, and pagination
 */
function App() {
  // Company data state
  const [companies, setCompanies] = useState<Company[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);

  // Filter and sort state
  const [filters, setFilters] = useState<CompanyFilters>({
    search: "",
    industry: "",
    location: "",
  });
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // UI state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  /**
   * Fetches companies from the backend with current filters and pagination
   * Memoized with useCallback to prevent unnecessary re-renders
   */
  const fetchCompanies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await companyService.fetchCompanies({
        filters,
        sortField,
        sortOrder,
        page: currentPage,
      });

      setCompanies(result.companies);
      setTotalPages(result.totalPages);
      setTotalCount(result.totalCount);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load companies");
    } finally {
      setLoading(false);
    }
  }, [filters, sortField, sortOrder, currentPage]);

  // Load industries on mount for filter dropdown
  useEffect(() => {
    const loadIndustries = async () => {
      const industryList = await companyService.getUniqueIndustries();
      setIndustries(industryList);
    };
    loadIndustries();
  }, []);

  // Fetch companies whenever filters, sorting, or pagination changes
  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  /**
   * Updates filters and resets to first page
   */
  const handleFilterChange = (newFilters: CompanyFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  /**
   * Updates sort configuration and resets to first page
   */
  const handleSortChange = (field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
    setCurrentPage(1); // Reset to first page when sorting changes
  };

  /**
   * Handles pagination with smooth scroll to top
   */
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /**
   * Count active filters for stats display
   */
  const activeFiltersCount = [
    filters.search,
    filters.industry,
    filters.location,
  ].filter(Boolean).length;

  /**
   * Handle sort when clicking table headers
   */
  const handleTableSort = (field: string) => {
    if (sortField === field) {
      // Toggle order if same field
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      // New field, default to asc
      setSortField(field as SortField);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen">
      {/* Animated Background Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-emerald-500/10 animate-gradient pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-8">
        {/* Modern Hero Header */}
        <header className="mb-12 text-center fade-in">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-500 via-blue-600 to-sky-500 rounded-2xl flex items-center justify-center shadow-2xl glow-blue">
                <Building2 className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-300 bg-clip-text text-transparent">
            Companies Directory
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover and explore leading companies across various industries
            worldwide
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="px-4 py-2 glass rounded-full text-cyan-300 text-sm font-medium">
              🚀 Real-time Data
            </div>
            <div className="px-4 py-2 glass rounded-full text-blue-300 text-sm font-medium">
              🌍 Global Companies
            </div>
            <div className="px-4 py-2 glass rounded-full text-sky-300 text-sm font-medium">
              ⚡ Lightning Fast
            </div>
          </div>
        </header>

        <FilterBar
          filters={filters}
          industries={industries}
          onFilterChange={handleFilterChange}
          resultsCount={totalCount}
        />

        <Stats totalCount={totalCount} activeFilters={activeFiltersCount} />

        <div className="flex items-center justify-between mb-6">
          {!loading && !error && companies.length > 0 && (
            <SortControls
              sortField={sortField}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
            />
          )}

          <div className="ml-auto">
            <ViewToggle view={viewMode} onViewChange={setViewMode} />
          </div>
        </div>

        {loading && <SkeletonLoading view={viewMode} />}

        {error && <ErrorState message={error} onRetry={fetchCompanies} />}

        {!loading && !error && companies.length === 0 && <EmptyState />}

        {!loading && !error && companies.length > 0 && (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map((company) => (
                  <CompanyCard
                    key={company._id || company.id || company.name}
                    company={company}
                  />
                ))}
              </div>
            ) : (
              <CompanyTable
                companies={companies}
                onSort={handleTableSort}
                sortField={sortField}
                sortOrder={sortOrder}
              />
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
