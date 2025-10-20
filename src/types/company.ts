export interface Company {
  _id?: string; // MongoDB's default ID field
  id?: string; // Keep for backward compatibility
  name: string;
  industry: string;
  location: string;
  employee_count: number;
  founded_year: number;
  description: string;
  website?: string;
  created_at?: string;
}

export interface CompanyFilters {
  search: string;
  industry: string;
  location: string;
}

export type SortField = "name" | "founded_year" | "employee_count";
export type SortOrder = "asc" | "desc";
