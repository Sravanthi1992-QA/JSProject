function makePayment()
{
   return new Promise((resolve, reject)=>
    {
         setTimeout(() => {
            let Payment=false;
            if(Payment)
            {
                resolve("Payment Successful");
            }
            else{
                reject("Payment failed");
            }
         }, 3000);
    })
}

async function bookFlight()
{
    try {
         console.log("We are booking a flight");
    await makePayment();
    } catch (error) {
        console.log(error);
    }
   
}
bookFlight();