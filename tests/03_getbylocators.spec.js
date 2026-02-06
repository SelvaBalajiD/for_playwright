import {test,expect} from '@playwright/test';

test('getbylocators',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByRole("textbox").nth(0).fill("DSB");
    await page.getByRole("textbox").nth(1).fill("selvabalajid@outlook.com");
    await page.getByPlaceholder("Password").fill("Kiger@1994");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    //await page.getByLabel("Date of Birth").fill("2003-03-03");
    await page.locator("input[name='bday']").fill("2003-03-03");
    await page.pause();
    await page.getByRole("button",{name: "submit"}).click();
    const bool= await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    expect(bool).toBeTruthy();
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator("app-card").filter({hasText:"iphone X"}).getByRole("button",{name: "Add "}).click();


}
)