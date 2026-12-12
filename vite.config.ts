import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Every client route, so GitHub Pages can answer deep links with a real 200. */
const ROUTES = [
  "formats",
  "releases",
  "faq",
  "support",
  "privacy-policy",
  "privacy",
  "terms",
  "data-safety",
  "attributions",
];

/**
 * GitHub Pages serves static files only. Copy the built shell into each
 * route directory (and into 404.html as a last resort) so that a direct hit
 * on /psyren-website/formats returns the app instead of a 404 page.
 */
function staticRoutePages(): Plugin {
  let outputDirectory = path.resolve(__dirname, "dist");
  return {
    name: "static-route-pages",
    apply: "build",
    configResolved(config) {
      outputDirectory = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(path.resolve(outputDirectory, "index.html"), "utf8");
      for (const route of ROUTES) {
        const directory = path.resolve(outputDirectory, route);
        await mkdir(directory, { recursive: true });
        await writeFile(path.resolve(directory, "index.html"), shell);
      }
      await copyFile(
        path.resolve(outputDirectory, "index.html"),
        path.resolve(outputDirectory, "404.html"),
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutePages()],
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
