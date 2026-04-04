import { test as baseTest, expect as baseExpect } from '@playwright/test';
import { CartPage } from "../pages/cart.page";
import { InventoryPage } from "../pages/inventory.page";
import { LoginPage } from "../pages/login.page";

type CustomFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
}

export const test = baseTest.extend<CustomFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
})

export const expect = baseExpect;
