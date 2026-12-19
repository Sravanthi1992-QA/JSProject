//few important promise methods
Promise.all()
let Promise1= new Promise((resolve,reject)=>
{
    resolve("Promise 1 is resolved");
});
let Promise2= new Promise((resolve,reject)=>
{
   reject("Promise 2 is rejected");
})
let Promise3= new Promise((resolve,reject)=>
{
    reject("Promise 3 is rejected");
})
Promise.all([Promise1, Promise2,Promise3]).then((result)=>
{
    console.log(result);
}).catch((error)=>
{
    console.log(error);
})
Promise.allSettled([Promise1, Promise2,Promise3]).then((result)=>
{
    console.log(result);
}).catch((error)=>
{
    console.log(error);
})

// //promise.race();
// let Promise1= new Promise((resolve,reject)=>
// { 
//     setTimeout(() => {
//       resolve("Promise 1 is resolved");   
//     }, 2000);
    
// });
// let Promise2= new Promise((resolve,reject)=>
// {
//     setTimeout(() => {
//       resolve("Promise 2 is resolved");   
//     },3000);
// })
// let Promise3= new Promise((resolve,reject)=>
// {
//      setTimeout(() => {
//       resolve("Promise 3 is resolved");   
//     }, 7000);
// })
// Promise.race([Promise1, Promise2,Promise3]).then((result)=>
// {
//     console.log(result);
// }).catch((error)=>
// {
//     console.log(error);
// })

