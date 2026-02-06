//for loop
 let vnames = ["lakshara","balaji","mangai","dinakaran"];
 let a=vnames.length;
 for (let i=0; i<a;i++)
 {
  console.log(i + " " + vnames[i]);
 }


 let users =[{name: "Lakshara", age: 4, log: true},
             {name: "Selva", age: 14, log: false},
             {name: "mangai", age: 24, log: false},
             {name: "dinakaran", age: 34, log: true}];

let l=users.length;
for (let m=0; m<l; m++)
{
    if(users[m].age > 18 && users[m].log == true)
    {
    console.log(users[m].name + " is allowed to login" ) 
    }
    else if(users[m].age > 18 && users[m].log == false)
    {
     console.log(users[m].name + " is allowed to login but didnt login" )    
    }
    else
    {
    console.log(users[m].name + " is not allowed to login" )   
    }

}



 let score =[{name: "Lakshara", score: 60, active: true},
             {name: "Selva", score: 70, active: false},
             {name: "mangai", score: 24, active: false},
             {name: "dinakaran", score: 34, active: true}];
 let x=0;
 let y=0;
 let w = score.length;
 for (let p=0;p<w;p++)
 {
    if(score[p].active == true)
    {
        if(score[p].score >= 50)
        {
         console.log(score[p].name + " is passed and status is active");
         x++;
        }
        else
        {
            console.log(score[p].name + " failed");
            y++;
        
        }
    }
    else
    {
        console.log(score[p].name + " is in-active");
    }
 }
console.log(x + " users passed");
console.log(y + " users failed");