const {test, expect} = require('@playwright/test');

test('firsttest', async ({browser})=>
{

    const context = await browser.newContext();
    const page= await context.newPage();

    page.route('**/*.css',route=>route.abort());
    //page.on('request',request=>console.log(request.url()));
    //page.on('response',response=> console.log(response.url(),response.status()));

    const username=page.locator('input#username');
    const signin=page.locator('input.btn');


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('input#username').fill("rahulshettyacademy");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    
    await page.locator('input.btn').click();
    await page.locator("span.radiotextsty").last().click();
    await page.locator("button#okayBtn").click();
    await page.locator("select.form-control").selectOption("Consultant");
    await page.locator("input#terms").click();
  
    await signin.click();
    await page.locator(".card-body a").last().waitFor();
    //await page.pause();

    console.log(await page.locator(".card-body a").allTextContents());




});
