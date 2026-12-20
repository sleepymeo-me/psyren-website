// Fails the build if GitHub Pages would serve something other than the
// compiled site. Branch-based Pages publishing serves the repository root,
// so these assertions guard against raw source ever going live again.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? ".");
const failures = [];
const at = (file) => path.join(root, file);

const indexPath = at("index.html");
if (!existsSync(indexPath)) {
  failures.push("index.html is missing from the build root");
} else {
  const html = readFileSync(indexPath, "utf8");

  if (html.includes("/src/main.tsx")) {
    failures.push("index.html still references the uncompiled /src/main.tsx entry");
  }

  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const styles = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map((m) => m[1]);

  if (scripts.length === 0) failures.push("index.html has no compiled script tag");
  if (styles.length === 0) failures.push("index.html has no compiled stylesheet");

  for (const url of [...scripts, ...styles]) {
    if (!url.startsWith("/psyren-website/")) {
      failures.push(`${url} does not resolve under the /psyren-website/ project path`);
    }
  }
}

for (const route of [
  "formats",
  "html-magic",
  "releases",
  "faq",
  "support",
  "privacy-policy",
  "terms",
  "data-safety",
  "attributions",
]) {
  if (!existsSync(at(`${route}/index.html`))) failures.push(`missing route shell: ${route}/index.html`);
}

for (const file of ["404.html", "sitemap.xml", "robots.txt", "licenses/OFL-DM-Sans.txt"]) {
  if (!existsSync(at(file))) failures.push(`missing published asset: ${file}`);
}

if (failures.length > 0) {
  console.error("Published site check failed:\n" + failures.map((f) => ` - ${f}`).join("\n"));
  process.exit(1);
}

console.log(`Published site check passed for ${root}.`);
