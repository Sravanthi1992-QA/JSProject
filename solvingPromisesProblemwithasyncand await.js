function PlaceOrder()
{   return new Promise((resolve,reject)=>
{
    setTimeout(() => {
        console.log("Order Placed");
      resolve();
    }, 1000);
})
    
}

function prepareFood()
{return new Promise((resolve,reject)=>
{
    setTimeout(() => {
        console.log("food Prepared");
      resolve();
    }, 3000);
})
}

function pickupFood()
{
    return new Promise((resolve,reject)=>
{
    setTimeout(() => {
        console.log("Food PickedUp");
      resolve();
    }, 1000);
})
}
function orderDelivered()
{
return new Promise((resolve,reject)=>
{
    setTimeout(() => {
        console.log("Order Delivered");
      resolve();
    }, 2000);
})
}
function makePayment()
{
   
        console.log("Payment done");
   
}

// async function orderFood()
// {
//     await PlaceOrder();
//     await prepareFood();
//     await pickupFood();
//     await orderDelivered();
//     makePayment();
// }
// orderFood();
    await PlaceOrder();
    await prepareFood();
    await pickupFood();
    await orderDelivered();
    makePayment();






