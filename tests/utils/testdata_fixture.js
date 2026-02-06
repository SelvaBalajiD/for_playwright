const {test} = require ('@playwright/test');


exports.fixturetest = test.extend(
{
    testdatafororder :    
    {
     "username" : "selvabalajee14@outlook.com",
     "password" : "Kiger@1994",
     "product"  : "iphone 13 pro"
    }
}
);