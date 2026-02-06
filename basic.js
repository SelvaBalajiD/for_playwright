const { arrayBuffer } = require("node:stream/consumers");

//basic print
console.log("Hello World");

 //var,let,const -> Variable declaration. let & const introduced in ES-6
 //with var we can redeclare variable but not with let
 //const we cannot reassign.

 let b=236.6;
 let c= 'Selva Balaji';
 let d=true;
 let e;
 console.log(typeof(b)+" "+typeof(c)+" "+typeof(d)+" "+typeof(e));

//push, pop, unshift,indexOf,slice,includes
 const aa = [10,20,30,40,50,60];
 var ab =aa.slice(2,5);//slice to pick based on range
 console.log(ab); //[30,40,50,]

 var ac= aa.push(80);//push to add last value
 console.log(aa); //[10,20,30,40,50,60,80]

 var ad= aa.pop(70);//pop to delete last value
 console.log(aa); //[10,20,30,40,50,60]

 var ae= aa.unshift(5);//unshift to add value in the begining
 console.log(aa); //[5,10,20,30,40,50,60,70]

 console.log(aa.indexOf(50));//

 console.log(aa.includes(45));//verifies whther data is present in the array


 
//filter -> bring the return value in array [ ex: filter(element => operation based on condition)]
console.log(aa.filter(n=>n%2 === 0));
//reduce -> other than array (bring a single value) reduce [ex: reduce((accumulator,element)=> operation,accumulator-initial-value)]
console.log(aa.reduce((a,b)=>a+b,0));
//map -> to perform some action and change the value for each arrary element [ ex: map(element => opeartion)]
console.log(aa.map(n=>n+2));

//sorting
const value1=['cucumber','banana','apple','Durian','fig'];
console.log(value1.sort());//normal sort wont consider the case, it uses ASCII
//console.log(value1.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))); //this sort considers the case
console.log(value1.sort((a,b)=> a.localeCompare(b,undefined, {sensitivity : 'base'})));

//number sorting
const value2=[19,1.5,4,8,"7",2];
console.log(value2.sort((a,b)=> a-b));


//string opeartions
let ba='wednesday ';
console.log(ba.length);
console.log(ba.slice(0,3));//slice -> select the range based characters
const bb= ba.split('n');//split -> split the letters accordingly
console.log(bb[1].trim());//trim -> remove the front/backspace
//parseInt -> Convert string to number
bc='27';bd=28;
be=parseInt(bd-bc);
console.log(be);
//toString -> Converts number to string
console.log(be.toString());
//indexOf -> to find the psoition where it starts
let bf='My name is Balaji and i like Lakshara' ;
let bg=bf.indexOf('i');
let v=0;
while ( bg !== -1)
{
    v++;
    bg=bf.indexOf('i',bg+1);
}
console.log(v);