/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { socialPreviews } from "./vite/socialPreviews.ts";

export default defineConfig({
  plugins: [react(), socialPreviews()],
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        // React in its own chunk: it changes less often than the app code
        codeSplitting: {
          groups: [
            {
              name: "vendor",
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
  test: {
    environment: "jsdom",
  },
  resolve: {
    alias: {
      "@": "/src",
      "@components": "/src/components",
      "@assets": "/src/assets",
      "@pages": "/src/pages",
      "@hooks": "/src/hooks",
    },
  },
});
