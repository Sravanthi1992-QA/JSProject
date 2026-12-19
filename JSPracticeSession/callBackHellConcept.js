    function greet(personName, callback)
    {
        setTimeout(() => {
            console.log("Hello : " +personName);
        callback(); 
        }, 5000);
        
    }
    function sayBye()
    {
        console.log("Bye...")
    }
greet("Raj",sayBye);


function PlaceOrder(callback)
{
    setTimeout(() => {
        console.log("Order Placed");
        callback();
    }, 1000);
}

function prepareFood(callback)
{
    setTimeout(() => {
        console.log("Food Prepared");
        callback();
    }, 3000);
}

function pickupFood(callback)
{
    setTimeout(() => {
        console.log("Order picked");
        callback();
    }, 3000);
}
function orderDelivered(callback)
{
    setTimeout(() => {
        console.log("Order Delivered");
        callback();
    }, 2000);
}
function makePayment()
{
   
        console.log("Payment done");
   
}

PlaceOrder(()=>
{
    prepareFood(()=>
    {
        pickupFood(()=>
        {
            orderDelivered(()=>
            {
               makePayment();
            })
        })
    })
});










