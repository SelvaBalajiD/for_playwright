import {test,expect} from '@playwright/test';
import {POManagers} from './pageobject/POManagers';
//const dataset= JSON.parse(JSON.stringify(require ('./utils/testdata_01.json')));
const dataset= JSON.parse(JSON.stringify(require ('./utils/testdata_02.json')));

for ( const data of dataset)
{
test(`practisetest_${data.product}`, async ({page})=>
{
 //variable declaration
    //const username = "selvabalajee14@outlook.com";
    //const password = "Kiger@1994";
    //const product = "iphone 13 pro";

 const poManager= new POManagers(page);


 //pageobject_part_01
 const loginPage = poManager.getloginPage();
 await loginPage.goto();
 await loginPage.validlogin(data.username,data.password);
 await expect(page.locator('.logo h3')).toContainText("Automation");

 //Pageobject_part_02
 const dashboardPage=poManager.getdashboardpage();
 await dashboardPage.productselect(data.product);
 await dashboardPage.navigateCart();

 //Pageobject_part_03
 const cartPage =poManager.getcartPage();
 await cartPage.verifyCart(data.product);
 await cartPage.clickCheckOut();

 //Pageobject_part_04
 const checkoutPage=poManager.getcheckoutPage();
 await checkoutPage.checkoutfill();
 let orderid = await checkoutPage.orderdetails();
 console.log(orderid);

 //Pageobject_part_05
 const orderPage=poManager.getorderPage();
 let mailid =await orderPage.orderreview(orderid);

 await expect(mailid).toBe(data.username);

}
);

}
