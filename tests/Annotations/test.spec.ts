import test, { expect } from "@playwright/test";
/// con bug a
test.skip("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring
  await expect(page).toHaveTitle(/Playwright1111/);
});

// 3 cai test ở test site  ( 3 feature)
// 1 feature lên production =>  3 cái test lên production
//2 feature dưới test site

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();

  // Expects page to have a heading with the name of Installation.
});

test.fail("Known issue", async ({ page }) => {});
test.skip("Broken feature", async ({ page }) => {});
//function A
// A success
// A fail
// A validation error (null data)
// A css format
// A need to have group button
test.describe.skip("Authentication", () => {
  //   test.use({ colorScheme: "dark" });
  test("Login success", async ({ page }) => {});

  test("Login failure", async ({ page }) => {});

  test("A validation error (null data)", async ({ page }) => {});

  test("A css format", async ({ page }) => {});

  test("A need to have group button", async ({ page }) => {});
});
