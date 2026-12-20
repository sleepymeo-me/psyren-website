import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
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
  "html-magic",
  "releases",
  "faq",
  "support",
  "privacy-policy",
  "privacy",
  "terms",
  "data-safety",
  "attributions",
];

/** Directories and files the build publishes at the repository root. */
const PUBLISHED_DIRECTORIES = ["assets"];
const PUBLISHED_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  ...ROUTES.map((route) => `${route}/index.html`),
];

/**
 * GitHub Pages on this repository is configured as "deploy from a branch:
 * main /", and that setting cannot be changed with the permissions available
 * here. The repository root is therefore what the public URL serves, so the
 * build has to place the compiled site there.
 *
 * Keeping that copy inside the build — instead of a separate workflow step —
 * means deploy and route generation are one atomic operation and can never
 * race each other over the same files.
 */
function publishBuiltSite(): Plugin {
  let root = __dirname;
  let outputDirectory = path.resolve(__dirname, "dist");
  return {
    name: "publish-built-site",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outputDirectory = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      // `vite build` emits app.html (the source entry); every URL needs
      // index.html, so derive those from the built shell.
      const shellPath = path.resolve(outputDirectory, "index.html");
      let shell: string;
      try {
        shell = await readFile(shellPath, "utf8");
      } catch {
        shell = await readFile(path.resolve(outputDirectory, "app.html"), "utf8");
        await writeFile(shellPath, shell);
      }

      for (const route of ROUTES) {
        const directory = path.resolve(outputDirectory, route);
        await mkdir(directory, { recursive: true });
        await writeFile(path.resolve(directory, "index.html"), shell);
      }
      await writeFile(path.resolve(outputDirectory, "404.html"), shell);

      if (process.env.PUBLISH_TO_REPO_ROOT !== "1") return;

      // Replace the previously published build. Sources can never collide
      // with these paths: the entry is app.html and routes are generated.
      for (const directory of PUBLISHED_DIRECTORIES) {
        await rm(path.resolve(root, directory), { recursive: true, force: true });
        await cp(path.resolve(outputDirectory, directory), path.resolve(root, directory), { recursive: true });
      }
      for (const file of PUBLISHED_FILES) {
        const destination = path.resolve(root, file);
        await mkdir(path.dirname(destination), { recursive: true });
        await cp(path.resolve(outputDirectory, file), destination);
      }
      // Font licences are static public files and must ship with the build.
      await rm(path.resolve(root, "licenses"), { recursive: true, force: true });
      await cp(path.resolve(outputDirectory, "licenses"), path.resolve(root, "licenses"), { recursive: true });
      console.log(`Published the compiled site to the repository root (${PUBLISHED_FILES.length} files).`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), publishBuiltSite()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    // app.html is the source entry; the build writes index.html so branch-based
    // Pages publishing serves compiled files instead of raw source.
    rollupOptions: {
      input: { app: path.resolve(__dirname, "app.html") },
    },
    // The ~945 KB 3D scene is a lazy route chunk (about 255 KB gzipped).
    // Keep it out of the initial document and avoid noisy warnings for Three.js.
    chunkSizeWarningLimit: 1000,
  },
  appType: "spa",
  server: {
    host: "0.0.0.0",
    allowedHosts: ["localhost", ".e2b.app"],
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: ["localhost", ".e2b.app"],
  },
});
