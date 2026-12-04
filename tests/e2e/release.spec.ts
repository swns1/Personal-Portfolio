import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("release routes, reflow and accessibility tree", async ({page}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if(m.type()==="error" && !m.text().includes("404")) errors.push(m.text()); });
  for(const route of ["/","/projects/ash/","/projects/slis/","/missing/"]){
    const response=await page.goto(route);
    expect(response?.status()).toBe(route==="/missing/"?404:200);
    await expect(page.locator("h1")).toHaveCount(1);
    for(const colorScheme of ["dark","light"] as const){
      await page.emulateMedia({colorScheme,reducedMotion:"reduce"});
      for(const width of [320,360,390,768,1024,1440,1920,2560]){
        await page.setViewportSize({width,height:900});
        await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
      }
      expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

test("technology search, dismissal and destination focus", async({page})=>{
  await page.goto("/");
  const trigger=page.getByRole("button",{name:"Search portfolio"});
  await trigger.focus();await trigger.press("Enter");await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Control+k");
  for(const term of ["Python","SQL","React","Whisper","Django","Power BI"]){
    await page.getByRole("searchbox").fill(term);
    await expect(page.locator(".results a").first()).toBeVisible();
  }
  await page.keyboard.press("Enter");
  await expect(page.locator("#skills-analytics")).toBeFocused();
  await page.goto("/projects/ash/");
  await trigger.click();
  await page.getByRole("searchbox").fill("Python");
  await page.keyboard.press("Enter");
  await expect(page.locator("#skills-analytics")).toBeFocused();
});
