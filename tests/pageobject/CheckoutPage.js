const {expect} = require ('@playwright/test');

class CheckoutPage{
    constructor(page)
    {
        this.page=page;
        this.formFill=page.locator('.row .input.txt');
        this.couponBox=page.locator("[type='submit']");
        this.coupounstatus=page.locator('.mt-1.ng-star-inserted');
        this.countrytype=page.locator("[placeholder*='Country']");
        this.countryselect=page.locator('.ta-results');
        this.submitbutton=page.locator(".action__submit");
        this.orderconfirmationtext=page.locator('.hero-primary');
        this.orderidextractor=page.locator('.em-spacer-1 .ng-star-inserted');    

    }


    async checkoutfill()
    {
     await this.formFill.nth(1).fill("123");
     await this.formFill.nth(2).fill("DSB");
     await this.formFill.nth(3).fill("rahulshettyacademy");
     await this.couponBox.click();
     await expect(this.coupounstatus).toContainText("* Coupon Applied");
     await this.countrytype.pressSequentially("Ind",{delay:50});
     const countryselec=this.countryselect;
     await countryselec.waitFor();
     const countrycount=await countryselec.locator("[type='button']").count();
      for (let i=0 ;i < countrycount; ++i)
     {
        if (await countryselec.locator("[type='button']").nth(i).textContent() === " India")
        {
            await countryselec.locator("[type='button']").nth(i).click();
            break;
    
        }
     }
    }

    async orderdetails()
    {
     await this.submitbutton.click();
     await expect(this.orderconfirmationtext).toHaveText("Thankyou for the order.");
     const orderid=await this.orderidextractor.textContent();
     const eorderid=orderid.split("|")[1].trim();
     return eorderid;

    }


}
module.exports={CheckoutPage};