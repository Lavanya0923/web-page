

console.log(1246);
console.log(3456.78);

console.log("Hello World");
console.log(true);

console.error("This page is error");
console.warn("This page is error");

//Tables

console.log({fname:"Lavanya",lname:"Shree" ,age:23});
console.table({fname:"Lavanya",lname:"Shree" ,age:23});

console.log({fname:"Madhan",lname:"Kumar" ,age:26});
console.table({fname:"Madhan",lname:"Kumar" ,age:26});

//Arrays//

console.log([2,5,67,23,99,78,44]);

//console.clear();
console.time("timer")
for(i=1;i<10;i++)
{
    console.log(i);
}
console.timeEnd("timer")

//math values

let c;
c=Math.PI;
console.log(c);
console.log(Math.PI);

c=Math.round(5.7);
console.log(c);

c=Math.floor(30);
console.log(c);

c=Math.ceil(3);
console.log(c);

c=Math.sqrt(5,3);
console.log(c);

c=Math.pow(5,3);
console.log(c);

c=Math.sin(1);
console.log(c);

c=Math.tanh(5);
console.log(c);

c=Math.cos(1);
console.log(c);

//operations//

const s1=Symbol()
console.log(s1)
const s2=Symbol()
console.log(s2)
console.log(s1==s2)

//arithmetic operations/

var x=10
var y=5
console.log(x===y)
console.log(x+y)
console.log(x>y)
console.log(x>y&&y==x)
console.log(x>y||y==x)
console.log(x-y)
console.log(x*y)
console.log(x%y)
console.log(x/y)



console.log("Hello")
console.log("First")
console.log("Welcome")
setTimeout(()=>console.log("sec"),2000);
console.log("sec")
console.log("Third")
const mypromise = new Promise((resolve,
    reject) => {
        const error=true
      if(error){
        resolve('Data received!');
      }else{
        reject('Failed to fetch the data.')
      }  
        
    });
    console.log(mypromise);
  
    //fetch//


    const users = fetch("https://jsonplaceholder.typicode.com/posts")
    .then(Response =>{
      return Response.json()
    }).then(users=>{
      console.log(users)
    })
    console.log(users)



    //asyn/await


    const users1=async()=>{
      const Response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const userdata = await Response.json()
      console.log(userdata)
    }
    users1()




