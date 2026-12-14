import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("public assets, navigation targets and motion-enabled desktop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1366, height: 768 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".atlas canvas")).toBeAttached();
  const missing = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((a) => a.getAttribute("href")!.slice(1))
        .filter((id) => !document.getElementById(id)),
    );
  expect(missing).toEqual([]);
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/social.png",
    "/ym.svg",
  ]) {
    expect((await page.request.get(path)).ok(), path).toBe(true);
  }
  await page.locator("#contact details summary").click();
  await expect(page.locator("object[type='application/pdf']")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.locator("#download").click();
  expect((await download).suggestedFilename()).toBe(
    "Yash_Mathur_Software_Engineer_Resume.pdf",
  );
  expect(errors).toEqual([]);
});
for (const [width, height] of [
  [1920, 1080],
  [1366, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
])
  test("portfolio at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Software Engineer", exact: true }),
    ).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width === 1920 || width === 390)
      await page.screenshot({
        path: "screenshots/" + (width === 390 ? "mobile" : "desktop") + ".png",
      });
    if (width < 1051) await page.getByLabel("Toggle navigation").click();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Projects" })
      .click();
    await page
      .getByRole("button", { name: "AI and Python", exact: true })
      .click();
    await expect(page.locator(".project")).toHaveCount(1);
    await page.locator(".project summary").click();
    await expect(page.locator(".diagram")).toBeVisible();
    await page.getByLabel("Switch theme").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.keyboard.press("Control+k");
    await page.getByLabel("Find an action").fill("Ask Yash");
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Ask Yash" })
      .click();
    await page.getByLabel("Your question").fill("Accenture polling");
    await page.getByRole("button", { name: "Ask →" }).click();
    await expect(page.getByRole("dialog")).toContainText("360 fetches");
    await page.keyboard.press("Escape");
    await page
      .getByRole("button", { name: "Concurrency", exact: true })
      .click();
    await page.getByRole("button", { name: "Run simulation" }).click();
    await expect(page.locator("#lab")).toContainText("1800 ms");
    const address = page.locator("input[name=email]");
    await address.fill("not-an-email");
    expect(
      await address.evaluate(
        (el) => (el as HTMLInputElement).validity.typeMismatch,
      ),
    ).toBe(true);
    await address.fill("visitor@example.com");
    expect(
      await address.evaluate((el) => (el as HTMLInputElement).checkValidity()),
    ).toBe(true);
    const pdf = await page.request.get(
      (await page.locator("#download").getAttribute("href")) || "",
    );
    expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
    expect(errors).toEqual([]);
    if (width === 390) {
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(audit.violations.map((v) => v.id)).toEqual([]);
    }
  });
