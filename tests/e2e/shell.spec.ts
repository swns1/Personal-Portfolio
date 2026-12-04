import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { slisMedia } from "../../src/content/slis-media";
import { profile } from "../../src/content/profile";

for (const scheme of ["light", "dark"] as const) {
  test(`static shell in ${scheme} mode`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", err => errors.push(err.message));
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Sean Wesley");
    await expect(page.getByRole("region", { name: "Discipline network" }).getByRole("listitem")).toHaveCount(3);
    await expect(page.getByText("500 training hours")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    await page.screenshot({ path: info.outputPath(`shell-${scheme}.png`), fullPage: true });
    await page.getByLabel("Display preferences", { exact: true }).click();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("theme follows the OS, persists an override before hydration, and can return to System", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const preferences = page.getByLabel("Display preferences", { exact: true });
  await preferences.click();
  await page.getByRole("combobox", { name: "Theme", exact: true }).selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.route("**/_next/static/chunks/*.js*", route => route.abort());
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.unrouteAll();
  await page.reload();
  await preferences.click();
  await expect(page.getByRole("combobox", { name: "Theme", exact: true })).toHaveValue("light");
  await page.getByRole("combobox", { name: "Theme", exact: true }).selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("manual motion persists and the OS can reduce motion independently", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const trigger = page.getByLabel("Display preferences", { exact: true });
  await trigger.click();
  await page.getByRole("combobox", { name: "Motion", exact: true }).selectOption("reduce");
  await page.reload();
  const secondary = page.getByRole("link", { name: "Résumé", exact: true });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
  await expect(secondary).toHaveCSS("transition-duration", "0s");
  await trigger.click();
  await page.getByRole("combobox", { name: "Motion", exact: true }).selectOption("system");
  await expect(secondary).toHaveCSS("transition-duration", "0.16s, 0.16s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(secondary).toHaveCSS("transition-duration", "0s");
});

test("keyboard skip, settings dismissal, and navigation reach their targets", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const trigger = page.getByLabel("Display preferences", { exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Theme", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  if (isMobile) {
    const menu = page.getByLabel("Navigation menu", { exact: true });
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
  } else {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Projects" }).focus();
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeFocused();
});

test("shell reflows at supported widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("export serves reviewed assets and the missing-page response", async ({ request }) => {
  const pdf = await request.get(profile.resume);
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const capture of Object.values(slisMedia)) {
    const res = await request.get(capture.src);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/webp");
  }
  const missing = await request.get("/missing-page/");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("Page unavailable");
});

test("core content and contact links survive a script-free visit", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: "dark" });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4173/");
    await expect(page.locator("main h1")).toContainText("Salapare");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 17, 32)");
    await expect(page.getByRole("link", { name: profile.email })).toHaveAttribute("href", "mailto:" + profile.email);
  } finally { await context.close(); }
});
