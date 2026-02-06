import {test,expect} from '@playwright/test';

test('calender', async ({page})=>
{
    const date = "15";
    const month = "8";
    const year = "2035";
    const yearrange="2031 – 2040";
    const expectedlist=[month,date,year];
        
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__calendar-button").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByRole("button",{name: yearrange}).click();
    await page.getByRole("button",{name: year}).click();
    await page.locator(".react-calendar__tile.react-calendar__year-view__months__month").nth(Number(month)-1).click();
    //await page.locator("//abbr[text()='"+date+"']").click();
    await page.getByRole('button', { name: date }).click();

    const expectordate= page.locator(".react-date-picker__inputGroup__input");
    for (let i=0; i< expectedlist.length; i++)
    {
        const value=await expectordate.nth(i).inputValue();
        expect(value).toEqual(expectedlist[i]);
    }

} );
