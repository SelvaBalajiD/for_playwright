class APIUtilRev 
{

    constructor(apiContext,logindetails)
    {
        this.apiContext = apiContext;
        this.logindetails = logindetails;
    }


   async getLogin() 
   {
      const apiLoginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data: this.logindetails});
      //expect(apiLoginResponse.ok()).toBeTruthy;
      const apiLoginJson = await apiLoginResponse.json();
      const token = apiLoginJson.token;
      console.log(token);
      return token;
   }

   async getOrder(orderdetails)
   {

        let response = {};
        //made mistake here await missed
        response.token =await this.getLogin();

       const apiOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
          { data: orderdetails,headers: {'Authorization': response.token,'Content-Type': 'application/json'}});
       //expect(apiOrderResponse.ok()).toBeTruthy;
       const apiOrderJson = await apiOrderResponse.json();
       console.log(apiOrderJson);
       const eorderid = apiOrderJson.orders[0];
       console.log(eorderid);
       response.orderid=eorderid
       return response;
   }


}
module.exports = {APIUtilRev};