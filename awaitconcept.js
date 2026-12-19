function PlaceOrder()
{   return new Promise((resolve,reject)=>
{
    setTimeout(() => {
        console.log("Order Placed");
      resolve();
    }, 1000);
})
};
//without await concept
// PlaceOrder();
// console.log("How are you doing");
//with await
await PlaceOrder();// await keyword pause the async function promises get resolved/rejected
console.log("How are you doing");