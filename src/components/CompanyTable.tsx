import {
  MapPin,
  Users,
  Calendar,
  ExternalLink,
  ArrowUpDown,
} from "lucide-react";
import type { Company } from "../types/company";

interface CompanyTableProps {
  companies: Company[];
  onSort: (field: string) => void;
  sortField: string;
  sortOrder: "asc" | "desc";
}

export function CompanyTable({
  companies,
  onSort,
  sortField,
  sortOrder,
}: CompanyTableProps) {
  const getSortIcon = (field: string) => {
    if (sortField !== field)
      return <ArrowUpDown className="w-4 h-4 text-gray-500" />;
    return (
      <ArrowUpDown
        className={`w-4 h-4 ${sortOrder === "asc" ? "text-cyan-400" : "text-cyan-400 rotate-180"}`}
      />
    );
  };

  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/20 shadow-2xl fade-in">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th
                className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider cursor-pointer hover:bg-white/5 transition-all group"
                onClick={() => onSort("name")}
              >
                <div className="flex items-center gap-2">
                  Company {getSortIcon("name")}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider">
                Industry
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider">
                Location
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider cursor-pointer hover:bg-white/5 transition-all group"
                onClick={() => onSort("employee_count")}
              >
                <div className="flex items-center gap-2">
                  Employees {getSortIcon("employee_count")}
                </div>
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider cursor-pointer hover:bg-white/5 transition-all group"
                onClick={() => onSort("founded_year")}
              >
                <div className="flex items-center gap-2">
                  Founded {getSortIcon("founded_year")}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-cyan-300 uppercase tracking-wider">
                Website
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {companies.map((company) => (
              <tr
                key={company._id || company.id || company.name}
                className="hover:bg-white/5 transition-all duration-300 group"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform duration-300 glow">
                      {company.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all">
                        {company.name}
                      </div>
                      <div className="text-sm text-gray-400 line-clamp-1 max-w-xs mt-1">
                        {company.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-3 py-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/20 rounded-full border border-cyan-500/30">
                    {company.industry}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="p-1 bg-sky-500/20 rounded-lg">
                      <MapPin className="w-4 h-4 text-sky-400" />
                    </div>
                    {company.location}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="p-1 bg-emerald-500/20 rounded-lg">
                      <Users className="w-4 h-4 text-emerald-400" />
                    </div>
                    {company.employee_count.toLocaleString()}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="p-1 bg-amber-500/20 rounded-lg">
                      <Calendar className="w-4 h-4 text-amber-400" />
                    </div>
                    {company.founded_year}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {company.website ? (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 focus-ring"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit
                    </a>
                  ) : (
                    <span className="text-gray-500 text-sm">N/A</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
