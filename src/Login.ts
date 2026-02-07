import { expect } from "@playwright/test";
import type { Page, Locator } from "playwright";

export class LoginPage {
  private page: Page;
  private usernameField: Locator;
  private passwordField: Locator;
  private loginButton: Locator;
  private dropDown: Locator;
  private logoutButton: Locator;
  private progressBar: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameField = page.getByPlaceholder("Email");
    this.passwordField = page.getByPlaceholder("Password");
    this.loginButton = page.locator(
      "//button[@type='submit'][normalize-space()='Login']",
    );
    this.dropDown = page.locator('[alt="DropDown Button"]');
    this.logoutButton = page.locator('[data-id="nav-dropdown-logout"]');
    this.progressBar = page.locator("div.QptQEFv3wBj4O6ybhHDK");
  }

  async gotoLoginPage(): Promise<void> {
    await this.page.goto("https://talent500.co/auth/signin");
  }

  async loginIntoApplication(
    username: string,
    password: string,
  ): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    // await this.loginButton.click();
  }

  async clickLoginButton(): Promise<void> {
    await this.page.locator("#loading-animation").waitFor({
      state: "hidden",
      timeout: 30000,
    });

    await this.loginButton.click();
  }

  async verifyUserInHomePage(expectedText: string): Promise<void> {
    // 1️⃣ Open dropdown (this MUST be clickable & visible)
    const dropdown = this.page.locator("div.zb6lXOGlBCvY9Kh19AeB");
    await dropdown.waitFor({ state: "visible" });
    await dropdown.click();

    const dashboardLink = this.page.locator(`a:has-text("${expectedText}")`);

    await expect(dashboardLink).toBeVisible();

    // 4️⃣ Optional: click it
    await dashboardLink.click();
  }

  async logoutFromApplication(): Promise<void> {
    await this.dropDown.click();
    await this.logoutButton.click();
  }
}
