class OrderPage
{
    constructor(page)
    {

        this.navigateOrders=page.locator("ul [routerlink='/dashboard/myorders']");
        this.orderList=page.locator("tbody tr");
        this.orderLoad=page.locator("tbody");
        this.mailDetails=page.locator('div.address:has-text("Billing Address") p.text');


    }

    async orderreview(orderid)
    {
        await this.navigateOrders.click();
        const orderpage=this.orderList;
        await this.orderLoad.waitFor();
        const opcount=await orderpage.count();
        console.log(opcount);
        for (let i=0; i<opcount; ++i)
            {
                if(await orderpage.nth(i).locator("th[scope='row']").textContent() === orderid)
                    {
                        await orderpage.nth(i).locator('.btn-primary').click();
                        break;
                    }
            }
     const ordermail = await this.mailDetails.nth(0).textContent();
     return (ordermail.trim());
     
    }
}
module.exports={OrderPage};