import { Building2, MapPin, Users, Calendar, ExternalLink } from "lucide-react";
import type { Company } from "../types/company";

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <div className="glass-dark rounded-2xl p-6 hover-lift group border border-white/10 fade-in overflow-hidden relative">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-500 rounded-2xl"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300 glow">
              {company.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-xl text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                {company.name}
              </h3>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-cyan-300 bg-cyan-500/20 rounded-full mt-1 border border-cyan-500/30">
                {company.industry}
              </span>
            </div>
          </div>
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white hover:bg-cyan-500/20 rounded-lg transition-all duration-300 border border-transparent hover:border-cyan-500/30"
              aria-label="Visit website"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>

        <p className="text-gray-300 text-sm mb-6 line-clamp-2 leading-relaxed">
          {company.description}
        </p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-300 group/item">
            <div className="p-1.5 bg-sky-500/20 rounded-lg group-hover/item:bg-sky-500/30 transition-colors">
              <MapPin className="w-4 h-4 text-sky-400" />
            </div>
            <span className="truncate">{company.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 group/item">
            <div className="p-1.5 bg-emerald-500/20 rounded-lg group-hover/item:bg-emerald-500/30 transition-colors">
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <span>{company.employee_count.toLocaleString()} employees</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 group/item">
            <div className="p-1.5 bg-amber-500/20 rounded-lg group-hover/item:bg-amber-500/30 transition-colors">
              <Calendar className="w-4 h-4 text-amber-400" />
            </div>
            <span>Founded {company.founded_year}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 group/item">
            <div className="p-1.5 bg-blue-500/20 rounded-lg group-hover/item:bg-blue-500/30 transition-colors">
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <span className="truncate">{company.industry}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
