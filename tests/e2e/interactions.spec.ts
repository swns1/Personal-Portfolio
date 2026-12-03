import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({video:"on"});
for (const theme of ["light","dark"] as const){
  test(`guided interactions in ${theme}`,async({page},info)=>{
    await page.emulateMedia({colorScheme:theme,reducedMotion:"no-preference"});
    await page.goto("/");
    for(const node of await page.locator(".node-link").all()){
      await node.click(); await expect(page).toHaveURL(/#skills-/);
    }
    await page.getByRole("button",{name:"Search portfolio"}).click();
    const search=page.getByRole("searchbox");
    await search.fill("Ash");
    await expect(page.getByRole("dialog").getByRole("link")).toHaveCount(1);
    await page.screenshot({path:info.outputPath("palette.png")});
    expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button",{name:"Search portfolio"})).toBeFocused();
    await page.keyboard.press("Control+k");await search.fill("Ash");await page.keyboard.press("ArrowDown");await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/projects\/ash\//);
    const sim=page.getByRole("region",{name:"Simulated voice command"});
    const button=(name:string)=>sim.getByRole("button",{name,exact:true});
    await button("Play").click(); await expect(sim.getByRole("status")).toContainText("2 /");await button("Pause").click();
    await button("Typed").click();await expect(sim.getByRole("status")).toContainText("Typed request");
    await button("Confirmation").click();for(let i=0;i<6;i++)await button("Step").click();
    await expect(sim.getByRole("status")).toContainText("Late spoken Yes");
    await page.screenshot({path:info.outputPath("confirmation.png")});
    await button("Replay").click();await expect(sim.getByRole("status")).toContainText("1 /");await button("Pause").click();
    await page.getByRole("button",{name:"Word error rate"}).click();await expect(page.locator(".measure").first()).toContainText("12.6%");
    await page.getByRole("button",{name:"GPU first"}).click();await expect(page.locator(".measure").nth(2)).toContainText("139 ms");
    await page.emulateMedia({reducedMotion:"reduce"});await expect(button("Play")).toBeDisabled();
    await button("Step").click();await expect(sim.getByRole("status")).toContainText("2 /");
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.getByLabel("Display preferences",{exact:true}).click();await page.getByRole("combobox",{name:"Motion"}).selectOption("reduce");
    await expect(button("Play")).toBeDisabled();
    await page.goto("/projects/slis/");
    for(const name of ["Student","Enrollment","Billing","Identity"]) {
      const service=page.getByRole("button",{name,exact:true});await service.click();await expect(service).toHaveAttribute("aria-pressed","true");
    }
    await page.getByRole("button",{name:"Billing",exact:true}).click();
    await page.screenshot({path:info.outputPath("billing.png")});
    await page.getByRole("button",{name:"Middle band"}).click();await expect(page.getByText("Middle band: four fictional points",{exact:false})).toBeVisible();
  });
}
