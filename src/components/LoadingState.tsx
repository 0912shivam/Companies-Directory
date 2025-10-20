export function LoadingState() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="glass-dark rounded-2xl p-6 border border-white/10 animate-pulse"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-xl" />
            <div className="flex-1">
              <div className="h-6 bg-white/10 rounded-lg w-3/4 mb-2" />
              <div className="h-4 bg-white/10 rounded-full w-1/2" />
            </div>
          </div>
          <div className="space-y-2 mb-6">
            <div className="h-4 bg-white/10 rounded w-full" />
            <div className="h-4 bg-white/10 rounded w-5/6" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-4 bg-white/10 rounded-lg" />
            <div className="h-4 bg-white/10 rounded-lg" />
            <div className="h-4 bg-white/10 rounded-lg" />
            <div className="h-4 bg-white/10 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}
