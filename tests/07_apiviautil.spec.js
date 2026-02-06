import {test,expect,request} from '@playwright/test';
const {APIUtils} = require('./utils/APIUtils');


const logindetails= {userEmail:"selvabalajee14@outlook.com",userPassword:"Kiger@1994"};
const orderdetails= {orders: [{country: "India", productOrderedId: "6964a1cbc941646b7a91786b"}]};


//let token;
//let eorderid;
let response;


test.beforeAll(async ()=> 
{
 const apiContext = await request.newContext();
 const apiUtils = new APIUtils(apiContext,logindetails);
 response = await apiUtils.getOrderID(orderdetails);
}
)


test('practisetest', async ({page})=>
{


 await page.addInitScript(value => {window.localStorage.setItem('token',value);},response.token);

 await page.goto("https://rahulshettyacademy.com/client");
 await expect(page).toHaveTitle("Let's Shop");


 await page.locator("ul [routerlink='/dashboard/myorders']").click();
 //await page.pause();
 const orderpage=await page.locator("tbody tr");
 await page.locator("tbody").waitFor();
 const opcount=await orderpage.count();
 console.log(opcount);

 for (let i=0; i<opcount; ++i)
 {
   if(await orderpage.nth(i).locator("th[scope='row']").textContent() === response.orderid)
    {
       await orderpage.nth(i).locator('.btn-primary').click();
       //await page.pause();
       break;
    }
 }

}
)