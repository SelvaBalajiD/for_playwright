class LoginPage {
   //constructor for variable declaration
   constructor(page)
    {
        this.page =page;
        this.username=page.locator('input#userEmail');
        this.password=page.locator('input#userPassword');
        this.signInButton=page.locator("[name='login']");
    }

   //method-1
   async goto()
   {
     await this.page.goto("https://rahulshettyacademy.com/client");
   
   }

   //method-2
   async validlogin(username,password)
   {
     await this.username.fill(username);
     await this.password.fill(password);
     await this.signInButton.click();
     await this.page.waitForLoadState("networkidle");
   }

}
module.exports={LoginPage};