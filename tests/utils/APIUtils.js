//step1:class **capslock Name** {}
class APIUtils
{

//step5: Since apiContext is created in main page, it is called here in constructor and assigned it to instance variables
 constructor(apiContext,logindetails)
 {
  this.apiContext= apiContext;
  this.logindetails=logindetails;
 }

//step3: Method async (if await is there) followed by lower case has to be called
async getToken()
    {
     const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data: this.logindetails});
     const loginResponseJson = await loginResponse.json();
     const token = loginResponseJson.token;
     console.log(token);
     //step4: always at end of each method return of the method has to there
     return token;
    }

 async getOrderID(orderdetails)   
    {
    
    //step6: dummy object (response) is created and value is assigned here
    let response = {};
    response.token = await this.getToken();


    const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {data: orderdetails,headers: {'authorization': response.token,'content-type': 'application/json'}});
    const orderResponseJson = await orderResponse.json();
    const eorderid = orderResponseJson.orders[0];
    response.orderid=eorderid;
    //step 7: that dummy object has to be returned
    return response;
    }

}

//step2: module.export = {**clasName**} has to be called for to export it.
module.exports={APIUtils};


