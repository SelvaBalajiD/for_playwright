const { expect } = require('@playwright/test');

class CartPage{
    constructor(page)
    {
        this.page=page;
        this.cartload=page.locator('div li');
        this.checkout=page.locator('button.btn.btn-primary');
    }

    async verifyCart(product)
    {
        await this.cartload.nth(0).waitFor();
        const bool=await this.page.locator(`h3:has-text("${product}")`).isVisible();
        expect(bool).toBeTruthy;

    }
    async clickCheckOut()
    {
         await this.checkout.last().click();
    }
        
}
module.exports={CartPage}