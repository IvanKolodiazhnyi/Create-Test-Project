import { Locator, Page } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly productName: Locator;
    readonly cartButton: Locator;
    readonly shoppingCartLink: Locator;
    readonly cartItemContainer: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.cartItemContainer = page.getByTestId("inventory-item");
        this.productName = page.getByTestId("inventory-item-name").first();
        this.cartButton = page.getByTestId("add-to-cart-sauce-labs-backpack").first();
        this.shoppingCartLink = page.getByTestId("shopping_cart_link");
    }

    async performInventory() {
        await this.cartButton.click();
        await this.shoppingCartLink.click();
    }
}