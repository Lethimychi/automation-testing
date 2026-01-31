import test, { expect } from "@playwright/test";

test("Soft assertion Example ", async ({ page }) => {
  const clickContinueBtn = page.locator("input[value='Continue']");

  await page.goto(
    "https://ecommerce-playground.lambdatest.io/index.php?route=account/register",
  );

  // Leaving the First Name field blank to trigger validation error
  await clickContinueBtn.click();

  const warningMsg = page.locator(
    "//div[contains(text(),'First Name must be between 1 and 32 characters!')]",
  );
  await expect
    .soft(warningMsg)
    .toContainText("First Name must be between 1 and 33 characters!");

  const warningMsgLastName = page.locator(
    "//div[contains(text(),'Last Name must be between 1 and 32 characters!')]",
  );
  await expect
    .soft(warningMsgLastName)
    .toContainText("Last Name must be between 1 and 33 characters!");

  await expect(page).toHaveTitle("Register Account");
});
