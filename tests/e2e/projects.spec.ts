import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("six evidence links work with scripting disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const links = await page.locator(".skill-grid a").evaluateAll(nodes => nodes.map(node => (node as HTMLAnchorElement).href));
    expect(new Set(links).size).toBe(6);
    for (const href of links) {
      expect((await page.goto(href))?.status()).toBe(200);
      await expect(page.locator(new URL(href).hash)).toBeVisible();
    }
    const capture = page.locator(".capture a").first();
    await capture.click();
    await expect(page).toHaveURL(/dashboard\.webp$/);
  } finally { await context.close(); }
});

for (const theme of ["dark","light"] as const) {
  test(`case studies and image viewer in ${theme}`, async ({page},info) => {
    await page.emulateMedia({colorScheme:theme});
    for (const slug of ["ash","slis"]) {
      expect((await page.goto(`/projects/${slug}/`))?.status()).toBe(200);
      expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()?.width);
      for (const img of await page.locator(".capture a img").all()) {
        await img.scrollIntoViewIfNeeded();
        const pixels = await img.evaluate(async node => {
          const image = node as HTMLImageElement;
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = 32; canvas.height = 32;
          const ctx = canvas.getContext("2d")!;
          ctx.drawImage(image, 0, 0, 32, 32);
          const data = ctx.getImageData(0,0,32,32).data;
          return image.naturalWidth > 0 && image.getBoundingClientRect().height > 0 && new Set(data).size > 8;
        });
        expect(pixels).toBe(true);
      }
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:info.outputPath(slug+".png"),fullPage:true});
    }
    const captures=page.locator(".capture a");
    await expect(captures).toHaveCount(7);
    for(const trigger of await captures.all()) {
      await trigger.focus(); await page.keyboard.press("Enter");
      const viewer=page.getByRole("dialog");
      await expect(viewer).toBeVisible();
      await expect(viewer.getByRole("button",{name:"Close image"})).toBeFocused();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await expect(viewer.getByRole("button",{name:"Close image"})).toBeFocused();
      await page.keyboard.press("Escape"); await expect(trigger).toBeFocused();
    }
    await captures.first().click();
    expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
    await page.getByRole("button",{name:"Close image"}).click();
    await expect(captures.first()).toBeFocused();
  });
}
