import { Locator, Page } from "@playwright/test"
export class LoginPage {
    readonly page: Page;
    readonly loginInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly productContainer: Locator;


    constructor(page: Page) {
        this.page = page;
        this.loginInput = page.getByTestId("username");
        this.passwordInput = page.getByTestId("password");
        this.loginButton = page.getByTestId("login-button");
        this.productContainer = page.getByTestId("inventory-container");
    }

    async performLogin(username: string, password: string) {
        await this.loginInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}