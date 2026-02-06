//const {test} =require ('@playwright/test');
import {test,expect} from '@playwright/test';

test('sample', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
});





