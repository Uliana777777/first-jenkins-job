//emty test
import { test, expect } from "@playwright/test";

test("Simple google test @wip", async ({ page }) => {

  await page.goto("https://www.google.com");

  // 👉 cookies (дуже важливо)
  const acceptBtn = page.locator("button:has-text('Accept')");
  if (await acceptBtn.isVisible()) {
    await acceptBtn.click();
  }

  // 👉 стабільний locator
  const searchBox = page.locator("textarea[name='q']");

  await searchBox.fill("CYDEO");
  await searchBox.press("Enter");

  // 👉 перевірка (must have)
  await expect(page).toHaveTitle(/CYDEO/);

});





