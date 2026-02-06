import {test,expect} from '@playwright/test';
import {fixturetest} from './utils/testdata_fixture';
import {POManagers} from './pageobject/POManagers';



fixturetest('practisetest', async ({page,testdatafororder})=>
{

 const poManager= new POManagers(page);

 //pageobject_part_01
 const loginPage = poManager.getloginPage();
 await loginPage.goto();
 await loginPage.validlogin(testdatafororder.username,testdatafororder.password);
 await expect(page.locator('.logo h3')).toContainText("Automation");

 //Pageobject_part_02
 const dashboardPage=poManager.getdashboardpage();
 await dashboardPage.productselect(testdatafororder.product);
 await dashboardPage.navigateCart();

 //Pageobject_part_03
 const cartPage =poManager.getcartPage();
 await cartPage.verifyCart(testdatafororder.product);
 await cartPage.clickCheckOut();

 //Pageobject_part_04
 const checkoutPage=poManager.getcheckoutPage();
 await checkoutPage.checkoutfill();
 let orderid = await checkoutPage.orderdetails();
 console.log(orderid);

 //Pageobject_part_05
 const orderPage=poManager.getorderPage();
 let mailid =await orderPage.orderreview(orderid);

 await expect(mailid).toBe(testdatafororder.username);

}
)


