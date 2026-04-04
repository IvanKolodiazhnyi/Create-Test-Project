import { test as setup, expect } from "../../fixtures/base.fixture";

const authFile = ".auth/user.json";

setup("Authenticate and save state", async ({ page, loginPage }) => {
    await page.goto(process.env.SAUCE_URL!);
    await loginPage.performLogin(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);

    await expect(page).toHaveURL(`${process.env.SAUCE_URL}/inventory.html`);
    await expect(loginPage.productContainer).toBeVisible();

    await page.context().storageState({ path: authFile });
})
