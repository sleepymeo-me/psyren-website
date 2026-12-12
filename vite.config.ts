import { copyFile } from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function staticRouteFallback(): Plugin {
  let outputDirectory = path.resolve(__dirname, "dist");
  return {
    name: "static-route-fallback",
    apply: "build",
    configResolved(config) {
      outputDirectory = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await copyFile(
        path.resolve(outputDirectory, "index.html"),
        path.resolve(outputDirectory, "404.html"),
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRouteFallback()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  appType: "spa",
  server: {
    host: "0.0.0.0",
    allowedHosts: ["localhost", ".e2b.app"],
  },
  build: {
    // The ~945 KB 3D scene is a lazy route chunk (about 255 KB gzipped).
    // Keep it out of the initial document and avoid noisy warnings for Three.js.
    chunkSizeWarningLimit: 1000,
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: ["localhost", ".e2b.app"],
  },
});
