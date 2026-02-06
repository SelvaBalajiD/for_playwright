import {test,expect} from '@playwright/test';

test('practisetest', async ({page})=>
{
 await page.goto("https://rahulshettyacademy.com/client");
 await expect(page).toHaveTitle("Let's Shop");
 await page.locator('input#userEmail').fill("selvabalajee14@outlook.com");
 await page.locator('input#userPassword').fill("Kiger@1994");
 await page.locator("[name='login']").click();
 await expect(page.locator('.logo h3')).toContainText("Automation");
 const pageid = page.locator(".card-body");
 const productcount = await pageid.count();
 console.log(productcount);

 for (let i=0; i<productcount; ++i)
    {
    if (await pageid.nth(i).locator("b").textContent() === "iphone 13 pro")
    
    {
      await pageid.nth(i).locator("text= Add To Cart").click();
      break;
    }

 }
 await page.locator("[routerlink*='cart']").click();
 await page.locator('div li').nth(0).waitFor();
 const bool=await page.locator("h3:has-text('iphone 13 pro')").isVisible();
 expect(bool).toBeTruthy;

 await page.locator('button.btn.btn-primary').last().click();
 await page.locator('.row .input.txt').nth(1).fill("123");
 await page.locator('.row .input.txt').nth(2).fill("DSB");
 await page.locator('.row .input.txt').nth(3).fill("rahulshettyacademy");
 await page.pause ();
 await page.locator("[type='submit']").click();
 await expect(page.locator('.mt-1.ng-star-inserted')).toContainText("* Coupon Applied");
 await page.locator("[placeholder*='Country']").pressSequentially("Ind",{delay:150});
 const countryselec=page.locator('.ta-results');
 await countryselec.waitFor();
 const countrycount=await countryselec.locator("[type='button']").count();
 console.log(countrycount);
  for (let i=0 ;i < countrycount; ++i)
 {
    if (await countryselec.locator("[type='button']").nth(i).textContent() === " India")
    {
        await countryselec.locator("[type='button']").nth(i).click();
        break;

    }
 }
 //await page.pause();
 await page.locator(".action__submit").click();
 await expect(page.locator('.hero-primary')).toHaveText("Thankyou for the order.");
 const orderid=await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
 console.log(orderid);
 const eorderid=orderid.split("|")[1].trim();
 console.log(eorderid);
 await page.locator("ul [routerlink='/dashboard/myorders']").click();
 //await page.pause();
 const orderpage=page.locator("tbody tr");
 await page.locator("tbody").waitFor();
 const opcount=await orderpage.count();
 console.log(opcount);

 for (let i=0; i<opcount; ++i)
 {
   if(await orderpage.nth(i).locator("th[scope='row']").textContent() === eorderid)
    {
       await orderpage.nth(i).locator('.btn-primary').click();
       break;
    }
 }

 const ordermail = await page.locator('div.address:has-text("Billing Address") p.text').nth(0).textContent();
 console.log(ordermail.trim());
 await expect(ordermail.trim()).toBe("selvabalajee14@outlook.com");

}
)


