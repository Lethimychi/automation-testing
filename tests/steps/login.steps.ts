import {
  Given,
  When,
  Then,
  After,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import { chromium } from "playwright";
import type { Browser, Page } from "playwright";
import { LoginPage } from "../../src/Login.ts";

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("User navigates to the application", async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
});

When(
  "I enter the username {string} and password as {string}",
  async (username: string, password: string) => {
    await loginPage.loginIntoApplication(username, password);
  },
);

When("I click on login button", async () => {
  await loginPage.clickLoginButton();
});

Then("User should logged in successfully", async () => {
  await loginPage.verifyUserInHomePage("Dashboard");
});

Then("Logout from the application", async () => {
  await loginPage.logoutFromApplication();
});

/** cleanup */
After(async () => {
  await browser.close();
});
