import {test,expect,request} from '@playwright/test';
//const {APIUtils} = require('./utils/APIUtils');

const logindetails= {userEmail:"selvabalajee14@outlook.com",userPassword:"Kiger@1994"};
const orderdetails= {orders: [{country: "India", productOrderedId: "6964a1cbc941646b7a91786b"}]};

let token;
let eorderid;

test.beforeAll( async ()=>
{
   //login_api
   const apiContext = await request.newContext();
   const apiLoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data: logindetails});
   expect(apiLoginResponse.ok()).toBeTruthy;
   const apiLoginJson = await apiLoginResponse.json();
   token = apiLoginJson.token;
   console.log(token);

   //order_api
   const apiOrderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
      { data: orderdetails,headers: {'Authorization': token,'Content-Type': 'application/json'}});
   expect(apiOrderResponse.ok()).toBeTruthy;
   const apiOrderJson = await apiOrderResponse.json();
   console.log(apiOrderJson);
   const eorderid = apiOrderJson.orders[0];
   console.log(eorderid);

}
)

test('practisetest', async ({page})=>
{

 await page.addInitScript(value => {window.localStorage.setItem('token',value);}, token);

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
   if(await orderpage.nth(i).locator("th[scope='row']").textContent() === eorderid)
    {
       await orderpage.nth(i).locator('.btn-primary').click();
       //await page.pause();
       break;
    }
 }

}
)