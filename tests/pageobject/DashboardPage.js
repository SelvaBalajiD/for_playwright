class DashboardPage{

    constructor(page)
    {
        this.products= page.locator(".card-body");
        this.carticon= page.locator("[routerlink*='cart']");
        this.cartnavigate = page.locator("[routerlink*='cart']");
        
    }

    async productselect(product)
    {

        const pageid = this.products;
        const productcount = await pageid.count();        
        for (let i=0; i<productcount; ++i)
            {
                if (await pageid.nth(i).locator("b").textContent() === product)
                    {
                        await pageid.nth(i).locator("text= Add To Cart").click();
                        break;
                    }
            }

    }

    async navigateCart()
    {
         await this.cartnavigate.click();
 
    }



}
module.exports={DashboardPage};