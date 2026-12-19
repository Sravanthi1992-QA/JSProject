let promise=new Promise((resolve, reject)=>
{
    let success=false;

    if(success)
    {
        resolve("Food Delivered");//fulfilled
    }
    else{
        reject("Delivery failed");//rejected
    }

} )

promise.then((result)=>
{
    console.log(result);
}).catch((error)=>
{
    console.log(error)
}).finally(()=>
{
    console.log("Order from Amazon");
})