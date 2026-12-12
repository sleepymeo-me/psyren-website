// Verifies the reported issues are fixed, on both a phone viewport and desktop.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.QA_BASE || "http://127.0.0.1:4200/psyren-website/";
const OUT = "qa-tmp/out";
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const result = { errors: [], bad: [], checks: {} };
const watch = (page) => {
  page.on("console", (m) => { if (m.type() === "error") result.errors.push(m.text()); });
  page.on("pageerror", (e) => result.errors.push("pageerror: " + e.message));
  page.on("response", (r) => { if (r.status() >= 400) result.bad.push(`${r.status()} ${r.url()}`); });
};

async function scene(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector(".scene-stage canvas");
    const hint = document.querySelector(".scene-drag-hint");
    const wrap = document.querySelector(".scene-stage");
    if (!canvas) return { canvas: null };
    return {
      canvas: { w: canvas.width, h: canvas.height },
      hintText: hint?.textContent?.trim() ?? null,
      touchAction: wrap ? getComputedStyle(wrap).touchAction : null,
      cursor: wrap ? getComputedStyle(wrap).cursor : null,
    };
  });
}

/* ---------------- desktop ---------------- */
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
watch(page);
await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(4000);
result.checks.desktopScene = await scene(page);

const clip = { x: 700, y: 160, width: 720, height: 640 };
const before = await page.screenshot({ clip });

// Drag the scene horizontally and confirm the cards actually move.
const box = await page.locator(".scene-stage").boundingBox();
await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
await page.mouse.down();
for (let i = 1; i <= 10; i++) {
  await page.mouse.move(box.x + box.width * 0.6 - i * 14, box.y + box.height * 0.5, { steps: 2 });
}
await page.mouse.up();
await page.waitForTimeout(700);
const after = await page.screenshot({ clip });
result.checks.dragMovedScene = Buffer.compare(before, after) !== 0;
result.checks.hintHiddenAfterDrag = await page.evaluate(() =>
  document.querySelector(".scene-drag-hint")?.classList.contains("is-hidden") ?? null);
await page.screenshot({ path: `${OUT}/desktop-hero.png` });

// Paste & Read should switch on its own — park the cursor off the panel first.
await page.mouse.move(10, 10);
await page.evaluate(() => document.querySelector("#paste-title").scrollIntoView({ block: "center" }));
await page.waitForTimeout(900);
const tabA = await page.getAttribute("#raw-tab", "aria-selected");
await page.screenshot({ path: `${OUT}/paste-a.png` });
await page.waitForTimeout(5000);
const tabB = await page.getAttribute("#raw-tab", "aria-selected");
result.checks.autoplay = { first: tabA, after5s: tabB, changed: tabA !== tabB };
await page.screenshot({ path: `${OUT}/paste-b.png` });

/* ---------------- phone ---------------- */
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
watch(phone);
await phone.goto(BASE, { waitUntil: "networkidle" });
await phone.waitForTimeout(4500);
result.checks.phoneScene = await scene(phone);
result.checks.phonePerf = await phone.evaluate(() => {
  const glass = document.querySelector(".glass");
  return {
    backdropFilter: glass ? getComputedStyle(glass).backdropFilter : null,
    noiseDisplay: getComputedStyle(document.querySelector(".noise"), "::after").display,
    dpr: window.devicePixelRatio,
  };
});

// Scroll a long way and time the frames to catch jank.
result.checks.scrollFrameTiming = await phone.evaluate(async () => {
  const samples = [];
  let last = performance.now();
  const start = last;
  await new Promise((resolve) => {
    function tick(now) {
      samples.push(now - last);
      last = now;
      window.scrollBy(0, 26);
      if (now - start > 2500) resolve();
      else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  const sorted = [...samples].sort((a, b) => a - b);
  const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
  return {
    frames: samples.length,
    avgMs: Math.round(avg * 10) / 10,
    p95Ms: Math.round(sorted[Math.floor(sorted.length * 0.95)] * 10) / 10,
    over50ms: samples.filter((s) => s > 50).length,
  };
});

await phone.screenshot({ path: `${OUT}/phone-hero.png` });
await phone.evaluate(() => window.scrollTo(0, 780));
await phone.waitForTimeout(900);
await phone.screenshot({ path: `${OUT}/phone-scene.png` });
result.checks.phoneOverflow = await phone.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));

/* ---------------- tablet ---------------- */
const tablet = await browser.newPage({ viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
watch(tablet);
await tablet.goto(BASE, { waitUntil: "networkidle" });
await tablet.waitForTimeout(4000);
result.checks.tabletScene = await scene(tablet);
await tablet.screenshot({ path: `${OUT}/tablet-hero.png` });

fs.writeFileSync(`${OUT}/result.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();
