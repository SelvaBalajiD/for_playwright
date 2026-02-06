import {test,expect} from '@playwright/test';
import {LoginPage} from './pageobject/LoginPage';
import {DashboardPage} from './pageobject/DashboardPage';
import { CartPage } from './pageobject/CartPage';
import { CheckoutPage } from './pageobject/CheckoutPage';
import { OrderPage } from './pageobject/OrderPage';



test('practisetest', async ({page})=>
{
 //variable declaration
 const username = "selvabalajee14@outlook.com";
 const password = "Kiger@1994";
 const product = "iphone 13 pro";

 //pageobject_part_01
 const loginPage = new LoginPage(page);
 await loginPage.goto();
 await loginPage.validlogin(username,password);
 await expect(page.locator('.logo h3')).toContainText("Automation");

 //Pageobject_part_02
 const dashboardPage=new DashboardPage(page);
 await dashboardPage.productselect(product);
 await dashboardPage.navigateCart();

 //Pageobject_part_03
 const cartPage = new CartPage(page);
 await cartPage.verifyCart(product);
 await cartPage.clickCheckOut();

 //Pageobject_part_04
 const checkoutPage=new CheckoutPage(page);
 await checkoutPage.checkoutfill();
 let orderid = await checkoutPage.orderdetails();
 console.log(orderid);

 //Pageobject_part_05
 const orderPage=new OrderPage(page);
 let mailid =await orderPage.orderreview(orderid);

 await expect(mailid).toBe(username);

}
)


