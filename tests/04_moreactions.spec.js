import {test,expect} from '@playwright/test';

test('moreactions',async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //***page.goBack & goForward***//
    //await page.goto("https://www.google.com/");
    //await page.goBack();
    //await page.goForward();

    //***toBeHidden & toBeVisible***//
    //console.log(await page.locator("input[name='show-hide']").isVisible());
    await expect(page.locator("input[name='show-hide']")).toBeVisible();
    await page.locator("input#hide-textbox").click();
    await expect(page.locator("input[name='show-hide']")).toBeHidden();


    //***Radio Button***//
    await page.locator("input[value='radio1']").check();
    await expect(page.locator("input[value='radio1']")).toBeChecked();


    //***Suggestion Dropdown***//
    await page.locator("#autocomplete").pressSequentially("United",{delay:150});
    const value=page.locator(".ui-menu-item-wrapper");
    await value.filter({hasText:"Tanzania, United Republic of"}).click();
    await expect(page.locator("#autocomplete")).toHaveValue("Tanzania, United Republic of");
    /*
    await value.first().waitFor();
    const count=await value.count();
    console.log(count);
    for (let i=0;  i < count; i++ )
    {
        if (await value.nth(i).textContent() === "United Kingdom (UK)")
        {
            await value.nth(i).click();
            break;
        }
    }
   */


    //***Select Dropdown Example***//
    await page.locator("#dropdown-class-example").selectOption({value:"option3"});
    await expect(page.locator("#dropdown-class-example")).toHaveValue("option3")


    //***Checkbox Example***//
    await page.locator("#checkBoxOption3").check();
    await expect(page.locator("#checkBoxOption3")).toBeChecked();


    //***Hover Example***//
    await page.locator("#mousehover").hover();
    if (page.locator(".mouse-hover-content a", {hasText:"Top"}).isVisible)
    {
       await expect (page.locator(".mouse-hover-content a", {hasText:"Top"})).toBeVisible();
       console.log("Hover option is visible");
    }
    else {
        console.log("Hover option is not visible");
    }


    //***DialogBox Example***//
    page.on('dialog',dialog => dialog.accept());
    await page.locator("input#name").fill("Lakshara");
    await page.getByRole("button",{name: "Confirm"}).click();


    //***Frames Window***//
    const frame=page.frameLocator("#courses-iframe");
    await frame.locator("li a[href*='life']:visible").click();
    const onscreenvalue = await frame.locator(".text h2").textContent();
    console.log(onscreenvalue.split(" ")[1]);

    //***Child Page (Tab)***//
    const childlink=page.locator("a#opentab");
    const [childtab]=await Promise.all ([context.waitForEvent("page"),childlink.click()]);
    await childtab.locator(".nav-item a[href*='udemy']").click();
    const reviewcount1 = await childtab.locator(".value-props-module--body--EWc3K .ud-heading-md").nth(1).textContent();
    console.log(reviewcount1);

    //***Child Page (Window) ***//
    const childlink2=page.locator("#openwindow");
    const [childwindow]=await Promise.all ([context.waitForEvent("page"),childlink2.click()]);
    await childwindow.locator(".navbar-nav .nav-item",{hasText:"Blog"}).click();
    const reviewcount2 = await childwindow.locator(".alignwide.wp-block-heading").textContent();
    console.log(reviewcount2);


});


test.only('screenshot',async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    
    //***Screenshot alone***//
    await page.locator("input#hide-textbox").screenshot({path: 'screenshot1.png'});
    await page.screenshot({path: 'screenshot2.png'});

    //***Screenshot Comparsion***//
    await page.goto("https://chromewebstore.google.com/?hl=en-GB&pli=1");
    expect(await page.screenshot()).toMatchSnapshot('screenshot3.png');

});
