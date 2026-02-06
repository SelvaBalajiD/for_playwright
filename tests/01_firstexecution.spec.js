const {test, expect} = require('@playwright/test');

test('firsttest', async ({browser})=>
{
    //const -> return type
    //newContext -> Source for all the content data, page -> new tab in a browser
    const context = await browser.newContext();
    const page= await context.newPage();
    const username=page.locator('input#username');
    const signin=page.locator('input.btn');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());//print the page title
    await page.locator('input#username').fill("selva");
    await page.locator("[type='password']").fill("learning");
    //click -> to click a data
    await page.locator('input.btn').click();
    //textContent -> to extract the selector content
    console.log(await page.locator("[style*='block']").textContent());
    //toContainText -> used in expect to check the value is correct
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    //to clear the already filled data give fill ("")
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await page.locator("span.radiotextsty").last().click();
    await page.locator("button#okayBtn").click();
    //isChecked -> Returns boolean value true or false
    console.log(await page.locator("span.radiotextsty").last().isChecked());
    //toBeChecked -> Ensure value is checked or not
    await expect(page.locator("span.radiotextsty").last()).toBeChecked();
    //selectOption -> to select the value from a drop down
    await page.locator("select.form-control").selectOption("Consultant");
    //await page.pause();
    await page.locator("input#terms").click();
    await expect(page.locator("input#terms")).toBeChecked();
    //uncheck -> to uncheck a check box
    await page.locator("input#terms").uncheck();
    //toBeFalsy -> expects the value to be false
    expect(await page.locator("input#terms").isChecked()).toBeFalsy();
    //toHaveAttribute -> check whether corresponding value is present or not. Ex: Blinking text will have class name blinking
    await expect(page.locator("[target='_blank']")).toHaveAttribute("class","blinkingText");
    //await page.pause();

    await signin.click();
    //console.log(await page.locator(".card-body a").first().textContent());
    //console.log(await page.locator(".card-body a").nth(0).textContent());
    //console.log(await page.locator(".card-body a").nth(1).textContent());
    //console.log(await page.locator(".card-body a").nth(-1).textContent());
    //waitForLoadState -> to wait for list to load
    //await page.waitForLoadState('networkidle');
    await page.locator(".card-body a").last().waitFor();
    console.log(await page.locator(".card-body a").allTextContents());




});


test('secondtest', async ({page})=>
{
    await page.goto("https://petstore.octoperf.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("JPetStore Demo");

});


test('child page', async ({browser})=>
{
    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const childpagelink = page.locator("[target='_blank']");

    //important- promise all will wait for all the array in that to get successfull
    //[nwpage] is used because we are not sure whether only one page will be opened
    const [newPage] =await Promise.all ([context.waitForEvent('page'),childpagelink.click()]);

    const onscreenvalue = await newPage.locator("p.red").textContent();
    const splitvalue = onscreenvalue.split("@");
    const splittedvalue = splitvalue[1].split(" ");
    //console.log(splittedvalue[0]);
    await page.locator('input#username').fill(splittedvalue[0]);
    //inputvalue --> it fetches the value fed by user after DOM loading
    console.log(await page.locator('input#username').inputValue());


}
)