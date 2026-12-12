import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:4181/psyren-website/";
const OUT = "qa";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

const report = { errors: [], badResponses: [], checks: {} };

async function watch(page) {
  page.on("console", (m) => { if (m.type() === "error") report.errors.push(m.text()); });
  page.on("pageerror", (e) => report.errors.push("pageerror: " + e.message));
  page.on("response", (r) => { if (r.status() >= 400) report.badResponses.push(r.status() + " " + r.url()); });
}

const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
await watch(page);
await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(5200);

report.checks.hero = await page.evaluate(() => {
  const c = document.querySelector(".hero-stage canvas");
  const r = c?.getBoundingClientRect();
  return {
    canvas: c ? { bufferW: c.width, bufferH: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height) } : null,
    fallbackVisible: !!document.querySelector(".product-showcase"),
    titleFont: getComputedStyle(document.querySelector(".hero-title")).fontFamily,
    serifFont: getComputedStyle(document.querySelector(".hero-title em")).fontFamily,
    titleSize: getComputedStyle(document.querySelector(".hero-title")).fontSize,
    fontsLoaded: ["DM Sans Variable", "Space Grotesk Variable", "Instrument Serif"].map((f) => ({ f, ok: document.fonts.check(`16px "${f}"`) })),
  };
});

const clip = { x: 760, y: 170, width: 660, height: 600 };
const a = await page.screenshot({ clip });
await page.waitForTimeout(1300);
const b = await page.screenshot({ clip });
report.checks.canvasAnimating = Buffer.compare(a, b) !== 0;
fs.writeFileSync(`${OUT}/hero-canvas.png`, b);

await page.screenshot({ path: `${OUT}/desktop-fold.png` });

// Reveal every scroll-triggered section, then capture them individually.
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 90));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1200);

for (const [name, selector] of [
  ["desktop-features", "#features"],
  ["desktop-paste", "#paste-title"],
  ["desktop-a4", "section[aria-label='A4 export and privacy']"],
  ["desktop-cta", "#download"],
]) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await el.screenshot({ path: `${OUT}/${name}.png` });
}
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1100);
await page.screenshot({ path: `${OUT}/desktop-footer.png` });

await page.goto(BASE + "formats", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
report.checks.formatsHeading = await page.locator("h1").innerText();
await page.screenshot({ path: `${OUT}/formats.png` });

await page.goto(BASE + "privacy-policy", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
report.checks.privacyHeading = await page.locator("h1").innerText();
await page.screenshot({ path: `${OUT}/privacy.png` });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await watch(mobile);
await mobile.goto(BASE, { waitUntil: "networkidle" });
await mobile.waitForTimeout(5000);
report.checks.mobileCanvas = await mobile.evaluate(() => {
  const c = document.querySelector(".hero-stage canvas");
  return c ? { w: c.width, h: c.height } : null;
});
await mobile.screenshot({ path: `${OUT}/mobile-fold.png` });
await mobile.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 300) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 70));
  }
  window.scrollTo(0, 700);
});
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: `${OUT}/mobile-features.png` });
await mobile.evaluate(() => window.scrollTo(0, 1750));
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: `${OUT}/mobile-paste.png` });
report.checks.mobileOverflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));

fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
