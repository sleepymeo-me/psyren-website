// Captures the deployed GitHub Pages site in a real browser: verifies the 3D
// canvas is present and animating, the fonts resolve, and routing works.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "https://sleepymeo-me.github.io/psyren-website/";
const OUT = "live-qa";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

const report = { errors: [], bad: [], checks: {} };
const watch = (page) => {
  page.on("console", (m) => { if (m.type() === "error") report.errors.push(m.text()); });
  page.on("pageerror", (e) => report.errors.push("pageerror: " + e.message));
  page.on("response", (r) => { if (r.status() >= 400) report.bad.push(`${r.status()} ${r.url()}`); });
};

const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
watch(page);
await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(5500);

report.checks.hero = await page.evaluate(() => {
  const c = document.querySelector(".hero-stage canvas");
  const r = c?.getBoundingClientRect();
  return {
    webglCanvas: c ? { w: c.width, h: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height) } : null,
    fallbackShown: !!document.querySelector(".product-showcase"),
    displayFont: getComputedStyle(document.querySelector(".hero-title")).fontFamily,
    serifFont: getComputedStyle(document.querySelector(".hero-title em")).fontFamily,
    fonts: ["DM Sans Variable", "Space Grotesk Variable", "Instrument Serif"]
      .map((f) => `${f}: ${document.fonts.check(`16px "${f}"`)}`),
  };
});

const clip = { x: 760, y: 170, width: 660, height: 600 };
const a = await page.screenshot({ clip });
await page.waitForTimeout(1200);
const b = await page.screenshot({ clip });
report.checks.canvasAnimating = Buffer.compare(a, b) !== 0;

await page.screenshot({ path: `${OUT}/live-desktop-fold.png` });
await page.screenshot({ path: `${OUT}/live-hero-canvas.png`, clip });

await page.goto(`${BASE}releases`, { waitUntil: "networkidle" });
report.checks.releases = await page.title();
await page.screenshot({ path: `${OUT}/live-releases.png` });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
watch(mobile);
await mobile.goto(BASE, { waitUntil: "networkidle" });
await mobile.waitForTimeout(5000);
await mobile.screenshot({ path: `${OUT}/live-mobile-fold.png` });
report.checks.mobileOverflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));

const md = [
  "## Live site check",
  "",
  "```json",
  JSON.stringify(report, null, 2),
  "```",
].join("\n");
fs.writeFileSync(`${OUT}/report.md`, md);
console.log(md);
await browser.close();
