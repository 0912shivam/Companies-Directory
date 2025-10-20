import { Building2, Users, TrendingUp, Briefcase } from "lucide-react";

interface StatsProps {
  totalCount: number;
  activeFilters: number;
}

export function Stats({ totalCount, activeFilters }: StatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 fade-in">
      <div className="glass-dark rounded-2xl p-6 hover-lift group border border-cyan-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 font-medium mb-2">
              Total Companies
            </p>
            <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {totalCount}
            </p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center glow-blue group-hover:scale-110 transition-transform duration-300">
            <Building2 className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>

      <div className="glass-dark rounded-2xl p-6 hover-lift group border border-emerald-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 font-medium mb-2">
              Active Filters
            </p>
            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
              {activeFilters}
            </p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:scale-110 transition-transform duration-300">
            <Briefcase className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>

      <div className="glass-dark rounded-2xl p-6 hover-lift group border border-sky-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 font-medium mb-2">Displaying</p>
            <p className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              {Math.min(12, totalCount)}
            </p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/50 group-hover:scale-110 transition-transform duration-300">
            <TrendingUp className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>

      <div className="glass-dark rounded-2xl p-6 hover-lift group border border-teal-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 font-medium mb-2">Per Page</p>
            <p className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
              12
            </p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/50 group-hover:scale-110 transition-transform duration-300">
            <Users className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
