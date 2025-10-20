import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite configuration
 * @see https://vitejs.dev/config/
 */
export default defineConfig({
  plugins: [react()],

  // Optimize dependencies
  optimizeDeps: {
    // Exclude lucide-react from pre-bundling to avoid issues
    exclude: ["lucide-react"],
  },

  // Server configuration for development
  server: {
    port: 5173,
    open: true,
  },

  // Build configuration
  build: {
    outDir: "dist",
    sourcemap: false,
    // Optimize chunk size
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          supabase: ["@supabase/supabase-js"],
        },
      },
    },
  },
});
