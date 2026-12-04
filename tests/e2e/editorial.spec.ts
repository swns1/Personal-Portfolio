import { expect, test } from "@playwright/test";

test("record sample, gallery proofs and skill evidence", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /Play sample/ }).click();
  await expect(page.locator(".transcript")).toContainText("Parsed intent");
  const gallery = page.locator(".proof");
  for (const button of await gallery.locator(".strip button").all()) {
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const url = await gallery.locator(".capture a").getAttribute("href");
    expect(await gallery.locator(".capture a img").getAttribute("src")).toBe(
      url,
    );
    await gallery
      .locator(".capture a img")
      .evaluate((node) => (node as HTMLImageElement).decode());
  }
  const trigger = gallery.getByRole("link", { name: /Expand image/ });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  for (const summary of await page.locator(".skill-grid summary").all()) {
    await expect(summary.locator("small")).toBeVisible();
    await summary.click();
    await expect(summary.locator("..").getByRole("link").first()).toBeVisible();
  }
});
