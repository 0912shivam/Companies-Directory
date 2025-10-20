import { apiClient } from "../lib/api";
import type {
  Company,
  CompanyFilters,
  SortField,
  SortOrder,
} from "../types/company";

interface FetchCompaniesParams {
  filters: CompanyFilters;
  sortField: SortField;
  sortOrder: SortOrder;
  page: number;
}

interface ApiResponse {
  companies: Company[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

interface IndustriesResponse {
  industries: string[];
}

/**
 * Service layer for company-related API operations
 * Handles all interactions with the MongoDB backend API
 */
export const companyService = {
  /**
   * Fetches companies with filtering, sorting, and pagination
   * @param filters - Search and filter criteria
   * @param sortField - Field to sort by
   * @param sortOrder - Sort direction (asc/desc)
   * @param page - Current page number (1-indexed)
   * @returns Paginated company data with total count
   */
  async fetchCompanies({
    filters,
    sortField,
    sortOrder,
    page,
  }: FetchCompaniesParams) {
    try {
      // Build query parameters
      const params: Record<string, string | number> = {
        sortField,
        sortOrder,
        page,
      };

      if (filters.search) {
        params.search = filters.search;
      }

      if (filters.industry) {
        params.industry = filters.industry;
      }

      if (filters.location) {
        params.location = filters.location;
      }

      // Make API request
      const response = await apiClient.get<ApiResponse>("/companies", {
        params,
      });

      return {
        companies: response.data.companies,
        totalCount: response.data.totalCount,
        totalPages: response.data.totalPages,
      };
    } catch (error) {
      console.error("Error fetching companies:", error);
      throw new Error("Failed to fetch companies. Please try again.");
    }
  },

  /**
   * Retrieves unique industry values from the database
   * Used to populate the industry filter dropdown
   * @returns Sorted array of unique industry names
   */
  async getUniqueIndustries(): Promise<string[]> {
    try {
      const response = await apiClient.get<IndustriesResponse>(
        "/companies/industries"
      );
      return response.data.industries;
    } catch (error) {
      console.error("Error fetching industries:", error);
      return [];
    }
  },
};
