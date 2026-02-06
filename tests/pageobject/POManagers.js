const {LoginPage} = require ('./LoginPage');
const {DashboardPage} = require ('./DashboardPage');
const {CartPage} = require ('./CartPage');
const {CheckoutPage} = require ('./CheckoutPage');
const {OrderPage} = require ('./OrderPage');


class POManagers
{
    constructor(page)
    {
        this.page=page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage=new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.checkoutPage=new CheckoutPage(this.page);
        this.orderPage=new OrderPage(this.page);


    }

    getloginPage()
    {
        return this.loginPage;
    }

    getdashboardpage()
    {
        return this.dashboardPage;
    }

    getcartPage()
    {
        return this.cartPage;
    }

    getcheckoutPage()
    {
        return this.checkoutPage;
    }

    getorderPage()
    {
        return this.orderPage;
    }


}
module.exports={POManagers};
