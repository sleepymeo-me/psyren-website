import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:4200/psyren-website/";
const fsx = fs;
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

await page.goto(BASE, { waitUntil: "networkidle" });
await page.mouse.move(5, 5);
await page.evaluate(() => document.querySelector("#paste-title")?.scrollIntoView({ block: "center" }));
await page.waitForTimeout(800);

const samples = [];
for (let i = 0; i < 14; i++) {
  samples.push(await page.evaluate(() => ({
    t: Date.now(),
    raw: document.querySelector("#raw-tab")?.getAttribute("aria-selected"),
    rendered: document.querySelector("#rendered-tab")?.getAttribute("aria-selected"),
    status: document.querySelector(".paste-autoplay")?.textContent?.trim(),
    flipped: document.querySelector("#rendered-panel")?.getAttribute("aria-hidden"),
  })));
  await page.waitForTimeout(700);
}

const first = samples[0].raw;
const changedAt = samples.findIndex((s) => s.raw !== first);
const out = {
  errors,
  distinctStates: [...new Set(samples.map((s) => s.raw))],
  changed: changedAt > 0,
  changedAfterMs: changedAt > 0 ? changedAt * 700 : null,
  statusLine: samples[0].status,
  samples: samples.map((s) => ({ raw: s.raw, rendered: s.rendered, status: s.status })),
};
fsx.writeFileSync("qa-tmp/out/autoplay.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
await browser.close();
