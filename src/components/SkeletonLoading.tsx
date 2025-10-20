export function SkeletonCard() {
  return (
    <div className="glass-dark rounded-2xl p-6 border border-white/10 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/10 rounded-xl"></div>
          <div>
            <div className="h-5 bg-white/10 rounded w-32 mb-2"></div>
            <div className="h-4 bg-white/10 rounded-full w-20"></div>
          </div>
        </div>
        <div className="w-5 h-5 bg-white/10 rounded"></div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="h-4 bg-white/10 rounded w-full"></div>
        <div className="h-4 bg-white/10 rounded w-3/4"></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="h-4 bg-white/10 rounded"></div>
        <div className="h-4 bg-white/10 rounded"></div>
        <div className="h-4 bg-white/10 rounded"></div>
        <div className="h-4 bg-white/10 rounded"></div>
      </div>
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/20">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-24 animate-pulse"></div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-20 animate-pulse"></div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-20 animate-pulse"></div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-24 animate-pulse"></div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-20 animate-pulse"></div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="h-4 bg-white/10 rounded w-16 animate-pulse"></div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {[...Array(5)].map((_, i) => (
              <tr key={i} className="animate-pulse">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-xl"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-white/10 rounded w-32"></div>
                      <div className="h-3 bg-white/10 rounded w-48"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 bg-white/10 rounded-full w-20"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-white/10 rounded w-28"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-white/10 rounded w-16"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-white/10 rounded w-12"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-white/10 rounded w-16"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SkeletonLoading({ view }: { view: "grid" | "table" }) {
  if (view === "table") {
    return <SkeletonTable />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
