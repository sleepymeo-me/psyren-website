import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  "index.html",
  "how-to-use.html",
  "privacy.html",
  "terms.html",
  "data-deletion.html",
  "assets/examples/index.html",
];

for (const route of pages) {
  test(`${route}: accessible, responsive, and free of script errors`, async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/" + route);
    await page.evaluate(() => document.fonts.ready);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(audit.violations).toEqual([]);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `Overflow at ${width}px`,
      ).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test("app preview tabs support clicks and keyboard navigation", async ({
  page,
}) => {
  await page.goto("/");
  const reader = page.getByRole("tab", { name: "The reader" });
  await reader.click();
  await expect(page.locator("#product-image")).toHaveAttribute(
    "src",
    "assets/app/reader.webp",
  );
  await expect(reader).toHaveAttribute("aria-selected", "true");
  await reader.press("ArrowRight");
  await expect(page.locator("#tab-exam")).toBeFocused();
  await expect(page.locator("#product-image")).toHaveAttribute(
    "src",
    "assets/app/exam.webp",
  );
  await page.locator("#tab-exam").press("Home");
  await expect(page.locator("#tab-tools")).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("mobile menu opens, navigates, and closes with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = page.locator("#mobileMenuBtn");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
  await button.click();
  await page
    .locator("#navLinks")
    .getByRole("link", { name: "How to use" })
    .click();
  await expect(page).toHaveURL(/how-to-use.html$/);
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("topic prompts change and the copy action gives feedback", async ({
  page,
}) => {
  await page.goto("/how-to-use.html");
  const button = page.getByRole("button", { name: "Physics", exact: true });
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#ai-prompt")).toContainText("distance-time graph");
  await expect(page.locator("#ai-prompt")).toContainText("Do not use CDNs");
  const copy = page.locator('[data-copy="ai-prompt"]');
  await copy.click();
  await expect(copy).toHaveText(/Copied|Select & copy/);
  await page.getByRole("button", { name: "History", exact: true }).click();
  await expect(page.locator("#ai-prompt")).toContainText(
    "Industrial Revolution",
  );
});

test("study starter works offline, scores answers, and resets", async ({
  page,
}) => {
  await page.goto("/assets/examples/index.html");
  await page.context().setOffline(true);
  await expect(
    page.getByRole("heading", { name: "The big picture." }),
  ).toBeVisible();
  const answers = ["1", "2", "0", "1", "2"];
  for (let i = 0; i < answers.length; i++)
    await page.locator(`input[name=q${i + 1}][value="${answers[i]}"]`).check();
  await page.getByRole("button", { name: "Check my answers" }).click();
  await expect(page.locator("#quiz-result")).toContainText("5 / 5 correct");
  await expect(page.locator(".feedback.visible")).toHaveCount(5);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.locator("#quiz-result")).toBeEmpty();
  await expect(page.locator("input:checked")).toHaveCount(0);
});

test("starter files are real downloadable resources", async ({ page }) => {
  await page.goto("/how-to-use.html");
  for (const name of [
    "Download HTML starter",
    "Download viewer-ready ZIP",
    "Markdown template",
    "Plain-text template",
  ]) {
    const pending = page.waitForEvent("download");
    await page.getByRole("link", { name }).click();
    const download = await pending;
    expect(await download.failure()).toBeNull();
  }
});
