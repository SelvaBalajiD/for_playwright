//object is collection of properties

let person =
{  firstName: 'Selva',
   lastName: 'Dinakaran',
    age: '31',
    fullName : function()
              {
                return(this.firstName + " "+this.lastName);
              }
};

//to print all the values.
for (let key in person)
{
    if (typeof person[key] === 'function' )
    {
       console.log(person[key]());
    }
    else if (typeof person[key] !== 'function' )
    {
        console.log(person[key]);
    }
    
}

//to read from object
console.log(person.fullName());
console.log(person.firstName);
console.log(person['firstName']);

//to add a value
person.sex='Male';
console.log(person);

//to delete a value
delete person.age;
console.log(person);

//to ensure it is present use in
console.log('lastName' in person);
