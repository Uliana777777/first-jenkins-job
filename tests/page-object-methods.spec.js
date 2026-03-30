import { test } from "@playwright/test";

test("Getting the title of the page", async ({ page }) => {
  await page.goto("https://the-internet-5chk.onrender.com/");
   //await page.goto("https://example.com/");

  //pause for 3 seconds
   await page.waitForTimeout(3000);

  let actualTitle = await page.title();
  console.log(actualTitle);

});
//emty test
test("Getting the current URL", async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/");
    let actualUrl = page.url();
    console.log(actualUrl);
});
//emty test
test("Set the window size", async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/");
    await page.waitForTimeout(3000);
    //await page.setViewportSize({ width: 850, height: 800 });
    //await page.waitForTimeout(3000);
});
      