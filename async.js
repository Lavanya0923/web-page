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



    //asyn/await//


    const users1=async()=>{
      const Response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const userdata = await Response.json()
      console.log(userdata)
    }
    users1()







