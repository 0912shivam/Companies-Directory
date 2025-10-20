import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Failed to load companies",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 glass rounded-2xl border border-red-500/30 fade-in">
      <div className="w-20 h-20 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mb-6 border border-red-500/30 shadow-lg shadow-red-500/20">
        <AlertCircle className="w-10 h-10 text-red-400" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-3 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
        Something went wrong
      </h3>
      <p className="text-gray-300 text-center mb-8 max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-8 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 font-bold shadow-lg hover:shadow-red-500/50 hover-lift focus-ring"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
