import {test,expect,request} from '@playwright/test';
const { APIUtilRev } = require ('./utils/APIUtilRev');


const logindetails= {userEmail:"selvabalajee14@outlook.com",userPassword:"Kiger@1994"};
const orderdetails= {orders: [{country: "India", productOrderedId: "6964a1cbc941646b7a91786b"}]};

//let token;
//let eorderid;
let classresponse;

test.beforeAll( async ()=>
{
   //login_api & //order_api
   const apiContext = await request.newContext();
   const apiutil = new APIUtilRev(apiContext,logindetails);
   classresponse = await apiutil.getOrder(orderdetails);

}
)

test('practisetest', async ({page})=>
{

 await page.addInitScript(value => {window.localStorage.setItem('token',value);}, classresponse.token);
 //await page.addInitScript(value => {window.localStorage.setItem('token',value);},response.token);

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
   if(await orderpage.nth(i).locator("th[scope='row']").textContent() === classresponse.orderid)
    {
       await orderpage.nth(i).locator('.btn-primary').click();
       //await page.pause();
       break;
    }
 }

}
)