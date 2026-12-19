async function PlaceOrder()
{
    console.log("Order Placed");
}
async function prepareFood()
{
    console.log("Order prepared");
}
async function pickupFood()
{
    console.log("Order pickedup");
}
async function orderDelivered()
{
    console.log("Order delivered");
}
await PlaceOrder();
await pickupFood();
await orderDelivered();
await orderDelivered();
