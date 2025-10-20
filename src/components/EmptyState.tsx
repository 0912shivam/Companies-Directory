import { Building2 } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 glass rounded-2xl border border-white/20 fade-in">
      <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/30">
        <Building2 className="w-10 h-10 text-cyan-400" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-3 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        No companies found
      </h3>
      <p className="text-gray-300 text-center max-w-md">
        Try adjusting your filters or search terms to find what you're looking
        for.
      </p>
    </div>
  );
}
